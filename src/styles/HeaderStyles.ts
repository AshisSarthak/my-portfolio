import styled from 'styled-components'

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid var(--rule);
  background: color-mix(in srgb, var(--page) 88%, transparent);
  backdrop-filter: blur(12px);
  transition: background-color 340ms cubic-bezier(0.22, 1, 0.36, 1), border-color 340ms ease;
`

export const ReadingProgress = styled.div`
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--accent), var(--accent-hover));
  transform-origin: left center;
  will-change: transform;
  pointer-events: none;
  opacity: 0.85;
`

export const HeaderInner = styled.div`
  display: flex;
  min-height: 68px;
  align-items: center;
  justify-content: space-between;
  gap: 20px;

  .header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  @media (max-width: 820px) {
    flex-wrap: wrap;
    padding: 12px 0;
    gap: 10px 16px;

    .header-actions {
      margin-left: auto;
    }
  }
`

export const Wordmark = styled.a`
  color: var(--ink);
  font-size: 0.98rem;
  font-weight: 750;
  letter-spacing: -0.04em;
  text-decoration: none;
  white-space: nowrap;

  span {
    color: var(--accent);
  }
`

export const Navigation = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;

  a {
    position: relative;
    color: var(--muted);
    font-size: 0.8rem;
    font-weight: 500;
    text-decoration: none;
    transition: color 180ms ease;
  }

  a::after {
    position: absolute;
    right: 0;
    bottom: -6px;
    left: 0;
    height: 1.5px;
    border-radius: 999px;
    background: var(--accent);
    transform: scaleX(0);
    transform-origin: left center;
    transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
    content: '';
  }

  a:hover,
  a[aria-current='page'] {
    color: var(--ink);
  }

  a:hover::after,
  a[aria-current='page']::after {
    transform: scaleX(1);
  }

  @media (max-width: 820px) {
    order: 3;
    width: 100%;
    justify-content: flex-start;
    gap: 16px;
  }

  @media (max-width: 420px) {
    gap: 12px;
  }
`

export const ResumeLink = styled.a`
  display: inline-flex;
  min-height: 36px;
  align-items: center;
  gap: 5px;
  padding: 0 12px;
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  font-size: 0.75rem;
  font-weight: 650;
  text-decoration: none;
  white-space: nowrap;
  transition: border-color 180ms ease, color 180ms ease;

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
  }

  @media (max-width: 520px) {
    display: none;
  }
`

export const ThemeToggle = styled.button`
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border: 1px solid var(--rule);
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  transition: border-color 180ms ease, color 180ms ease, transform 180ms ease;

  svg {
    width: 17px;
    height: 17px;
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 1.6;
  }

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
    transform: rotate(12deg);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const VoiceLaunchButton = styled.button`
  display: inline-flex;
  min-height: 36px;
  align-items: center;
  gap: 7px;
  padding: 0 12px;
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 700;
  white-space: nowrap;
  transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease;

  svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: var(--accent);
    stroke-linecap: round;
    stroke-width: 1.8;
  }

  &:hover {
    border-color: var(--accent);
    box-shadow: 0 0 24px var(--atlas-halo);
    transform: translateY(-1px);
  }

  @media (max-width: 480px) {
    min-width: 36px;
    justify-content: center;
    padding: 0 9px;

    span {
      display: none;
    }
  }
`

export const CommandLaunchButton = styled.button`
  display: inline-flex;
  min-height: 36px;
  align-items: center;
  padding: 0 11px;
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 650;
  white-space: nowrap;
  transition: border-color 180ms ease, color 180ms ease;

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
`
