/**
 * Game logic utilities for Tic Tac Toe
 */

export const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6] // diagonals
];

/**
 * Check if there's a winner on the board
 * @param {Array} board - Current game board state
 * @returns {Object} - { winner: string|null, line: Array|null }
 */
export const checkWinner = (board) => {
  for (let line of WINNING_LINES) {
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

/**
 * Get available positions on the board
 * @param {Array} board - Current game board state
 * @returns {Array} - Array of available position indices
 */
export const getAvailablePositions = (board) => {
  return board.map((cell, index) => cell === null ? index : null)
             .filter(pos => pos !== null);
};

/**
 * Check if a position is valid and available
 * @param {Array} board - Current game board state
 * @param {number} position - Position to check
 * @returns {boolean} - True if position is valid and available
 */
export const isValidMove = (board, position) => {
  return position >= 0 && position < 9 && board[position] === null;
};

/**
 * Make a move on the board
 * @param {Array} board - Current game board state
 * @param {number} position - Position to make the move
 * @param {string} player - Player symbol ('X' or 'O')
 * @returns {Array|null} - New board state or null if move is invalid
 */
export const makeMove = (board, position, player) => {
  if (!isValidMove(board, position)) {
    return null;
  }

  const newBoard = [...board];
  newBoard[position] = player;
  return newBoard;
};

/**
 * Get the next player
 * @param {string} currentPlayer - Current player symbol
 * @returns {string} - Next player symbol
 */
export const getNextPlayer = (currentPlayer) => {
  return currentPlayer === 'X' ? 'O' : 'X';
};

/**
 * Calculate game statistics
 * @param {Object} scores - Score object { playerX, playerO, draws }
 * @returns {Object} - Statistics object
 */
export const calculateStats = (scores) => {
  const totalGames = scores.playerX + scores.playerO + scores.draws;
  
  if (totalGames === 0) {
    return {
      totalGames: 0,
      playerXWinRate: 0,
      playerOWinRate: 0,
      drawRate: 0
    };
  }

  return {
    totalGames,
    playerXWinRate: Math.round((scores.playerX / totalGames) * 100),
    playerOWinRate: Math.round((scores.playerO / totalGames) * 100),
    drawRate: Math.round((scores.draws / totalGames) * 100)
  };
};

/**
 * Generate a random room ID
 * @param {number} length - Length of the room ID
 * @returns {string} - Random room ID
 */
export const generateRoomId = (length = 6) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * Format time duration
 * @param {number} ms - Duration in milliseconds
 * @returns {string} - Formatted duration string
 */
export const formatDuration = (ms) => {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (minutes > 0) {
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }
  return `${remainingSeconds}s`;
};

/**
 * Validate player name
 * @param {string} name - Player name to validate
 * @returns {Object} - { valid: boolean, error: string|null }
 */
export const validatePlayerName = (name) => {
  if (!name || name.trim() === '') {
    return { valid: false, error: 'Name is required' };
  }

  if (name.trim().length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters' };
  }

  if (name.trim().length > 20) {
    return { valid: false, error: 'Name must be less than 20 characters' };
  }

  if (!/^[a-zA-Z0-9\s_-]+$/.test(name.trim())) {
    return { valid: false, error: 'Name can only contain letters, numbers, spaces, hyphens, and underscores' };
  }

  return { valid: true, error: null };
};

/**
 * Validate room ID
 * @param {string} roomId - Room ID to validate
 * @returns {Object} - { valid: boolean, error: string|null }
 */
export const validateRoomId = (roomId) => {
  if (!roomId || roomId.trim() === '') {
    return { valid: false, error: 'Room ID is required' };
  }

  if (roomId.trim().length !== 6) {
    return { valid: false, error: 'Room ID must be 6 characters' };
  }

  if (!/^[A-Z0-9]+$/.test(roomId.trim())) {
    return { valid: false, error: 'Room ID can only contain uppercase letters and numbers' };
  }

  return { valid: true, error: null };
};