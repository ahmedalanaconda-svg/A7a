import { useState, useEffect } from 'react';

interface TypedTextProps {
  strings: string[];
  typeSpeed?: number;
  backSpeed?: number;
  loop?: boolean;
}

const TypedText = ({ strings, typeSpeed = 100, backSpeed = 50, loop = true }: TypedTextProps) => {
  const [displayText, setDisplayText] = useState('');
  const [stringIndex, setStringIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentString = strings[stringIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentString.length) {
          setDisplayText(currentString.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (charIndex > 0) {
          setDisplayText(currentString.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          if (loop) {
            setStringIndex((prev) => (prev + 1) % strings.length);
          }
        }
      }
    }, isDeleting ? backSpeed : typeSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, stringIndex, strings, typeSpeed, backSpeed, loop]);

  return (
    <span>
      <span className="text-primary">{displayText}</span>
      <span className="animate-pulse-cursor text-primary">|</span>
    </span>
  );
};

export default TypedText;
