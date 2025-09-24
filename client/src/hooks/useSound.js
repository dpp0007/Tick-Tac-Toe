import { useCallback } from 'react';

// Simple sound effects using Web Audio API and synthetic sounds
const useSound = (enabled = true) => {
  const audioContext = typeof window !== 'undefined' && window.AudioContext 
    ? new (window.AudioContext || window.webkitAudioContext)()
    : null;

  const playTone = useCallback((frequency, duration, type = 'sine', volume = 0.1) => {
    if (!enabled || !audioContext) return;

    try {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;

      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }, [enabled, audioContext]);

  const playClick = useCallback(() => {
    playTone(800, 0.1, 'square', 0.05);
  }, [playTone]);

  const playMove = useCallback(() => {
    // Pleasant chord progression for moves
    playTone(523.25, 0.2, 'sine', 0.08); // C5
    setTimeout(() => playTone(659.25, 0.15, 'sine', 0.06), 50); // E5
  }, [playTone]);

  const playWin = useCallback(() => {
    // Victory fanfare
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, index) => {
      setTimeout(() => {
        playTone(freq, 0.3, 'sine', 0.1);
      }, index * 150);
    });
  }, [playTone]);

  const playDraw = useCallback(() => {
    // Neutral draw sound
    playTone(440, 0.5, 'triangle', 0.08);
  }, [playTone]);

  const playError = useCallback(() => {
    // Error buzz
    playTone(200, 0.3, 'sawtooth', 0.08);
  }, [playTone]);

  const playNotification = useCallback(() => {
    // Gentle notification
    playTone(880, 0.2, 'sine', 0.06);
    setTimeout(() => playTone(1174.66, 0.2, 'sine', 0.04), 100);
  }, [playTone]);

  const playSound = useCallback((soundType) => {
    switch (soundType) {
      case 'click':
        playClick();
        break;
      case 'move':
        playMove();
        break;
      case 'win':
        playWin();
        break;
      case 'draw':
        playDraw();
        break;
      case 'error':
        playError();
        break;
      case 'notification':
        playNotification();
        break;
      default:
        playClick();
    }
  }, [playClick, playMove, playWin, playDraw, playError, playNotification]);

  return {
    playSound,
    playClick,
    playMove,
    playWin,
    playDraw,
    playError,
    playNotification
  };
};

export { useSound };