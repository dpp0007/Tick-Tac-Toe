import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { io } from 'socket.io-client';
import GameBoard from './GameBoard';
import PlayerIndicator from './PlayerIndicator';
import Confetti from 'react-confetti';

const OnlineGame = ({ onGameEnd, playSound }) => {
  const [socket, setSocket] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('disconnected'); // disconnected, connecting, connected
  const [gameMode, setGameMode] = useState('menu'); // menu, create, join, waiting, playing
  const [playerName, setPlayerName] = useState('');
  const [roomId, setRoomId] = useState('');
  const [gameState, setGameState] = useState(null);
  const [currentPlayer, setCurrentPlayer] = useState(null);
  const [isHost, setIsHost] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [error, setError] = useState('');
  const socketRef = useRef(null);

  // Initialize socket connection
  useEffect(() => {
    // Get server URL from environment variables or fallback to localhost
    const serverUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:3001';
    
    console.log('Connecting to server:', serverUrl); // Debug log
    console.log('User Agent:', navigator.userAgent); // Mobile detection
    
    // Detect mobile browsers for better transport configuration
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    console.log('Mobile device detected:', isMobile);
    
    const socketConfig = {
      autoConnect: false,
      // Mobile browsers work better with polling first, then websocket
      transports: isMobile ? ['polling', 'websocket'] : ['websocket', 'polling'],
      timeout: 15000, // Increased timeout for mobile
      forceNew: true,
      reconnection: true,
      reconnectionAttempts: 8, // More attempts for mobile
      reconnectionDelay: 2000, // Longer delay for mobile
      reconnectionDelayMax: 10000,
      maxReconnectionAttempts: 8,
      // Additional mobile-specific options
      upgrade: true,
      rememberUpgrade: false,
      // Force HTTPS for production
      secure: serverUrl.startsWith('https://'),
      // Disable ping timeout for mobile stability
      pingTimeout: 30000,
      pingInterval: 25000
    };
    
    console.log('Socket configuration:', socketConfig);
    
    const newSocket = io(serverUrl, socketConfig);

    socketRef.current = newSocket;
    setSocket(newSocket);

    // Socket event handlers with mobile-specific logging
    newSocket.on('connect', () => {
      console.log('✅ Connected to server successfully');
      console.log('Transport:', newSocket.io.engine.transport.name);
      setConnectionStatus('connected');
      setError('');
    });

    newSocket.on('disconnect', (reason) => {
      console.log('❌ Disconnected from server. Reason:', reason);
      setConnectionStatus('disconnected');
      setError('Connection lost. Trying to reconnect...');
    });

    newSocket.on('connect_error', (error) => {
      console.error('❌ Connection error:', error);
      console.log('Available transports:', newSocket.io.engine?.transports);
      setConnectionStatus('disconnected');
      setError(`Cannot connect to server at ${serverUrl}. ${isMobile ? 'Mobile connection' : 'Desktop connection'} failed. Please check your internet connection.`);
    });

    newSocket.on('room-created', (data) => {
      setRoomId(data.roomId);
      setCurrentPlayer(data.player);
      setIsHost(true);
      setGameMode('waiting');
      playSound('notification');
    });

    newSocket.on('player-joined', (player) => {
      setError('');
      playSound('notification');
    });

    newSocket.on('game-state', (state) => {
      setGameState(state);
      if (state.gameState === 'playing') {
        setGameMode('playing');
      }
    });

    newSocket.on('move-made', (data) => {
      playSound('move');
    });

    newSocket.on('game-over', (data) => {
      onGameEnd(data.winner);
      if (data.winner !== 'draw' && 
          ((data.winner === 'X' && currentPlayer?.symbol === 'X') ||
           (data.winner === 'O' && currentPlayer?.symbol === 'O'))) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    });

    newSocket.on('game-restarted', () => {
      setShowConfetti(false);
      playSound('click');
    });

    newSocket.on('player-disconnected', (socketId) => {
      setError('Opponent disconnected. Waiting for reconnection...');
    });

    newSocket.on('error', (data) => {
      setError(data.message);
      playSound('error');
    });

    return () => {
      newSocket.close();
    };
  }, [onGameEnd, playSound]);

  // Connect to server
  const handleConnect = useCallback(() => {
    if (playerName.trim() === '') {
      setError('Please enter your name');
      return;
    }

    setConnectionStatus('connecting');
    setError('');
    socket.connect();
  }, [socket, playerName]);

  // Create room
  const handleCreateRoom = useCallback(() => {
    if (!socket || connectionStatus !== 'connected') return;
    
    socket.emit('create-room', playerName);
  }, [socket, connectionStatus, playerName]);

  // Join room
  const handleJoinRoom = useCallback(() => {
    if (!socket || connectionStatus !== 'connected' || roomId.trim() === '') {
      setError('Please enter a valid room ID');
      return;
    }

    socket.emit('join-room', { roomId: roomId.toUpperCase(), playerName });
  }, [socket, connectionStatus, roomId, playerName]);

  // Make move
  const handleCellClick = useCallback((index) => {
    if (!gameState || gameState.gameState !== 'playing' || 
        !currentPlayer || currentPlayer.symbol !== gameState.currentPlayer ||
        gameState.board[index] !== null) {
      return;
    }

    socket.emit('make-move', { position: index });
  }, [socket, gameState, currentPlayer]);

  // Restart game
  const handleRestart = useCallback(() => {
    if (!isHost) return;
    socket.emit('restart-game');
  }, [socket, isHost]);

  // Leave room
  const handleLeaveRoom = useCallback(() => {
    setGameMode('menu');
    setGameState(null);
    setCurrentPlayer(null);
    setIsHost(false);
    setRoomId('');
    setShowConfetti(false);
    setError('');
    if (socket) {
      socket.disconnect();
      socket.connect();
    }
  }, [socket]);

  // Get player names
  const getPlayerNames = () => {
    if (!gameState || !gameState.players) return { player1: 'Player 1', player2: 'Player 2' };
    
    const player1 = gameState.players.find(p => p.symbol === 'X');
    const player2 = gameState.players.find(p => p.symbol === 'O');
    
    return {
      player1: player1?.name || 'Player 1',
      player2: player2?.name || 'Player 2'
    };
  };

  // Connection screen
  if (connectionStatus === 'disconnected' && gameMode === 'menu') {
    return (
      <div className="space-y-6 px-4">
        <div className="text-center">
          <motion.h2 
            className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Online Multiplayer
          </motion.h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Play with friends over the internet</p>
        </div>

        <div className="card max-w-sm sm:max-w-md mx-auto">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm sm:text-base"
                placeholder="Enter your name"
                maxLength={20}
                onKeyPress={(e) => e.key === 'Enter' && handleConnect()}
              />
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-800 dark:text-red-200 px-4 py-3 rounded-lg text-sm"
              >
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.502 0L4.232 15.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  {error}
                </div>
              </motion.div>
            )}

            <motion.button
              className="btn-primary w-full text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
              onClick={handleConnect}
              disabled={connectionStatus === 'connecting'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {connectionStatus === 'connecting' ? (
                <span className="flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                  />
                  Connecting...
                </span>
              ) : (
                'Connect to Server'
              )}
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  // Room selection screen
  if (connectionStatus === 'connected' && gameMode === 'menu') {
    return (
      <div className="space-y-6 px-4">
        <div className="text-center">
          <motion.h2 
            className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Online Multiplayer
          </motion.h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Connected as: <span className="font-semibold text-gray-900 dark:text-white">{playerName}</span></p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 max-w-xl sm:max-w-2xl mx-auto">
          {/* Create Room */}
          <motion.div
            className="card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-start space-x-4 mb-4">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Create Room</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Create a new game room and invite a friend
                </p>
              </div>
            </div>
            <motion.button
              className="btn-primary w-full text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
              onClick={handleCreateRoom}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Create Room
            </motion.button>
          </motion.div>

          {/* Join Room */}
          <motion.div
            className="card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-start space-x-4 mb-4">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center text-green-600 dark:text-green-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Join Room</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  Enter a room code to join an existing game
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm sm:text-base"
                placeholder="Enter room code"
                maxLength={6}
                onKeyPress={(e) => e.key === 'Enter' && handleJoinRoom()}
              />
              <motion.button
                className="btn-primary w-full bg-green-600 hover:bg-green-700 text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
                onClick={handleJoinRoom}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Join Room
              </motion.button>
            </div>
          </motion.div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-800 dark:text-red-200 px-4 py-3 rounded-lg text-sm"
          >
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.502 0L4.232 15.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              {error}
            </div>
          </motion.div>
        )}
      </div>
    );
  }

  // Waiting for player screen
  if (gameMode === 'waiting') {
    return (
      <div className="space-y-6 px-4">
        <div className="text-center">
          <motion.h2 
            className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Room Created
          </motion.h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Waiting for another player to join</p>
        </div>

        <div className="card max-w-sm sm:max-w-md mx-auto text-center">
          <div className="space-y-4 sm:space-y-6">
            <div className="w-16 h-16 mx-auto bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
              <motion.svg
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 text-primary-600 dark:text-primary-400"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </motion.svg>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3">Room Code</h3>
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 sm:p-4 mb-4 border border-gray-200 dark:border-gray-700">
                <span className="text-2xl sm:text-3xl font-mono font-bold text-primary-600 dark:text-primary-400">
                  {roomId}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                Share this code with your friend to join
              </p>
            </div>

            <motion.button
              className="btn-secondary w-full text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
              onClick={handleLeaveRoom}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Cancel
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  // Game playing screen
  if (gameMode === 'playing' && gameState) {
    const playerNames = getPlayerNames();
    
    return (
      <div className="space-y-6 px-4">
        {/* Confetti Effect */}
        <AnimatePresence>
          {showConfetti && (
            <Confetti
              width={window.innerWidth}
              height={window.innerHeight}
              numberOfPieces={200}
              recycle={false}
              gravity={0.3}
            />
          )}
        </AnimatePresence>

        {/* Game Header */}
        <div className="text-center">
          <motion.h2 
            className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Room: {roomId}
          </motion.h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Online multiplayer game in progress
          </p>
        </div>

        {/* Player Indicator */}
        <PlayerIndicator
          currentPlayer={gameState.currentPlayer}
          gameStatus={gameState.gameState}
          winner={gameState.winner}
          player1Name={playerNames.player1}
          player2Name={playerNames.player2}
        />

        {/* Game Board */}
        <div className="flex justify-center">
          <GameBoard
            board={gameState.board}
            onCellClick={handleCellClick}
            disabled={
              gameState.gameState !== 'playing' || 
              !currentPlayer || 
              currentPlayer.symbol !== gameState.currentPlayer
            }
            winningLine={gameState.winningLine}
            currentPlayer={gameState.currentPlayer}
          />
        </div>

        {/* Game Controls */}
        <div className="flex justify-center space-x-3 sm:space-x-4 px-4">
          {isHost && (
            <motion.button
              className="btn-primary text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
              onClick={handleRestart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              New Game
            </motion.button>
          )}

          <motion.button
            className="btn-secondary text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
            onClick={handleLeaveRoom}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Leave Room
          </motion.button>
        </div>

        {/* Game Status */}
        <div className="text-center text-sm space-y-2">
          {currentPlayer && (
            <p className="text-gray-600 dark:text-gray-400">
              You are playing as: <span className={currentPlayer.symbol === 'X' ? 'text-primary-600 dark:text-primary-400 font-semibold' : 'text-red-500 dark:text-red-400 font-semibold'}>
                {currentPlayer.symbol} ({currentPlayer.name})
              </span>
            </p>
          )}
          {gameState.gameState === 'playing' && (
            <p className="text-gray-700 dark:text-gray-300">
              {currentPlayer?.symbol === gameState.currentPlayer 
                ? "Your turn! Make your move." 
                : "Waiting for opponent's move..."
              }
            </p>
          )}
          {!isHost && gameState.gameState === 'finished' && (
            <p className="text-gray-500 dark:text-gray-400">Only the host can start a new game</p>
          )}
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-400 dark:border-yellow-700 text-yellow-800 dark:text-yellow-200 px-4 py-3 rounded-lg text-sm"
          >
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.502 0L4.232 15.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              {error}
            </div>
          </motion.div>
        )}
      </div>
    );
  }

  // Loading screen
  return (
    <div className="flex justify-center items-center min-h-64">
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"
        />
        <p className="text-gray-600 dark:text-gray-400">Loading...</p>
      </div>
    </div>
  );
};

export default OnlineGame;