import React from 'react';
import { motion } from 'framer-motion';

const GameModeSelector = ({ onSelectMode }) => {
  const modes = [
    {
      id: 'local',
      title: 'Local Multiplayer',
      description: 'Play with a friend on the same device',
      icon: 'Users'
    },
    {
      id: 'ai-easy',
      title: 'AI - Easy',
      description: 'Practice against a random AI opponent',
      icon: 'Robot'
    },
    {
      id: 'ai-hard',
      title: 'AI - Hard', 
      description: 'Challenge yourself against unbeatable AI',
      icon: 'Brain'
    },
    {
      id: 'online',
      title: 'Online Multiplayer',
      description: 'Play with friends over the internet',
      icon: 'Globe'
    }
  ];

  const handleModeSelect = (mode) => {
    if (mode.id === 'ai-easy') {
      onSelectMode('ai', 'easy');
    } else if (mode.id === 'ai-hard') {
      onSelectMode('ai', 'hard');
    } else {
      onSelectMode(mode.id);
    }
  };

  const IconComponent = ({ name }) => {
    const icons = {
      Users: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      ),
      Robot: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2zM8.5 9.5a1 1 0 11-2 0 1 1 0 012 0zM15.5 9.5a1 1 0 11-2 0 1 1 0 012 0z" />
        </svg>
      ),
      Brain: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      Globe: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      )
    };
    return icons[name] || null;
  };

  return (
    <div className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-6 sm:mb-8 text-center px-4"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
          Choose Your Game Mode
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
          Select how you want to play Tic Tac Toe
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto px-4">
        {modes.map((mode, index) => (
          <motion.button
            key={mode.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="card group text-left h-full transition-all duration-200 hover:shadow-lg p-4 sm:p-6"
            onClick={() => handleModeSelect(mode)}
          >
            <div className="flex items-start space-x-3 sm:space-x-4">
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400 group-hover:bg-primary-200 dark:group-hover:bg-primary-800/50 transition-colors duration-200">
                <div className="scale-75 sm:scale-100">
                  <IconComponent name={mode.icon} />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-1 sm:mb-2">
                  {mode.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {mode.description}
                </p>
              </div>

              <div className="flex-shrink-0">
                <svg 
                  className="w-5 h-5 text-gray-400 group-hover:text-primary-500 dark:group-hover:text-primary-400 transform group-hover:translate-x-1 transition-all duration-200" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8 text-sm text-gray-500 dark:text-gray-400"
      >
        Choose your challenge level and start playing!
      </motion.div>
    </div>
  );
};

export default GameModeSelector;