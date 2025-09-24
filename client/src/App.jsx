import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './components/Toast';
import GameModeSelector from './components/GameModeSelector';
import LocalGame from './components/LocalGame';
import AIGame from './components/AIGame';
import OnlineGame from './components/OnlineGame';
import Scoreboard from './components/Scoreboard';
import SoundToggle from './components/SoundToggle';
import ThemeToggle from './components/ThemeToggle';
import AnimatedLogo from './components/AnimatedLogo';
import { useSound } from './hooks/useSound';

function App() {
  const [gameMode, setGameMode] = useState(null); // 'local', 'ai', 'online'
  const [aiDifficulty, setAiDifficulty] = useState('easy');
  const [scores, setScores] = useState({
    playerX: 0,
    playerO: 0,
    draws: 0
  });
  const [soundEnabled, setSoundEnabled] = useState(true);

  const { playSound } = useSound(soundEnabled);

  // Handle browser back button
  useEffect(() => {
    const handlePopState = (event) => {
      if (gameMode) {
        setGameMode(null);
        // Prevent the default back navigation
        window.history.pushState({ gameMode: null }, '', window.location.pathname);
      }
    };

    // Push initial state
    if (gameMode) {
      window.history.pushState({ gameMode }, '', window.location.pathname);
    }

    window.addEventListener('popstate', handlePopState);
    
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [gameMode]);

  // Load scores from localStorage
  useEffect(() => {
    const savedScores = localStorage.getItem('tictactoe-scores');
    if (savedScores) {
      setScores(JSON.parse(savedScores));
    }
  }, []);

  // Save scores to localStorage
  useEffect(() => {
    localStorage.setItem('tictactoe-scores', JSON.stringify(scores));
  }, [scores]);

  const updateScore = (winner) => {
    if (winner === 'X') {
      setScores(prev => ({ ...prev, playerX: prev.playerX + 1 }));
      playSound('win');
    } else if (winner === 'O') {
      setScores(prev => ({ ...prev, playerO: prev.playerO + 1 }));
      playSound('win');
    } else if (winner === 'draw') {
      setScores(prev => ({ ...prev, draws: prev.draws + 1 }));
      playSound('draw');
    }
  };

  const resetScores = () => {
    setScores({ playerX: 0, playerO: 0, draws: 0 });
    localStorage.removeItem('tictactoe-scores');
  };

  const handleBackToMenu = () => {
    setGameMode(null);
    // Update browser history
    window.history.replaceState({ gameMode: null }, '', window.location.pathname);
  };

  const handleModeSelect = (mode, difficulty = 'easy') => {
    setGameMode(mode);
    if (mode === 'ai') {
      setAiDifficulty(difficulty);
    }
    playSound('click');
    // Push new state to browser history
    window.history.pushState({ gameMode: mode }, '', window.location.pathname);
  };

  return (
    <ThemeProvider>
      <ToastProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
          {/* Header */}
          <header className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-700 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm">
            <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 sm:py-4">
              <div className="flex justify-between items-center h-12 sm:h-auto">
                {/* Mobile Back Button */}
                {gameMode && (
                  <motion.button
                    className="flex md:hidden items-center justify-center w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors mr-2"
                    onClick={handleBackToMenu}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                  </motion.button>
                )}
                
                {/* Logo Section */}
                <motion.div
                  className="flex items-center space-x-2 sm:space-x-4 group flex-1 sm:flex-initial"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, type: "spring" }}
                >
                  <AnimatedLogo size={32} className="sm:w-12 sm:h-12 group-hover:scale-110 transition-transform duration-300" />
                  <div className="flex flex-col">
                    <motion.h1 
                      className="text-base sm:text-2xl font-bold bg-gradient-to-r from-gray-900 via-primary-600 to-gray-900 dark:from-white dark:via-primary-400 dark:to-white bg-clip-text text-transparent"
                      whileHover={{ scale: 1.05 }}
                      animate={{ 
                        backgroundPosition: ["0%", "100%", "0%"]
                      }}
                      transition={{ 
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      style={{
                        backgroundSize: "200% 200%"
                      }}
                    >
                      Tic Tac Toe
                    </motion.h1>
                    <motion.span 
                      className="text-xs text-primary-500 dark:text-primary-400 font-medium tracking-widest uppercase hidden sm:block"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 }}
                    >
                      Modern Gaming
                    </motion.span>
                  </div>
                </motion.div>
                
                {/* Controls Section */}
                <div className="flex items-center space-x-1 sm:space-x-3">
                  {/* Mobile controls */}
                  <div className="flex md:hidden items-center space-x-1">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <SoundToggle 
                        enabled={soundEnabled} 
                        onToggle={setSoundEnabled}
                      />
                    </div>
                    <div className="w-8 h-8 flex items-center justify-center">
                      <ThemeToggle />
                    </div>
                  </div>
                  
                  {/* Desktop controls */}
                  <motion.div
                    className="hidden md:flex items-center space-x-3 px-4 py-2 bg-gray-100/60 dark:bg-gray-700/60 rounded-full backdrop-blur-sm border border-gray-200/60 dark:border-gray-600/60"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                  >
                    <SoundToggle 
                      enabled={soundEnabled} 
                      onToggle={setSoundEnabled}
                    />
                    <div className="w-px h-5 bg-gray-300 dark:bg-gray-600"></div>
                    <ThemeToggle />
                  </motion.div>
                  
                  {/* Desktop Back Button */}
                  {gameMode && (
                    <motion.button
                      className="hidden md:flex btn-secondary text-sm px-4 py-2 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary-200 dark:hover:border-primary-700"
                      onClick={handleBackToMenu}
                      initial={{ opacity: 0, scale: 0.8, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span>Back to Menu</span>
                      </div>
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
            <AnimatePresence mode="wait">
          {!gameMode ? (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <GameModeSelector onSelectMode={handleModeSelect} />
              <div className="mt-8">
                <Scoreboard scores={scores} onReset={resetScores} />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={gameMode}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <Scoreboard scores={scores} onReset={resetScores} />
              
              {gameMode === 'local' && (
                <LocalGame 
                  onGameEnd={updateScore} 
                  playSound={playSound}
                />
              )}
              
              {gameMode === 'ai' && (
                <AIGame 
                  difficulty={aiDifficulty}
                  onGameEnd={updateScore}
                  playSound={playSound}
                />
              )}
              
              {gameMode === 'online' && (
                <OnlineGame 
                  onGameEnd={updateScore}
                  playSound={playSound}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

          {/* Footer */}
          <footer className="mt-12 pb-6 text-center text-gray-500 dark:text-gray-400">
            <p className="text-sm">
              Built with React, Socket.IO & Framer Motion
            </p>
          </footer>
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
};

export default App;