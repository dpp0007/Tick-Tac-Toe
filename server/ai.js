/**
 * AI algorithms for single-player Tic Tac Toe
 * Includes Easy (random) and Hard (Minimax) difficulties
 */

/**
 * Easy AI - Makes random moves from available positions
 * @param {Array} board - Current game board state
 * @returns {number|null} - Position to play or null if board is full
 */
const getEasyAIMove = (board) => {
  const availablePositions = [];
  
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) {
      availablePositions.push(i);
    }
  }
  
  if (availablePositions.length === 0) {
    return null;
  }
  
  // Return random available position
  const randomIndex = Math.floor(Math.random() * availablePositions.length);
  return availablePositions[randomIndex];
};

/**
 * Check if there's a winner on the board
 * @param {Array} board - Current game board state
 * @returns {string|null} - Winner ('X', 'O', 'draw') or null if game continues
 */
const checkWinner = (board) => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ];

  for (let line of lines) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  // Check for draw
  if (board.every(cell => cell !== null)) {
    return 'draw';
  }

  return null;
};

/**
 * Minimax algorithm implementation for optimal AI play
 * @param {Array} board - Current game board state
 * @param {number} depth - Current depth in the game tree
 * @param {boolean} isMaximizing - Whether current player is maximizing
 * @param {string} aiPlayer - AI player symbol ('X' or 'O')
 * @param {string} humanPlayer - Human player symbol ('X' or 'O')
 * @returns {number} - Score for this board state
 */
const minimax = (board, depth, isMaximizing, aiPlayer, humanPlayer) => {
  const winner = checkWinner(board);
  
  // Terminal states
  if (winner === aiPlayer) return 10 - depth;
  if (winner === humanPlayer) return depth - 10;
  if (winner === 'draw') return 0;
  
  if (isMaximizing) {
    let bestScore = -Infinity;
    
    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        board[i] = aiPlayer;
        const score = minimax(board, depth + 1, false, aiPlayer, humanPlayer);
        board[i] = null;
        bestScore = Math.max(score, bestScore);
      }
    }
    
    return bestScore;
  } else {
    let bestScore = Infinity;
    
    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        board[i] = humanPlayer;
        const score = minimax(board, depth + 1, true, aiPlayer, humanPlayer);
        board[i] = null;
        bestScore = Math.min(score, bestScore);
      }
    }
    
    return bestScore;
  }
};

/**
 * Hard AI - Uses Minimax algorithm for optimal play
 * @param {Array} board - Current game board state
 * @param {string} aiPlayer - AI player symbol ('X' or 'O')
 * @returns {number|null} - Best position to play or null if board is full
 */
const getHardAIMove = (board, aiPlayer = 'O') => {
  const humanPlayer = aiPlayer === 'X' ? 'O' : 'X';
  let bestScore = -Infinity;
  let bestMove = null;
  
  // If it's the first move and board is empty, play center or corner for efficiency
  const emptyCells = board.filter(cell => cell === null).length;
  if (emptyCells === 9) {
    // First move - play center
    return 4;
  }
  
  if (emptyCells === 8) {
    // Second move strategy
    if (board[4] === null) {
      return 4; // Take center if available
    } else {
      return 0; // Take corner if center is taken
    }
  }
  
  // Use minimax for remaining moves
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) {
      board[i] = aiPlayer;
      const score = minimax([...board], 0, false, aiPlayer, humanPlayer);
      board[i] = null;
      
      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }
  
  return bestMove;
};

/**
 * Get AI move based on difficulty
 * @param {Array} board - Current game board state
 * @param {string} difficulty - 'easy' or 'hard'
 * @param {string} aiPlayer - AI player symbol ('X' or 'O')
 * @returns {number|null} - Position to play
 */
const getAIMove = (board, difficulty = 'easy', aiPlayer = 'O') => {
  switch (difficulty.toLowerCase()) {
    case 'easy':
      return getEasyAIMove(board);
    case 'hard':
      return getHardAIMove(board, aiPlayer);
    default:
      return getEasyAIMove(board);
  }
};

module.exports = {
  getAIMove,
  getEasyAIMove,
  getHardAIMove,
  checkWinner,
  minimax
};