import { useState, useEffect } from 'react';

export const useKeyPress = (): string | null => {
  const [keyPressed, setKeyPressed] = useState<string | null>(null);

  useEffect(() => {
    let timeoutId: number | null = null;
    
    const handleKeyDown = (event: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', 'Escape'].includes(event.key)) {
         event.preventDefault();
         setKeyPressed(event.key);
      }
    };
    
    const handleKeyUp = () => {
        setKeyPressed(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
       if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  return keyPressed;
};
