import React, { useState, useEffect } from 'react';
import { ThemeContext } from './themeStore';

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('azzam_portfolio_theme');
    if (stored) return stored === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [animatingCircle, setAnimatingCircle] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('azzam_portfolio_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('azzam_portfolio_theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = (e) => {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nextDark = !isDark;

    if (prefersReducedMotion) {
      setIsDark(nextDark);
      return;
    }

    const x = e?.clientX ?? window.innerWidth / 2;
    const y = e?.clientY ?? window.innerHeight / 2;

    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    if (document.startViewTransition) {
      const transition = document.startViewTransition(() => {
        setIsDark(nextDark);
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 650,
            easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      });
      return;
    }

    const targetBg = nextDark ? '#0A0A0A' : '#E8E8E8';
    setAnimatingCircle({
      x,
      y,
      radius: maxRadius,
      color: targetBg,
    });

    setTimeout(() => {
      setIsDark(nextDark);
    }, 280);

    setTimeout(() => {
      setAnimatingCircle(null);
    }, 700);
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
      {animatingCircle && (
        <div
          className="theme-reveal-circle"
          style={{
            left: `${animatingCircle.x}px`,
            top: `${animatingCircle.y}px`,
            backgroundColor: animatingCircle.color,
            width: `${animatingCircle.radius * 2.2}px`,
            height: `${animatingCircle.radius * 2.2}px`,
            animation: 'circleExpand 0.65s cubic-bezier(0.25, 1, 0.5, 1) forwards',
          }}
        />
      )}
    </ThemeContext.Provider>
  );
};
