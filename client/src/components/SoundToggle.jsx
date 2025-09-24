import React from 'react';
import { motion } from 'framer-motion';

const SoundToggle = ({ enabled, onToggle }) => {
  return (
    <motion.button
      className={`
        p-2 rounded-lg transition-all duration-200 border
        ${enabled 
          ? 'bg-primary-50 text-primary-600 border-primary-200 dark:bg-primary-900/30 dark:text-primary-400 dark:border-primary-800' 
          : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700 dark:hover:bg-gray-700'
        }
      `}
      onClick={onToggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={enabled ? 'Disable sound' : 'Enable sound'}
    >
      <motion.div
        animate={{ scale: enabled ? 1 : 0.9 }}
        transition={{ duration: 0.2 }}
      >
        {enabled ? (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 9H4a1 1 0 00-1 1v4a1 1 0 001 1h1.586l4.707 4.707C10.923 20.337 12 19.837 12 19V5c0-.837-1.077-1.337-1.707-.707L5.586 9z" />
          </svg>
        ) : (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 9H4a1 1 0 00-1 1v4a1 1 0 001 1h1.586l4.707 4.707C10.923 20.337 12 19.837 12 19V5c0-.837-1.077-1.337-1.707-.707L5.586 9zm12.95-4.95l-7.07 7.07m0 0L18.536 18.192" />
          </svg>
        )}
      </motion.div>
    </motion.button>
  );
};

export default SoundToggle;