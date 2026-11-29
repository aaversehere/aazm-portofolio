import React, { useState, useEffect, useRef } from 'react';

/**
 * TypewriterText:
 * Simulates mechanical typewriter effect when scrolled into view,
 * respects prefers-reduced-motion, and exposes full text to assistive tech.
 */
export const TypewriterText = ({
  text,
  className = '',
  speed = 40,
  delay = 120,
  as: Component = 'h2',
  cursorClassName = 'text-accent-blue dark:text-accent-cyan'
}) => {
  const [typedState, setTypedState] = useState({ target: '', count: 0 });
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasStarted(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted || prefersReducedMotion) return undefined;

    let currentIndex = 0;
    let intervalId = null;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        if (currentIndex < text.length) {
          currentIndex += 1;
          setTypedState({ target: text, count: currentIndex });
        } else {
          clearInterval(intervalId);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [hasStarted, prefersReducedMotion, text, speed, delay]);

  const displayedText = !hasStarted
    ? ''
    : prefersReducedMotion
      ? text
      : typedState.target === text
        ? text.slice(0, typedState.count)
        : '';

  return (
    <Component
      ref={elementRef}
      aria-label={text}
      className={`inline-flex items-baseline flex-wrap ${className}`}
    >
      <span aria-hidden="true">{displayedText}</span>
      <span
        className={`inline-block ml-1 font-light animate-pulse ${cursorClassName}`}
        aria-hidden="true"
      >
        |
      </span>
    </Component>
  );
};

export default TypewriterText;
