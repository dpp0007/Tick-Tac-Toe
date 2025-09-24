import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GameBoard from './GameBoard';
import PlayerIndicator from './PlayerIndicator';
import Confetti from 'react-confetti';

const LocalGame = ({ onGameEnd, playSound }) => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [gameStatus, setGameStatus] = useState('playing'); // 'playing', 'finished'
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  // Check for winner
  const checkWinner = useCallback((board) => {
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
  }, []);

  // Handle cell click
  const handleCellClick = useCallback((index) => {
    if (board[index] || gameStatus !== 'playing') return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    playSound('move');

    // Check for game end
    const result = checkWinner(newBoard);
    if (result.winner) {
      setGameStatus('finished');
      setWinner(result.winner);
      setWinningLine(result.line);
      onGameEnd(result.winner);

      // Show celebration popup and hide after 3 seconds
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);

      if (result.winner !== 'draw') {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    } else {
      // Switch player
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  }, [board, currentPlayer, gameStatus, playSound, checkWinner, onGameEnd]);

  // Restart game
  const handleRestart = useCallback(() => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setGameStatus('playing');
    setWinner(null);
    setWinningLine(null);
    setShowConfetti(false);
    setShowCelebration(false);
    playSound('click');
  }, [playSound]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (gameStatus !== 'playing') return;

      const keyMap = {
        '1': 6, '2': 7, '3': 8,  // Bottom row
        '4': 3, '5': 4, '6': 5,  // Middle row
        '7': 0, '8': 1, '9': 2   // Top row
      };

      if (keyMap[e.key] !== undefined) {
        handleCellClick(keyMap[e.key]);
      }

      if (e.key === 'r' && gameStatus === 'finished') {
        handleRestart();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleCellClick, handleRestart, gameStatus]);

  return (
    <div className="space-y-6">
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
      <div className="text-center px-4">
        <motion.h2 
          className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Local Multiplayer
        </motion.h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
          Play with a friend on the same device
        </p>
      </div>

      {/* Player Indicator */}
      <PlayerIndicator
        currentPlayer={currentPlayer}
        gameStatus={gameStatus}
        winner={winner}
        player1Name="Player X"
        player2Name="Player O"
      />

      {/* Game Board */}
      <div className="flex justify-center">
        <GameBoard
          board={board}
          onCellClick={handleCellClick}
          disabled={gameStatus !== 'playing'}
          winningLine={winningLine}
          currentPlayer={currentPlayer}
        />
      </div>

      {/* Game Controls */}
      <div className="flex justify-center space-x-3 sm:space-x-4 px-4">
        <motion.button
          className="btn-primary text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
          onClick={handleRestart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          New Game
        </motion.button>

        {gameStatus === 'finished' && (
          <motion.button
            className="btn-primary text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
            onClick={handleRestart}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Play Again
          </motion.button>
        )}
      </div>

      {/* Keyboard Hints */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400 px-4"
      >
        <div className="flex items-center justify-center space-x-2">
          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
          </svg>
          <p className="hidden sm:block">Use keyboard numbers 1-9 to play (like a numpad) or click the board</p>
          <p className="sm:hidden">Tap the board to play</p>
        </div>
        {gameStatus === 'finished' && (
          <p className="mt-2 opacity-75 hidden sm:block">Press 'R' to restart quickly</p>
        )}
      </motion.div>

      {/* Win Celebration */}
      <AnimatePresence>
        {showCelebration && gameStatus === 'finished' && winner !== 'draw' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="fixed inset-x-0 top-20 flex justify-center pointer-events-none z-50"
          >
            <div className="bg-white dark:bg-gray-800 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200 px-6 py-4 rounded-xl shadow-xl backdrop-blur-sm">
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 0.6,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="flex items-center justify-center"
              >
                <span className="font-bold text-green-600 dark:text-green-400">
                  {winner === 'X' ? 'Player X' : 'Player O'} Wins!
                </span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Draw Message */}
      <AnimatePresence>
        {showCelebration && gameStatus === 'finished' && winner === 'draw' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="fixed inset-x-0 top-20 flex justify-center pointer-events-none z-50"
          >
            <div className="bg-white dark:bg-gray-800 border border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200 px-6 py-4 rounded-xl shadow-xl backdrop-blur-sm">
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 0.6,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="flex items-center justify-center"
              >
                <span className="font-bold">It's a Draw!</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LocalGame;