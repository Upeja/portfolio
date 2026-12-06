import type { ReactNode } from "react";

interface SkillLogoProps {
  name: string;
}

const LOGOS: Record<string, ReactNode> = {
  "JavaScript (ES6+)": (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#f7df1e" />
      <path
        d="M11.1 17.4c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.1-.7c.2.4.5.6.9.6.4 0 .6-.2.6-.9v-4.7h1.5zm2.4.7c.3.6.9 1 1.8 1 .8 0 1.3-.4 1.3-.9 0-.6-.4-.8-1.4-1.2l-.5-.2c-1.4-.6-2.2-1.3-2.2-2.7 0-1.3 1-2.3 2.6-2.3 1.1 0 1.9.4 2.5 1.4l-1.3.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.2 1.1l.5.2c1.6.7 2.4 1.4 2.4 2.9 0 1.6-1.3 2.5-3 2.5-1.7 0-2.8-.8-3.3-1.9z"
        fill="#111827"
      />
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178c6" />
      <path
        d="M11.6 12.9H9.5v6.4H7.9v-6.4H5.8v-1.4h5.8zm1.1 4.8c.4.4 1 .7 1.7.7.7 0 1.1-.3 1.1-.8 0-.5-.3-.7-1.2-1.1l-.5-.2c-1.2-.5-1.9-1.1-1.9-2.3 0-1.2.9-2.1 2.4-2.1 1 0 1.8.3 2.3 1l-1.1.9c-.3-.4-.7-.6-1.2-.6-.5 0-.8.2-.8.6s.3.6 1 .9l.5.2c1.4.6 2.1 1.2 2.1 2.5 0 1.4-1.1 2.2-2.7 2.2-1.3 0-2.3-.5-2.8-1.2z"
        fill="#ffffff"
      />
    </svg>
  ),
  Python: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M11.9 2.5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.1S3.2 6.7 3.2 11.2c0 4.5 2.5 4.3 2.5 4.3h1.5v-2.1s-.1-2.5 2.4-2.5h4.2s2.3 0 2.3-2.3V4.8s.4-2.3-4.2-2.3M9.5 4c.4 0 .8.3.8.8 0 .4-.3.8-.8.8a.8.8 0 0 1-.8-.8c0-.4.4-.8.8-.8"
        fill="#3776ab"
      />
      <path
        d="M12.1 21.5c4.4 0 4.1-1.9 4.1-1.9v-2h-4.2V17h5.9s2.9.3 2.9-4.2c0-4.5-2.5-4.3-2.5-4.3h-1.5v2.1s.1 2.5-2.4 2.5h-4.2s-2.3 0-2.3 2.3v3.8s-.4 2.3 4.2 2.3m2.4-1.5c-.4 0-.8-.3-.8-.8 0-.4.3-.8.8-.8.4 0 .8.3.8.8 0 .4-.4.8-.8.8"
        fill="#ffd43b"
      />
    </svg>
  ),
  PHP: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="10.5" ry="6.2" fill="#777bb4" />
      <path
        d="M6.4 14.5H5l1-5h2.2c1.2 0 1.8.6 1.6 1.7-.2 1.2-1 1.8-2.2 1.8H6.7zm.6-2.5h.7c.5 0 .8-.2.9-.7.1-.4-.1-.7-.6-.7h-.7zm3.4 2.5L11.7 8h1.4l-.3 1.5h1.1c1 0 1.5.5 1.3 1.5l-.7 3.5H13l.6-3.1c.1-.4 0-.7-.5-.7h-.7l-.7 3.8zm5.5 0h-1.4l1-5h2.2c1.2 0 1.8.6 1.6 1.7-.2 1.2-1 1.8-2.2 1.8h-.9zm.6-2.5h.7c.5 0 .8-.2.9-.7.1-.4-.1-.7-.6-.7h-.7z"
        fill="#ffffff"
      />
    </svg>
  ),
  SQL: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.7" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#38bdf8" fillOpacity="0.18" />
      <path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
      <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
    </svg>
  ),
  Java: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" aria-hidden="true">
      <path d="M9.5 17.5c-2.8.5-3.2 1.5 0 2 3.2.5 7.5.1 8-.7" stroke="#5382a1" strokeLinecap="round" />
      <path d="M8.5 14.5c-2.2.4-2 1.3.5 1.6 2.8.3 6.2 0 6.8-.6" stroke="#5382a1" strokeLinecap="round" />
      <path d="M12.2 3.2c1.3 1.6-.6 2.9-.6 4.4 0 1.1.8 1.9 1.6 2.7" stroke="#f89820" strokeLinecap="round" />
      <path d="M15.2 4.8c.9 1.1-.4 2.1-.4 3.2 0 .8.6 1.4 1.1 2" stroke="#f89820" strokeLinecap="round" />
      <path d="M7.5 12h7.5v2.2a3.75 3.75 0 0 1-7.5 0z" stroke="#5382a1" />
      <path d="M15 12.5h1.5a1.5 1.5 0 0 1 0 3H15" stroke="#5382a1" />
    </svg>
  ),
  React: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#61dafb" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#61dafb" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  ),
  "Next.js": (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8.5 16.5V7.8l8.6 10.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M15.5 7.8v5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  HTML5: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8z" fill="#e34f26" />
      <path d="M12 4.5v15l5.2-1.4L18.4 4.5z" fill="#ef652a" />
      <path d="M7.5 7.5h9l-.3 2.2H9.9l.2 2.1h5.8l-.6 5.1L12 17.8l-3.3-.9-.2-2.4h2.1l.1 1 1.3.4 1.4-.4.2-1.8H8.1z" fill="#ffffff" />
    </svg>
  ),
  CSS3: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8z" fill="#1572b6" />
      <path d="M12 4.5v15l5.2-1.4L18.4 4.5z" fill="#33a9dc" />
      <path d="M7.5 7.5h9l-.3 2.2h-6.4l.2 2h5.9l-.6 5.2L12 17.8l-3.3-.9-.2-2.4h2.1l.1 1 1.3.4 1.4-.4.2-1.9H8.1z" fill="#ffffff" />
    </svg>
  ),
  "Tailwind CSS": (
    <svg viewBox="0 0 24 24" fill="#38bdf8" aria-hidden="true">
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6M7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12" />
    </svg>
  ),
  Bootstrap: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="3" width="19" height="18" rx="4" fill="#7952b3" />
      <path
        d="M8.5 7.5h4.1c1.7 0 2.8.8 2.8 2.1 0 1-.6 1.7-1.5 2 1.2.3 1.9 1.1 1.9 2.3 0 1.5-1.2 2.5-3.1 2.5H8.5zm2 3.6h1.8c.8 0 1.3-.4 1.3-1s-.5-1-1.3-1h-1.8zm0 3.7h2c.9 0 1.4-.4 1.4-1.1s-.5-1.1-1.4-1.1h-2z"
        fill="#ffffff"
      />
    </svg>
  ),
  "Node.js": (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7z" fill="#5fa04e" fillOpacity="0.2" stroke="#5fa04e" strokeWidth="1.7" />
      <path d="M9.5 15.2V8.8l5 6.4V8.8" fill="none" stroke="#5fa04e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "Express.js": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 12h7c0-2.2-1.5-3.8-3.5-3.8S3.5 9.8 3.5 12c0 2.3 1.6 3.8 3.7 3.8 1.3 0 2.4-.5 3-1.4" />
      <path d="m13.5 8.5 6 7.3M19.5 8.5l-6 7.3" />
    </svg>
  ),
  Laravel: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#ff2d20" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6.5 8 4.2l4 2.3v4.6l4-2.3 4 2.3v4.6l-8 4.6-8-4.6z" />
      <path d="M4 6.5 8 8.8l4-2.3M8 8.8v4.6l4 2.3v4.6M16 8.8l4 2.3-4 2.3-4-2.3" />
    </svg>
  ),
  "REST APIs": (
    <svg viewBox="0 0 24 24" fill="none" stroke="var(--sky)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 7 4 12l4 5M16 7l4 5-4 5M13.5 5.5l-3 13" />
    </svg>
  ),
  MySQL: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#00758f" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 16.5c2-5.5 6.2-9 10.8-9 2.1 0 3.7 1.1 4.2 2.7-1.7.2-3.2 1.2-3.9 2.7 1.2.4 2 1.4 2.4 2.8" />
      <path d="M8.5 16.5c.8-2.4 2.6-4.2 4.8-4.8" stroke="#f29111" />
      <circle cx="15.8" cy="10.2" r="0.8" fill="#00758f" stroke="none" />
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5s5 4.9 5 10.6c0 4.3-3.1 7.1-5 8.4-1.9-1.3-5-4.1-5-8.4C7 7.4 12 2.5 12 2.5" fill="#47a248" />
      <path d="M12 4.5v17" stroke="#b8e986" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  PostgreSQL: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#4169e1" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6.5 11.5c0-3.6 2.5-6.5 5.5-6.5s5.5 2.9 5.5 6.5c0 2.5-1.1 4.5-2.5 5.5v3.2c0 .8-.7 1.3-1.5 1.3s-1.5-.5-1.5-1.3V17" />
      <path d="M6.5 11.5c-1.5 0-2.5-1.1-2.5-2.6 0-1.6 1.2-2.9 2.8-2.9M17.5 11.5c1.5 0 2.5-1.1 2.5-2.6 0-1.6-1.2-2.9-2.8-2.9" />
      <circle cx="10.2" cy="10.5" r="0.8" fill="#4169e1" stroke="none" />
      <circle cx="13.8" cy="10.5" r="0.8" fill="#4169e1" stroke="none" />
    </svg>
  ),
  TensorFlow: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5 3.5 7.4v3.4l5.2-3v12.8l3.3 1.9V12.8l3 1.7v-3.3l-3-1.7V6.3l5.5 3.2V6.1z" fill="#ff6f00" />
      <path d="M12 2.5 20.5 7.4v3.4l-5.2-3v2.5l3 1.7v3.3l-3-1.7v6.9L12 22.5z" fill="#ffa800" fillOpacity="0.85" />
    </svg>
  ),
  "Scikit-learn": (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="9.5" cy="13" r="6" fill="#3499cd" fillOpacity="0.85" />
      <circle cx="15" cy="10.5" r="5" fill="#f7931e" fillOpacity="0.85" />
    </svg>
  ),
  Pandas: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="6" y="4" width="2.4" height="6.5" rx="0.8" fill="#150458" />
      <rect x="6" y="13.5" width="2.4" height="6.5" rx="0.8" fill="#150458" />
      <rect x="10.8" y="2.5" width="2.4" height="19" rx="0.8" fill="#e70488" />
      <rect x="15.6" y="4" width="2.4" height="6.5" rx="0.8" fill="#ffca00" />
      <rect x="15.6" y="13.5" width="2.4" height="6.5" rx="0.8" fill="#150458" />
    </svg>
  ),
  NumPy: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5 20 7v10l-8 4.5L4 17V7z" fill="#4dabcf" fillOpacity="0.2" stroke="#4dabcf" strokeWidth="1.6" />
      <path d="M12 2.5v19M4 7l8 4.5L20 7" stroke="#4dabcf" strokeWidth="1.4" fill="none" />
      <path d="M7.8 14.5v-5l4.2 5v-5" stroke="#4dabcf" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  "Time-series forecasting": (
    <svg viewBox="0 0 24 24" fill="none" stroke="var(--sky)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 18.5h17" stroke="var(--muted)" />
      <path d="m4.5 15 4-4 3.5 2.5 4.5-6" />
      <path d="m16.5 7.5 3.5-2" stroke="var(--signal)" strokeDasharray="2 2" />
      <circle cx="16.5" cy="7.5" r="1.5" fill="var(--signal)" stroke="none" />
    </svg>
  ),
  Git: (
    <svg viewBox="0 0 24 24" fill="#f05032" aria-hidden="true">
      <path d="M21.62 11.11 12.89 2.38a1.3 1.3 0 0 0-1.84 0l-1.8 1.8 2.28 2.28a1.54 1.54 0 0 1 1.95 1.96l2.2 2.2a1.54 1.54 0 1 1-.92.9l-2.05-2.05v5.39a1.55 1.55 0 1 1-1.27-.04V9.38a1.55 1.55 0 0 1-.84-2.03L8.35 5.1 2.38 11.07a1.3 1.3 0 0 0 0 1.84l8.73 8.73a1.3 1.3 0 0 0 1.84 0l8.67-8.69a1.3 1.3 0 0 0 0-1.84" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2" />
    </svg>
  ),
  WordPress: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#21759b" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="m6.5 8.5 3.3 9 2.2-6 2.2 6 3.3-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Figma: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 1 1 0-6.5Z" fill="#f24e1e" />
      <path d="M12 2h3.5a3.25 3.25 0 1 1 0 6.5H12V2Z" fill="#ff7262" />
      <path d="M12 11.75a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0Z" fill="#1abcfe" />
      <path d="M5.25 18.25A3.25 3.25 0 0 1 8.5 15H12v3.25a3.25 3.25 0 1 1-6.75 0Z" fill="#0acf83" />
      <path d="M5.25 11.75A3.25 3.25 0 0 1 8.5 8.5H12V15H8.5a3.25 3.25 0 0 1-3.25-3.25Z" fill="#a259ff" />
    </svg>
  ),
  "Docker (basic)": (
    <svg viewBox="0 0 24 24" fill="#2496ed" aria-hidden="true">
      <path d="M5.5 9.5h2.4v2.3H5.5zm2.9 0h2.4v2.3H8.4zm2.9 0h2.4v2.3h-2.4zm-2.9-2.8h2.4V9H8.4zm2.9 0h2.4V9h-2.4zm0-2.8h2.4v2.3h-2.4zm2.9 5.6h2.4v2.3h-2.4z" />
      <path d="M21.8 12.7c-.6-.4-1.8-.5-2.8-.3-.2-1-.9-1.9-1.7-2.4l-.4-.3-.3.4c-.4.6-.5 1.6-.2 2.4.2.4.4.8.8 1H3.2c-.3 1.8.2 4.1 1.6 5.6 1.5 1.6 3.7 2.4 6.6 2.4 5.5 0 9.6-2.6 11.4-7.4.8 0 1.8-.2 2.3-1l.2-.3z" />
    </svg>
  ),
  "Adobe Suite": (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#fa0f00" />
      <path d="M13.6 6.5h4.2v11zm-3.2 0H6.2v11zm1.6 4.1 2.7 6.9h-1.8l-.8-2.2h-2z" fill="#ffffff" />
    </svg>
  ),
  "Technical leadership": (
    <svg viewBox="0 0 24 24" fill="none" stroke="var(--sky)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="7" r="2.5" />
      <path d="M6.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M12 2v1.5M4.5 7H6M18 7h1.5" stroke="var(--signal)" />
    </svg>
  ),
  "Code review": (
    <svg viewBox="0 0 24 24" fill="none" stroke="var(--sky)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6.5" cy="6.5" r="2" />
      <circle cx="6.5" cy="17.5" r="2" />
      <circle cx="17.5" cy="17.5" r="2" />
      <path d="M6.5 8.5v7M17.5 15.5V9.5a3 3 0 0 0-3-3h-3" />
      <path d="m13 4.5-2 2 2 2" stroke="var(--signal)" />
    </svg>
  ),
  "Agile and Scrum": (
    <svg viewBox="0 0 24 24" fill="none" stroke="var(--sky)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18.5 10a6.5 6.5 0 1 0-1.6 6.8" />
      <path d="M18.5 5.5V10H14" />
      <path d="M5 17.5h14" stroke="var(--signal)" />
    </svg>
  ),
  "Web performance": (
    <svg viewBox="0 0 24 24" fill="none" stroke="var(--sky)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 16.5a8 8 0 1 1 14 0" />
      <path d="m12 13 3.5-4" stroke="var(--signal)" />
      <circle cx="12" cy="13" r="1.4" fill="var(--signal)" stroke="none" />
    </svg>
  ),
};

export function SkillLogo({ name }: SkillLogoProps) {
  const logo = LOGOS[name];
  if (logo) {
    return <span className="skill-logo-mark">{logo}</span>;
  }

  return (
    <span className="skill-logo-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--sky)" strokeWidth="1.7">
        <circle cx="12" cy="12" r="8" />
      </svg>
    </span>
  );
}
