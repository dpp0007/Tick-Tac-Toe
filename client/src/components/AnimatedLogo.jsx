import React from 'react';
import { motion } from 'framer-motion';

const AnimatedLogo = ({ size = 48, className = "" }) => {
  return (
    <motion.div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      whileHover={{ scale: 1.1 }}
      transition={{ duration: 0.3, type: "spring" }}
    >
      {/* Outer ring with gradient */}
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 dark:from-primary-300 dark:via-primary-400 dark:to-primary-500"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Inner circle */}
      <div 
        className="absolute inset-1 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow-inner"
        style={{ width: size - 8, height: size - 8 }}
      >
        {/* Grid pattern */}
        <svg
          width={size - 16}
          height={size - 16}
          viewBox="0 0 32 32"
          className="text-primary-600 dark:text-primary-400"
        >
          {/* Grid lines */}
          <line x1="11" y1="4" x2="11" y2="28" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
          <line x1="21" y1="4" x2="21" y2="28" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
          <line x1="4" y1="11" x2="28" y2="11" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
          <line x1="4" y1="21" x2="28" y2="21" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
          
          {/* X symbol */}
          <motion.g
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <line x1="6" y1="6" x2="10" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <line x1="10" y1="6" x2="6" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </motion.g>
          
          {/* O symbol */}
          <motion.circle
            cx="24"
            cy="24"
            r="3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
          />
          
          {/* Winning line effect */}
          <motion.line
            x1="16" y1="8" x2="16" y2="24"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </div>
      
      {/* Glowing particles */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: [
            "0 0 0 0 rgba(59, 130, 246, 0)",
            "0 0 0 10px rgba(59, 130, 246, 0.1)",
            "0 0 0 0 rgba(59, 130, 246, 0)"
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.div>
  );
};

export default AnimatedLogo;