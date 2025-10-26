import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { DinomonInstance } from '../types';
import { CAPTURE_MINIGAME_CONFIG } from '../constants';
import { playSoundEffect } from '../game/soundManager';

interface CaptureMinigameProps {
  wildDinomon: DinomonInstance;
  onResult: (success: boolean) => void;
}

const ARROW_MAP: Record<string, string> = { 'ArrowUp': '↑', 'ArrowDown': '↓', 'ArrowLeft': '←', 'ArrowRight': '→' };
const VALID_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];

const CaptureMinigame: React.FC<CaptureMinigameProps> = ({ wildDinomon, onResult }) => {
  const [sequence, setSequence] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);

  const config = useMemo(() => {
    const hpPercent = (wildDinomon.currentHp / wildDinomon.maxHp) * 100;
    if (hpPercent < 15) return CAPTURE_MINIGAME_CONFIG.EASY;
    if (hpPercent < 30) return CAPTURE_MINIGAME_CONFIG.MEDIUM;
    if (hpPercent < 50) return CAPTURE_MINIGAME_CONFIG.HARD;
    return null; // Can't capture
  }, [wildDinomon]);

  useEffect(() => {
    if (!config) return;
    const newSequence = Array.from({ length: config.sequenceLength }, () => VALID_KEYS[Math.floor(Math.random() * VALID_KEYS.length)]);
    setSequence(newSequence);
    setTimeLeft(config.timeLimit);
  }, [config]);

  useEffect(() => {
    if (!config) return;
    if (timeLeft <= 0) {
      playSoundEffect('captureFail');
      onResult(false);
      return;
    }
    const timer = setTimeout(() => setTimeLeft(prev => prev - 10), 10);
    return () => clearTimeout(timer);
  }, [timeLeft, config, onResult]);

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    if (!sequence.length) return;
    playSoundEffect('uiConfirm');
    if (event.key === sequence[currentIndex]) {
      const nextIndex = currentIndex + 1;
      if (nextIndex === sequence.length) {
        onResult(true);
      } else {
        setCurrentIndex(nextIndex);
      }
    } else {
      onResult(false);
    }
  }, [currentIndex, sequence, onResult]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  if (!config) {
    return (
      <div className="text-center p-8 bg-gray-900 border-4 border-red-500 rounded-lg">
        <h2 className="text-3xl text-red-500 mb-4">Too Strong!</h2>
        <p>The Dino-mon's health is too high to pacify.</p>
        <button onClick={() => onResult(false)} className="mt-4 px-4 py-2 bg-gray-600 rounded">Back</button>
      </div>
    );
  }

  return (
    <div className="text-center p-8 bg-gray-900 border-4 border-blue-500 rounded-lg w-96">
      <h2 className="text-3xl text-blue-300 mb-4">Pacify Sequence!</h2>
      <div className="flex justify-center space-x-4 mb-4">
        {sequence.map((key, index) => (
          <div
            key={index}
            className={`w-16 h-16 text-4xl flex items-center justify-center rounded-lg border-2
              ${index < currentIndex ? 'bg-green-500 border-green-300' : 'bg-gray-700 border-gray-500'}
            `}
          >
            {ARROW_MAP[key]}
          </div>
        ))}
      </div>
      <p className="mb-4">Time Remaining:</p>
      <div className="w-full bg-gray-700 border-2 border-white h-4 rounded-sm overflow-hidden">
        <div className="bg-blue-500 h-full" style={{ width: `${(timeLeft / config.timeLimit) * 100}%` }}></div>
      </div>
    </div>
  );
};

export default CaptureMinigame;