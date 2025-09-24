import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PlayerIndicator = ({ 
  currentPlayer, 
  gameStatus = 'playing', 
  winner = null,
  player1Name = 'Player 1',
  player2Name = 'Player 2',
  isThinking = false
}) => {
  const getStatusMessage = () => {
    if (gameStatus === 'finished') {
      if (winner === 'draw') {
        return "It's a Draw!";
      }
      const winnerName = winner === 'X' ? player1Name : player2Name;
      return `${winnerName} Wins!`;
    }

    if (gameStatus === 'waiting') {
      return "Waiting for opponent...";
    }

    if (isThinking && currentPlayer === 'O') {
      return "AI is thinking...";
    }

    const currentPlayerName = currentPlayer === 'X' ? player1Name : player2Name;
    return `${currentPlayerName}'s Turn`;
  };

  const getStatusColor = () => {
    if (gameStatus === 'finished') {
      if (winner === 'draw') return 'text-yellow-600 dark:text-yellow-400';
      return 'text-green-600 dark:text-green-400';
    }

    if (gameStatus === 'waiting') {
      return 'text-gray-500 dark:text-gray-400';
    }

    return currentPlayer === 'X' 
      ? 'text-primary-600 dark:text-primary-400' 
      : 'text-red-500 dark:text-red-400';
  };

  const StatusIcon = () => {
    if (gameStatus === 'finished') {
      if (winner === 'draw') {
        return (
          <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        );
      }
      return (
        <motion.div 
          className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </motion.div>
      );
    }

    if (gameStatus === 'waiting') {
      return (
        <motion.div 
          className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </motion.div>
      );
    }

    if (isThinking) {
      return (
        <motion.div 
          className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <svg className="w-4 h-4 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </motion.div>
      );
    }

    // Current player indicator
    const bgColor = currentPlayer === 'X' 
      ? 'bg-primary-100 dark:bg-primary-900/30' 
      : 'bg-red-100 dark:bg-red-900/30';
    const textColor = currentPlayer === 'X' 
      ? 'text-primary-600 dark:text-primary-400' 
      : 'text-red-500 dark:text-red-400';

    return (
      <motion.div 
        className={`w-8 h-8 ${bgColor} rounded-full flex items-center justify-center font-bold text-lg ${textColor}`}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {currentPlayer}
      </motion.div>
    );
  };

  return (
    <div className="text-center px-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${gameStatus}-${currentPlayer}-${winner}-${isThinking}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          className="card max-w-sm sm:max-w-md mx-auto p-4 sm:p-6"
        >
          <div className="flex items-center justify-center space-x-2 sm:space-x-3">
            <div className="scale-90 sm:scale-100">
              <StatusIcon />
            </div>
            
            <div className="text-left">
              <motion.h3 
                className={`text-base sm:text-lg font-semibold ${getStatusColor()}`}
                animate={gameStatus === 'finished' && winner !== 'draw' ? {
                  scale: [1, 1.05, 1],
                } : {}}
                transition={{ duration: 0.6, repeat: gameStatus === 'finished' ? Infinity : 0 }}
              >
                {getStatusMessage()}
              </motion.h3>
              
              {/* Additional context */}
              {gameStatus === 'playing' && !isThinking && (
                <motion.p 
                  className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Choose your move
                </motion.p>
              )}

              {isThinking && (
                <motion.p 
                  className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  Calculating best move...
                </motion.p>
              )}
            </div>
          </div>

          {/* Progress bar for AI thinking */}
          {isThinking && (
            <motion.div 
              className="mt-3 sm:mt-4 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                className="h-full bg-primary-500"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default PlayerIndicator;