import { useState, useEffect } from 'react';

interface TypingAnimationProps {
  words: string[];
  className?: string;
}

export function TypingAnimation({ words, className = '' }: TypingAnimationProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  // Calculate the width needed for the longest word to prevent layout shift
  const longestWord = words.reduce((a, b) => a.length > b.length ? a : b, '');

  useEffect(() => {
    const currentWord = words[currentWordIndex];
    
    // Cursor blink effect
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);

    const typingSpeed = isDeleting ? 50 : 100; // Slower for enterprise feel
    const pauseDuration = isDeleting ? 300 : 2000; // Pause after typing complete

    const timer = setTimeout(() => {
      if (!isDeleting && currentText === currentWord) {
        // Finished typing, pause then start deleting
        setTimeout(() => setIsDeleting(true), pauseDuration);
      } else if (isDeleting && currentText === '') {
        // Finished deleting, move to next word
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      } else if (isDeleting) {
        // Continue deleting
        setCurrentText(currentWord.substring(0, currentText.length - 1));
      } else {
        // Continue typing
        setCurrentText(currentWord.substring(0, currentText.length + 1));
      }
    }, typingSpeed);

    return () => {
      clearTimeout(timer);
      clearInterval(cursorInterval);
    };
  }, [currentText, isDeleting, currentWordIndex, words]);

  return (
    <span className={`inline-block align-baseline ${className}`} style={{ minWidth: `${longestWord.length * 0.6}em` }}>
      <span>{currentText}</span>
      <span 
        className="inline-block w-[2px] h-[0.9em] bg-[#0060b4] ml-1 align-middle"
        style={{ opacity: showCursor ? 1 : 0 }}
      />
    </span>
  );
}
