import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GameBoard from './GameBoard';
import PlayerIndicator from './PlayerIndicator';
import Confetti from 'react-confetti';

const AIGame = ({ difficulty = 'easy', onGameEnd, playSound }) => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [gameStatus, setGameStatus] = useState('playing');
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isAIThinking, setIsAIThinking] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  // AI move logic
  const getAIMove = useCallback((board, difficulty) => {
    const availablePositions = [];
    
    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        availablePositions.push(i);
      }
    }
    
    if (availablePositions.length === 0) return null;

    if (difficulty === 'easy') {
      // Random move
      const randomIndex = Math.floor(Math.random() * availablePositions.length);
      return availablePositions[randomIndex];
    } else {
      // Hard mode - Minimax algorithm
      return getBestMove(board);
    }
  }, []);

  // Minimax implementation for hard AI
  const getBestMove = useCallback((board) => {
    const checkWinner = (board) => {
      const lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
      ];

      for (let line of lines) {
        const [a, b, c] = line;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
          return board[a];
        }
      }

      if (board.every(cell => cell !== null)) return 'draw';
      return null;
    };

    const minimax = (board, depth, isMaximizing) => {
      const winner = checkWinner(board);
      
      if (winner === 'O') return 10 - depth;
      if (winner === 'X') return depth - 10;
      if (winner === 'draw') return 0;
      
      if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < board.length; i++) {
          if (board[i] === null) {
            board[i] = 'O';
            const score = minimax(board, depth + 1, false);
            board[i] = null;
            bestScore = Math.max(score, bestScore);
          }
        }
        return bestScore;
      } else {
        let bestScore = Infinity;
        for (let i = 0; i < board.length; i++) {
          if (board[i] === null) {
            board[i] = 'X';
            const score = minimax(board, depth + 1, true);
            board[i] = null;
            bestScore = Math.min(score, bestScore);
          }
        }
        return bestScore;
      }
    };

    // If it's the first move, play center or corner for efficiency
    const emptyCells = board.filter(cell => cell === null).length;
    if (emptyCells === 9) return 4; // Center
    if (emptyCells === 8 && board[4] === null) return 4; // Take center
    if (emptyCells === 8 && board[4] !== null) return 0; // Take corner

    let bestScore = -Infinity;
    let bestMove = 0;

    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        board[i] = 'O';
        const score = minimax([...board], 0, false);
        board[i] = null;
        
        if (score > bestScore) {
          bestScore = score;
          bestMove = i;
        }
      }
    }

    return bestMove;
  }, []);

  // Check for winner
  const checkWinner = useCallback((board) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (let line of lines) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line };
      }
    }

    if (board.every(cell => cell !== null)) {
      return { winner: 'draw', line: null };
    }

    return { winner: null, line: null };
  }, []);

  // Handle human move
  const handleCellClick = useCallback((index) => {
    if (board[index] || gameStatus !== 'playing' || currentPlayer !== 'X') return;

    const newBoard = [...board];
    newBoard[index] = 'X';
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

      if (result.winner === 'X') {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    } else {
      // Switch to AI turn
      setCurrentPlayer('O');
    }
  }, [board, currentPlayer, gameStatus, playSound, checkWinner, onGameEnd]);

  // AI move effect
  useEffect(() => {
    if (currentPlayer === 'O' && gameStatus === 'playing') {
      setIsAIThinking(true);
      
      // Simulate thinking time
      const thinkingTime = difficulty === 'hard' ? 1000 + Math.random() * 1000 : 500 + Math.random() * 500;
      
      setTimeout(() => {
        const aiMove = getAIMove(board, difficulty);
        if (aiMove !== null) {
          const newBoard = [...board];
          newBoard[aiMove] = 'O';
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

            if (result.winner === 'O') {
              // AI wins, no confetti for human player
            }
          } else {
            setCurrentPlayer('X');
          }
        }
        setIsAIThinking(false);
      }, thinkingTime);
    }
  }, [currentPlayer, gameStatus, board, difficulty, getAIMove, checkWinner, onGameEnd, playSound]);

  // Restart game
  const handleRestart = useCallback(() => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setGameStatus('playing');
    setWinner(null);
    setWinningLine(null);
    setShowConfetti(false);
    setShowCelebration(false);
    setIsAIThinking(false);
    playSound('click');
  }, [playSound]);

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
          AI Game - {difficulty === 'easy' ? 'Easy' : 'Hard'} Mode
        </motion.h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
          {difficulty === 'easy' 
            ? 'AI makes random moves - perfect for practice!' 
            : 'AI uses optimal strategy - can you beat it?'
          }
        </p>
      </div>

      {/* Player Indicator */}
      <PlayerIndicator
        currentPlayer={currentPlayer}
        gameStatus={gameStatus}
        winner={winner}
        player1Name="You"
        player2Name={`AI (${difficulty})`}
        isThinking={isAIThinking}
      />

      {/* Game Board */}
      <div className="flex justify-center">
        <GameBoard
          board={board}
          onCellClick={handleCellClick}
          disabled={gameStatus !== 'playing' || currentPlayer !== 'X' || isAIThinking}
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
          disabled={isAIThinking}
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

      {/* Game Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center text-sm text-gray-500 dark:text-gray-400"
      >
        {difficulty === 'easy' ? (
          <p>The AI plays randomly - great for learning the basics!</p>
        ) : (
          <p>The AI uses the Minimax algorithm - it never makes mistakes!</p>
        )}
        {gameStatus === 'playing' && currentPlayer === 'X' && !isAIThinking && (
          <p className="mt-1">Your turn! Click any empty square.</p>
        )}
      </motion.div>

      {/* Win/Loss Messages */}
      <AnimatePresence>
        {showCelebration && gameStatus === 'finished' && winner === 'X' && (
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
                <span className="font-bold">You Win!</span>
              </motion.div>
            </div>
          </motion.div>
        )}

        {showCelebration && gameStatus === 'finished' && winner === 'O' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="fixed inset-x-0 top-20 flex justify-center pointer-events-none z-50"
          >
            <div className="bg-white dark:bg-gray-800 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-6 py-4 rounded-xl shadow-xl backdrop-blur-sm">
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
                <span className="font-bold">AI Wins!</span>
              </motion.div>
            </div>
          </motion.div>
        )}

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

export default AIGame;