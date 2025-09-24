const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);

// Get frontend URL from environment or default to localhost
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
const allowedOrigins = [
  frontendUrl,
  "http://localhost:5173",
  "http://localhost:3000",
  "https://localhost:5173",
];

const io = socketIo(server, {
  cors: {
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);
      
      // Check if the origin is allowed
      if (allowedOrigins.includes(origin) || origin.includes('onrender.com')) {
        return callback(null, true);
      }
      
      // Log the origin for debugging
      console.log(`Blocked CORS origin: ${origin}`);
      return callback(null, true); // Allow all for now - can restrict later
    },
    methods: ["GET", "POST", "OPTIONS"],
    credentials: true
  },
  // Mobile-optimized transport settings
  transports: ['polling', 'websocket'], // Polling first for mobile compatibility
  allowEIO3: true,
  // Extended timeouts for mobile connections
  pingTimeout: 30000,
  pingInterval: 25000,
  // Allow upgrade from polling to websocket
  allowUpgrades: true,
  // Compression settings for mobile
  compression: true,
  // Cookie settings for mobile browsers
  cookie: {
    name: "io",
    httpOnly: false,
    sameSite: "none",
    secure: true
  }
});

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin) || (origin && origin.includes('onrender.com'))) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));
app.use(express.json());

// Store active rooms and games
const rooms = new Map();
const playerSockets = new Map(); // socketId -> roomId

// Game logic utilities
const checkWinner = (board) => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ];

  for (let line of lines) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }

  // Check for draw
  if (board.every(cell => cell !== null)) {
    return { winner: 'draw', line: null };
  }

  return { winner: null, line: null };
};

const createRoom = () => {
  const roomId = Math.random().toString(36).substring(2, 8).toUpperCase();
  const room = {
    id: roomId,
    players: [],
    board: Array(9).fill(null),
    currentPlayer: 'X',
    gameState: 'waiting', // waiting, playing, finished
    winner: null,
    winningLine: null,
    createdAt: Date.now()
  };
  rooms.set(roomId, room);
  return room;
};

// Socket.IO event handlers
io.on('connection', (socket) => {
  console.log('Player connected:', socket.id);

  // Create a new room
  socket.on('create-room', (playerName) => {
    const room = createRoom();
    room.players.push({
      id: socket.id,
      name: playerName || 'Player 1',
      symbol: 'X',
      isHost: true
    });

    socket.join(room.id);
    playerSockets.set(socket.id, room.id);

    socket.emit('room-created', {
      roomId: room.id,
      player: room.players[0]
    });

    socket.emit('game-state', room);
    console.log(`Room ${room.id} created by ${playerName}`);
  });

  // Join existing room
  socket.on('join-room', (data) => {
    const { roomId, playerName } = data;
    const room = rooms.get(roomId);

    if (!room) {
      socket.emit('error', { message: 'Room not found' });
      return;
    }

    if (room.players.length >= 2) {
      socket.emit('error', { message: 'Room is full' });
      return;
    }

    if (room.gameState === 'playing') {
      socket.emit('error', { message: 'Game already in progress' });
      return;
    }

    const player = {
      id: socket.id,
      name: playerName || 'Player 2',
      symbol: 'O',
      isHost: false
    };

    room.players.push(player);
    room.gameState = 'playing';

    socket.join(room.id);
    playerSockets.set(socket.id, room.id);

    // Notify all players in room
    io.to(room.id).emit('player-joined', player);
    io.to(room.id).emit('game-state', room);

    console.log(`${playerName} joined room ${roomId}`);
  });

  // Make a move
  socket.on('make-move', (data) => {
    const { position } = data;
    const roomId = playerSockets.get(socket.id);
    const room = rooms.get(roomId);

    if (!room) {
      socket.emit('error', { message: 'Room not found' });
      return;
    }

    if (room.gameState !== 'playing') {
      socket.emit('error', { message: 'Game not in progress' });
      return;
    }

    const player = room.players.find(p => p.id === socket.id);
    if (!player) {
      socket.emit('error', { message: 'Player not found in room' });
      return;
    }

    if (player.symbol !== room.currentPlayer) {
      socket.emit('error', { message: 'Not your turn' });
      return;
    }

    if (room.board[position] !== null) {
      socket.emit('error', { message: 'Position already taken' });
      return;
    }

    // Make the move
    room.board[position] = player.symbol;
    
    // Check for winner or draw
    const result = checkWinner(room.board);
    if (result.winner) {
      room.gameState = 'finished';
      room.winner = result.winner;
      room.winningLine = result.line;
    } else {
      // Switch turns
      room.currentPlayer = room.currentPlayer === 'X' ? 'O' : 'X';
    }

    // Broadcast updated game state
    io.to(room.id).emit('game-state', room);
    io.to(room.id).emit('move-made', {
      position,
      player: player.symbol,
      board: room.board
    });

    if (result.winner) {
      io.to(room.id).emit('game-over', {
        winner: result.winner,
        winningLine: result.line
      });
    }
  });

  // Restart game
  socket.on('restart-game', () => {
    const roomId = playerSockets.get(socket.id);
    const room = rooms.get(roomId);

    if (!room) {
      socket.emit('error', { message: 'Room not found' });
      return;
    }

    const player = room.players.find(p => p.id === socket.id);
    if (!player || !player.isHost) {
      socket.emit('error', { message: 'Only the host can restart the game' });
      return;
    }

    // Reset game state
    room.board = Array(9).fill(null);
    room.currentPlayer = 'X';
    room.gameState = 'playing';
    room.winner = null;
    room.winningLine = null;

    io.to(room.id).emit('game-restarted');
    io.to(room.id).emit('game-state', room);
  });

  // Get room info
  socket.on('get-room-info', (roomId) => {
    const room = rooms.get(roomId);
    if (room) {
      socket.emit('room-info', room);
    } else {
      socket.emit('error', { message: 'Room not found' });
    }
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log('Player disconnected:', socket.id);
    
    const roomId = playerSockets.get(socket.id);
    if (roomId) {
      const room = rooms.get(roomId);
      if (room) {
        // Remove player from room
        room.players = room.players.filter(p => p.id !== socket.id);
        
        if (room.players.length === 0) {
          // Delete empty room
          rooms.delete(roomId);
          console.log(`Room ${roomId} deleted`);
        } else {
          // Notify remaining players
          io.to(roomId).emit('player-disconnected', socket.id);
          io.to(roomId).emit('game-state', room);
        }
      }
      playerSockets.delete(socket.id);
    }
  });
});

// Clean up old empty rooms periodically
setInterval(() => {
  const now = Date.now();
  for (const [roomId, room] of rooms.entries()) {
    if (room.players.length === 0 && now - room.createdAt > 300000) { // 5 minutes
      rooms.delete(roomId);
      console.log(`Cleaned up old room: ${roomId}`);
    }
  }
}, 60000); // Check every minute

// API endpoints
app.get('/api/rooms', (req, res) => {
  const roomList = Array.from(rooms.values()).map(room => ({
    id: room.id,
    playerCount: room.players.length,
    gameState: room.gameState,
    createdAt: room.createdAt
  }));
  res.json(roomList);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', rooms: rooms.size, connections: playerSockets.size });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Tic Tac Toe server running on port ${PORT}`);
  console.log(`🌐 CORS enabled for: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
});