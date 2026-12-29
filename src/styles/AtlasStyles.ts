import styled, { css, keyframes } from 'styled-components'

const heroLift = keyframes`
  from {
    transform: translateY(10px);
  }
  to {
    transform: translateY(0);
  }
`

const livePulse = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.45;
    transform: scale(0.84);
  }
`

export const AtlasHero = styled.section`
  padding: clamp(28px, 4vw, 48px) 0 8px;
  scroll-margin-top: 5rem;
`

export const AtlasIntro = styled.div`
  margin-bottom: clamp(20px, 2.8vw, 30px);

  .hero-copy {
    max-width: 780px;
  }

  .hero-description {
    max-width: 640px;
    margin: 0;
    color: var(--muted);
    font-size: clamp(0.95rem, 1.25vw, 1.05rem);
    line-height: 1.62;
    animation: ${heroLift} 480ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @media (max-width: 700px) {
    margin-bottom: 20px;
  }
`

export const HeroStatus = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  margin: 0 0 12px;
  color: var(--muted);
  font-size: 0.75rem;
  font-weight: 650;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  animation: ${heroLift} 420ms cubic-bezier(0.22, 1, 0.36, 1) both;

  .status-role {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--accent);
  }

  .live-dot {
    width: 7px;
    height: 7px;
    flex: 0 0 auto;
    border-radius: 50%;
    background: var(--status-ok);
    box-shadow: 0 0 10px color-mix(in srgb, var(--status-ok) 60%, transparent);
    animation: ${livePulse} 2.4s ease-in-out infinite;
  }

  .status-time {
    font-variant-numeric: tabular-nums;
    color: var(--muted);
  }

  span.sep {
    width: 3px;
    height: 3px;
    flex: 0 0 auto;
    border-radius: 50%;
    background: var(--rule);
  }

  @media (max-width: 520px) {
    gap: 4px 10px;

    span.sep:nth-of-type(2) {
      display: none;
    }
  }
`

export const HeroLead = styled.h1`
  max-width: 780px;
  margin: 0 0 12px;
  color: var(--ink);
  font-family: var(--display);
  font-size: clamp(2.35rem, 4.8vw, 3.9rem);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1.03;
  animation: ${heroLift} 460ms cubic-bezier(0.22, 1, 0.36, 1) both;
`

export const AtlasActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
  animation: ${heroLift} 500ms cubic-bezier(0.22, 1, 0.36, 1) both;

  a,
  button {
    display: inline-flex;
    min-height: 44px;
    align-items: center;
    justify-content: center;
    gap: 9px;
    padding: 0 18px;
    border: 1px solid var(--rule);
    border-radius: 7px;
    background: transparent;
    color: var(--ink);
    cursor: pointer;
    font-size: 0.84rem;
    font-weight: 650;
    text-decoration: none;
    transition:
      border-color 200ms ease,
      color 200ms ease,
      background-color 200ms ease,
      transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 220ms ease;
  }

  .arrow {
    display: inline-block;
    transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  a.primary {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--on-accent);
  }

  a:hover,
  button:hover {
    border-color: var(--accent);
    color: var(--accent);
    transform: translateY(-1px);
  }

  a:hover .arrow {
    transform: translate(2px, -1px);
  }

  a.primary:hover {
    background: var(--accent-hover);
    border-color: var(--accent-hover);
    color: var(--on-accent);
    box-shadow: 0 10px 28px color-mix(in srgb, var(--accent) 22%, transparent);
  }

  button[data-copied='true'] {
    border-color: var(--status-ok);
    color: var(--status-ok);
  }
`

export const PillarStrip = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: var(--pillar-tracks, 2.75fr 1fr 1fr 1fr);
  overflow: hidden;
  border: 1px solid var(--rule);
  border-radius: 14px;
  background: var(--surface);
  transition: grid-template-columns 520ms cubic-bezier(0.22, 1, 0.36, 1);
  animation: ${heroLift} 520ms cubic-bezier(0.22, 1, 0.36, 1) both;

  &::before {
    position: absolute;
    inset: 0;
    background: radial-gradient(
      340px circle at var(--spot-x, 50%) var(--spot-y, 50%),
      var(--atlas-halo),
      transparent 70%
    );
    opacity: 0;
    pointer-events: none;
    transition: opacity 280ms ease;
    content: '';
  }

  &:hover::before {
    opacity: 1;
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`

export const PillarColumn = styled.div<{ $active: boolean }>`
  position: relative;
  z-index: 1;
  display: flex;
  min-width: 0;
  flex-direction: column;
  justify-content: flex-start;
  gap: 8px;
  padding: 14px 18px 16px;
  border-right: 1px solid var(--rule);
  background: ${({ $active }) =>
    $active
      ? 'linear-gradient(155deg, color-mix(in srgb, var(--accent) 10%, transparent), transparent 68%)'
      : 'transparent'};
  cursor: pointer;
  transition: background 280ms ease;

  &:last-child {
    border-right: 0;
  }

  &:hover {
    background: ${({ $active }) =>
      $active
        ? 'linear-gradient(155deg, color-mix(in srgb, var(--accent) 12%, transparent), transparent 68%)'
        : 'color-mix(in srgb, var(--accent) 5%, transparent)'};
  }

  @media (min-width: 761px) {
    height: 150px;
    overflow: hidden;
    padding: 16px 20px 18px;
  }

  @media (max-width: 760px) {
    gap: ${({ $active }) => ($active ? '8px' : '0')};
    padding: 13px 16px 14px;
    border-right: 0;
    border-bottom: 1px solid var(--rule);

    &:last-child {
      border-bottom: 0;
    }
  }
`

export const PillarTrigger = styled.button<{ $active: boolean }>`
  display: inline-flex;
  width: fit-content;
  max-width: 100%;
  align-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${({ $active }) => ($active ? 'var(--accent)' : 'var(--ink)')};
  cursor: pointer;
  font-size: 0.84rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-align: left;
  white-space: nowrap;
  transition: color 240ms ease;

  &:hover {
    color: var(--accent);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
    border-radius: 4px;
  }
`

export const PillarBody = styled.div<{ $active: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  overflow: hidden;
  max-height: ${({ $active }) => ($active ? '140px' : '0')};
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transform: ${({ $active }) => ($active ? 'translateY(0)' : 'translateY(5px)')};
  pointer-events: ${({ $active }) => ($active ? 'auto' : 'none')};
  transition:
    opacity 240ms cubic-bezier(0.22, 1, 0.36, 1) ${({ $active }) => ($active ? '110ms' : '0ms')},
    transform 280ms cubic-bezier(0.22, 1, 0.36, 1) ${({ $active }) => ($active ? '110ms' : '0ms')},
    max-height 320ms cubic-bezier(0.22, 1, 0.36, 1);

  @media (min-width: 761px) {
    max-height: none;
  }
`

export const PillarDescription = styled.p`
  max-width: 460px;
  margin: 0;
  color: var(--muted);
  font-size: 0.85rem;
  line-height: 1.5;
`

export const PillarLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--accent);
  font-size: 0.8rem;
  font-weight: 650;
  text-decoration: none;
  text-underline-offset: 4px;
  white-space: nowrap;
  transition: color 180ms ease;

  span {
    display: inline-block;
    transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover {
    color: var(--ink);
    text-decoration: underline;
    text-decoration-color: var(--accent);
  }

  &:hover span {
    transform: translate(2px, -2px);
  }
`

const pillarFill = keyframes`
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
`

export const PillarProgress = styled.div<{
  $active: boolean
  $done: boolean
  $paused: boolean
  $durationMs: number
}>`
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 2px;
  background: var(--subtle-rule);
  overflow: hidden;

  span {
    display: block;
    width: 100%;
    height: 100%;
    background: var(--accent);
    transform-origin: left center;
    transform: ${({ $done }) => ($done ? 'scaleX(1)' : 'scaleX(0)')};
    opacity: ${({ $active, $done }) => ($active ? 1 : $done ? 0.38 : 0)};
    ${({ $active, $durationMs }) =>
      $active
        ? css`
            animation: ${pillarFill} ${$durationMs}ms linear forwards;
          `
        : css`
            animation: none;
          `}
    animation-play-state: ${({ $paused }) => ($paused ? 'paused' : 'running')};
    transition: opacity 240ms ease;
  }

  @media (prefers-reduced-motion: reduce) {
    span {
      animation: none;
      transform: ${({ $active, $done }) => ($active || $done ? 'scaleX(1)' : 'scaleX(0)')};
    }
  }
`
