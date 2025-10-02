'use client';

import { useTypewriter } from '@/lib/hooks/useTypewriter';

interface TypewriterTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  showCursor?: boolean;
}

export default function TypewriterText({ 
  text, 
  speed = 50, 
  delay = 0, 
  className = '',
  showCursor = true 
}: TypewriterTextProps) {
  const { displayedText, isComplete } = useTypewriter({ text, speed, delay });

  return (
    <span className={className}>
      {displayedText}
      {showCursor && !isComplete && (
        <span className="animate-blink text-primary ml-1">|</span>
      )}
    </span>
  );
}

