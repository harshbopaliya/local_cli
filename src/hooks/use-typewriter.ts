
'use client';

import { useState, useEffect } from 'react';

export function useTypewriter(text: string, speed = 5) {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    setDisplayText(''); 
    if (text) {
      let i = 0;
      const timer = setInterval(() => {
        if (i < text.length) {
          const char = text.charAt(i);
          setDisplayText(prev => prev + char);
          i++;
        } else {
          clearInterval(timer);
        }
      }, speed);

      return () => {
        clearInterval(timer);
        setDisplayText(text); // Ensure full text is displayed on cleanup
      };
    }
  }, [text, speed]);

  return displayText;
}
