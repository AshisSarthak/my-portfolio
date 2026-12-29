import { createGlobalStyle } from 'styled-components'

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  :root {
    --page: ${({ theme }) => theme.background};
    --surface: ${({ theme }) => theme.surface};
    --ink: ${({ theme }) => theme.text};
    --muted: ${({ theme }) => theme.muted};
    --accent: ${({ theme }) => theme.accent};
    --accent-hover: ${({ theme }) => theme.accentSecondary};
    --on-accent: ${({ theme }) => theme.buttonText};
    --rule: ${({ theme }) => theme.border};
    --subtle-rule: ${({ theme }) => theme.subtleBorder};
    --status-ok: ${({ theme }) => theme.statusSuccess};
    --status-warn: ${({ theme }) => theme.statusWarning};
    --error-bg: ${({ theme }) => theme.statusErrorBg};
    --error-border: ${({ theme }) => theme.statusErrorBorder};
    --error-text: ${({ theme }) => theme.statusErrorText};
    --atlas-surface: ${({ theme }) => theme.surface};
    --atlas-active: ${({ theme }) => theme.surfaceStrong};
    --atlas-dot: ${({ theme }) => `${theme.accent}30`};
    --atlas-line: ${({ theme }) => theme.border};
    --atlas-halo: ${({ theme }) => theme.glow};
    --art-bg: ${({ theme }) => theme.surface};
    --art-dot: ${({ theme }) => `${theme.accent}30`};
    --art-panel: ${({ theme }) => theme.surfaceStrong};
    --art-line: ${({ theme }) => theme.border};
    --art-soft: ${({ theme }) => `${theme.accent}40`};
    --art-muted: ${({ theme }) => theme.muted};
    --display: Georgia, "Times New Roman", serif;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 6rem;
    scrollbar-gutter: stable;
  }

  body {
    min-width: 320px;
    min-height: 100vh;
    margin: 0;
    background: var(--page);
    color: var(--ink);
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    line-height: 1.6;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    transition: background-color 340ms cubic-bezier(0.22, 1, 0.36, 1), color 340ms ease;
  }

  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation: none;
    mix-blend-mode: normal;
  }

  ::view-transition-new(root) {
    clip-path: circle(0% at var(--vt-x, 92%) var(--vt-y, 34px));
    animation: vt-theme-reveal 560ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  @keyframes vt-theme-reveal {
    to {
      clip-path: circle(150% at var(--vt-x, 92%) var(--vt-y, 34px));
    }
  }

  button, select, input, textarea, a {
    font: inherit;
  }

  a {
    color: inherit;
  }

  :focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  ::selection {
    color: var(--on-accent);
    background: var(--accent);
  }

  .section-index {
    padding-top: 5px;
    color: var(--accent);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  @media (max-width: 700px) {
    .section-index {
      padding-top: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }

    ::view-transition-new(root) {
      animation: none !important;
      clip-path: none !important;
    }
  }
`
