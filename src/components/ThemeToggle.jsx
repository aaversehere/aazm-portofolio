import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/themeStore';

export const ThemeToggle = ({ className = '' }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={(e) => toggleTheme(e)}
      type="button"
      id="theme-toggle-button"
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className={`relative p-2.5 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-500 ${
        isDark
          ? 'bg-neutral-800 text-yellow-400 hover:bg-neutral-700 hover:text-yellow-300'
          : 'bg-neutral-200 text-neutral-800 hover:bg-neutral-300 hover:text-neutral-950 shadow-sm'
      } ${className}`}
    >
      <div className="relative w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
        {isDark ? (
          <Sun className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-500 rotate-0 hover:rotate-90" />
        ) : (
          <Moon className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-500 rotate-0 hover:-rotate-12" />
        )}
      </div>
    </button>
  );
};

export default ThemeToggle;
