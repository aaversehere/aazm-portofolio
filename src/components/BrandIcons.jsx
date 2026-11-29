import React, { useId } from 'react';

export const ReactIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} {...props}>
    <circle cx="0" cy="0" r="2.05" fill="#00D8FF" />
    <g stroke="#00D8FF" strokeWidth="1.1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

export const TypeScriptIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} {...props}>
    <rect width="24" height="24" rx="5" fill="#3178C6" />
    <path
      d="M4.5 8h8v2.4H9.7v8.6H7.3v-8.6H4.5V8zm9.5 6.7c.8 1 2 1.7 3.4 1.7 1.2 0 2-.6 2-1.4 0-.8-.7-1.3-2.2-1.7-2.3-.7-3.5-1.6-3.5-3.3 0-2.1 1.7-3.5 4-3.5 1.7 0 2.9.6 3.8 1.6l-1.5 1.6c-.6-.7-1.4-1.1-2.3-1.1-1 0-1.7.5-1.7 1.2 0 .7.6 1.1 2.1 1.5 2.5.8 3.7 1.7 3.7 3.5 0 2.2-1.8 3.6-4.3 3.6-2 0-3.5-.8-4.5-2l1-1.7z"
      fill="#ffffff"
    />
  </svg>
);

export const JavaScriptIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} {...props}>
    <rect width="24" height="24" rx="5" fill="#F7DF1E" />
    <path
      d="M6 14.5c.3 1.5 1.4 2.5 3 2.5 1.8 0 2.8-1 2.8-3V7.5H9.5V14c0 .6-.3.9-.8.9-.4 0-.7-.2-.9-.7L6 14.5zm8.2 2.3c.9 1.1 2.2 1.7 3.8 1.7 2.1 0 3.6-1.1 3.6-2.8 0-1.6-1-2.4-3.1-3.2-1.7-.7-2.3-1.2-2.3-2.1 0-.9.7-1.5 1.9-1.5 1.1 0 2 .5 2.6 1.4l1.8-1.5C21.6 7.4 20 6.5 18 6.5c-2.3 0-3.8 1.4-3.8 3.2 0 1.6 1 2.4 2.8 3.1 1.8.7 2.6 1.2 2.6 2.3 0 1.1-.9 1.6-2.1 1.6-1.4 0-2.4-.6-3.1-1.8l-1.8 1.9z"
      fill="#000000"
    />
  </svg>
);

export const TailwindIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#38BDF8" {...props}>
    <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
  </svg>
);

export const HtmlCssIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} {...props}>
    <path d="M3 2l1.8 17.5L12 22l7.2-2.5L21 2H3z" fill="#E34F26" />
    <path d="M12 3.7v16.4l5.6-1.9 1.4-14.5H12z" fill="#EF652A" />
    <path
      d="M7.5 7h9l-.2 2.5H7.7l.3 3.5h7.8l-.5 5.2-3.3 1-3.3-1-.2-2.5H6.2l.4 4.5 5.4 1.7 5.4-1.7.9-9.7H7.3L7.5 7z"
      fill="#ffffff"
    />
  </svg>
);

export const ViteIcon = ({ className = "w-6 h-6", ...props }) => {
  const gradId = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} {...props}>
      <defs>
        <linearGradient id={gradId} x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#41D1FF" />
          <stop offset="1" stopColor="#BD34FE" />
        </linearGradient>
      </defs>
      <path d="M21.5 4.5L12.7 21a.8.8 0 0 1-1.4 0L2.5 4.5a.8.8 0 0 1 .9-1.1l8.3 2.2 8.4-2.2a.8.8 0 0 1 .9 1.1z" fill={`url(#${gradId})`} />
      <path d="M13.2 2.7l-7.3 1.8 3.8 6.4 2.7-.9-2.3 5.4 6.7-7.9-3.2.7 2.2-4.5a.7.7 0 0 0-.6-1z" fill="#FFD427" />
    </svg>
  );
};

export const SupabaseIcon = ({ className = "w-6 h-6", ...props }) => {
  const gradId = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} {...props}>
      <defs>
        <linearGradient id={gradId} x1="3" y1="2" x2="22" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#249361" />
          <stop offset="1" stopColor="#3ECF8E" />
        </linearGradient>
      </defs>
      <path d="M13.8 2.2c-.6-.7-1.8-.3-1.8.7v8.5H3.5c-.8 0-1.3.9-.9 1.6l8.4 11.2c.6.7 1.8.3 1.8-.7v-8.5h8.5c.8 0 1.3-.9.9-1.6L13.8 2.2z" fill={`url(#${gradId})`} />
    </svg>
  );
};

export const PostgresIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#336791" {...props}>
    <path d="M12 2C6.48 2 2 6.48 2 12c0 3.73 2.05 6.98 5.08 8.67.12-.66.27-1.4.37-1.89-.53-.44-1.02-1.06-1.02-1.98 0-1.58 1.28-2.86 2.86-2.86.38 0 .74.07 1.07.21.36-.6.82-1.12 1.37-1.53-.88-.41-1.5-1.3-1.5-2.34 0-1.44 1.17-2.61 2.61-2.61 1.44 0 2.61 1.17 2.61 2.61 0 1.04-.62 1.93-1.5 2.34.55.41 1.01.93 1.37 1.53.33-.14.69-.21 1.07-.21 1.58 0 2.86 1.28 2.86 2.86 0 .92-.49 1.54-1.02 1.98.1.49.25 1.23.37 1.89C19.95 18.98 22 15.73 22 12c0-5.52-4.48-10-10-10z" />
  </svg>
);

export const ChartJsIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} {...props}>
    <circle cx="12" cy="12" r="9" fill="none" stroke="#FF6384" strokeWidth="2.5" />
    <path d="M12 6v6l4.5 3" stroke="#FF9F40" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="12" cy="12" r="2.2" fill="#FF6384" />
  </svg>
);

export const GitIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#F05032" {...props}>
    <path d="M21.7 10.7l-8.4-8.4a2.4 2.4 0 0 0-3.4 0L7.6 4.6l3.3 3.3a2.2 2.2 0 0 1 2.7 2.8l3.1 3.1a2.2 2.2 0 1 1-1.3 1.2l-2.9-2.9v4.4a2.2 2.2 0 1 1-1.8 0v-4.6a2.2 2.2 0 0 1-1.1-2.9L6.4 5.8 2.3 9.9a2.4 2.4 0 0 0 0 3.4l8.4 8.4a2.4 2.4 0 0 0 3.4 0l7.6-7.6a2.4 2.4 0 0 0 0-3.4z" />
  </svg>
);

export const Github = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...props}>
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export const VercelIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...props}>
    <path d="M12 2L24 22H0L12 2Z" />
  </svg>
);

export const DockerIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#2496ED" {...props}>
    <path d="M13.8 8.4h-2.1v2.1h2.1V8.4zm-2.8 0H8.9v2.1H11V8.4zm5.6 0h-2.1v2.1h2.1V8.4zm-8.4 0H6.1v2.1h2.1V8.4zm5.6-2.8h-2.1v2.1h2.1V5.6zm-2.8 0H8.9v2.1H11V5.6zm5.6 0h-2.1v2.1h2.1V5.6zm5.5 6.7c-.5-.4-1.7-.5-2.7-.2-.2-.8-.8-1.5-1.6-1.9l-.6-.3-.4.6c-.5.8-.6 1.7-.3 2.5-.5.3-1.3.4-2.1.4H2.4c-.4 1.9.2 3.8 1.4 5.3C5.5 20.9 8.6 22 12.3 22c6.2 0 10.9-3.6 11.6-8.8.1-.1.1-.3.1-.5-.1 0-.3 0-.5-.4z" />
  </svg>
);

export const VSCodeIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#007ACC" {...props}>
    <path d="M17.6 2.2L11 8.5 6.4 4.8 3.5 6.3v11.4l2.9 1.5 4.6-3.7 6.6 6.3 3.9-1.9V4.1l-3.9-1.9zm-.9 14.6l-5.7-4.8 5.7-4.8v9.6zM6.5 14.6l-1.3-.7V10l1.3-.7 2.3 2.7-2.3 2.6z" />
  </svg>
);

export const AiStudioIcon = ({ className = "w-6 h-6", ...props }) => {
  const gradId = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} {...props}>
      <defs>
        <linearGradient id={gradId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1B73E8" />
          <stop offset="0.5" stopColor="#8E51FF" />
          <stop offset="1" stopColor="#EA4335" />
        </linearGradient>
      </defs>
      <path d="M12 2C12 7.523 7.523 12 2 12C7.523 12 12 16.477 12 22C12 16.477 16.477 12 22 12C16.477 12 12 7.523 12 2Z" fill={`url(#${gradId})`} />
    </svg>
  );
};

export const Figma = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} {...props}>
    <path d="M8 2h4v5H8a2.5 2.5 0 0 1 0-5z" fill="#F24E1E" />
    <path d="M12 2h4a2.5 2.5 0 0 1 0 5h-4V2z" fill="#FF7262" />
    <path d="M12 7h4a2.5 2.5 0 0 1 0 5h-4V7z" fill="#1ABCFE" />
    <path d="M8 12a2.5 2.5 0 0 1 2.5-2.5H12v5H8v-2.5z" fill="#A259FF" />
    <path d="M8 17a2.5 2.5 0 0 1 2.5-2.5H12v2.5a2.5 2.5 0 1 1-5 0h1z" fill="#0ACF83" />
  </svg>
);

export const RestApiIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="18" cy="5" r="3" fill="#10B981" fillOpacity="0.2" />
    <circle cx="6" cy="12" r="3" fill="#10B981" fillOpacity="0.2" />
    <circle cx="18" cy="19" r="3" fill="#10B981" fillOpacity="0.2" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

export const PwaIcon = ({ className = "w-6 h-6", ...props }) => {
  const gradId = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} {...props}>
      <defs>
        <linearGradient id={gradId} x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5A0FC8" />
          <stop offset="1" stopColor="#9C27B0" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="18" height="18" rx="5" fill={`url(#${gradId})`} />
      <path d="M7 14l3-6 2.5 4 4.5-5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="17" cy="7" r="1.5" fill="#FFD54F" />
    </svg>
  );
};

export const Linkedin = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#0A66C2" {...props}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.88a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
  </svg>
);

export const WhatsAppIcon = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...props}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.96 1.38-.5.08-1.14.11-1.84-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5.01-4.44-.15-.2-1.2-1.59-1.2-3.04 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.58.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.17 1.4z" />
  </svg>
);
