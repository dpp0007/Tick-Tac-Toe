import React from 'react';
import { motion } from 'framer-motion';

const GameBoard = ({ 
  board, 
  onCellClick, 
  disabled = false, 
  winningLine = null,
  currentPlayer = 'X'
}) => {
  const cellVariants = {
    hover: { 
      scale: 1.02, 
      transition: { duration: 0.2 }
    },
    tap: { 
      scale: 0.98,
      transition: { duration: 0.1 }
    }
  };

  const symbolVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 20,
        duration: 0.3
      }
    }
  };

  const isWinningCell = (index) => {
    return winningLine && winningLine.includes(index);
  };

  const getCellClass = (index, value) => {
    let baseClass = `game-cell relative flex items-center justify-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold cursor-pointer transition-all duration-200`;

    if (value === 'X') {
      baseClass += ' text-primary-600 dark:text-primary-400';
    } else if (value === 'O') {
      baseClass += ' text-red-500 dark:text-red-400';
    }

    if (isWinningCell(index)) {
      baseClass += ' ring-2 ring-green-500 bg-green-50 dark:bg-green-900/20';
    }

    if (disabled) {
      baseClass += ' cursor-not-allowed opacity-60';
    }

    return baseClass.trim();
  };

  const getHoverPreview = (index) => {
    if (board[index] || disabled) return '';
    return currentPlayer === 'X' 
      ? 'text-primary-200 dark:text-primary-700' 
      : 'text-red-200 dark:text-red-700';
  };

  return (
    <div className="card w-full max-w-sm sm:max-w-md mx-auto">
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2 md:gap-3 p-3 sm:p-4">
        {board.map((cell, index) => (
          <motion.button
            key={index}
            className={getCellClass(index, cell)}
            onClick={() => onCellClick(index)}
            disabled={disabled || cell !== null}
            variants={cellVariants}
            whileHover={cell === null && !disabled ? "hover" : {}}
            whileTap={cell === null && !disabled ? "tap" : {}}
          >
            {/* Cell content */}
            {cell && (
              <motion.span
                variants={symbolVariants}
                initial="initial"
                animate="animate"
                className="select-none"
              >
                {cell}
              </motion.span>
            )}
            
            {/* Hover preview */}
            {!cell && !disabled && (
              <motion.span
                className={`absolute inset-0 flex items-center justify-center select-none ${getHoverPreview(index)}`}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.1 }}
              >
                {currentPlayer}
              </motion.span>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default GameBoard;