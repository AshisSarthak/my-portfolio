import styled, { keyframes } from 'styled-components'

const dockIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`

const dockOut = keyframes`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(28px) scale(0.97);
  }
`

const pulse = keyframes`
  0%, 100% { transform: scale(0.92); opacity: 0.45; }
  50% { transform: scale(1.08); opacity: 1; }
`

const barIdle = keyframes`
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.78; }
`

const feedbackIn = keyframes`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`

export const VoiceDockLayer = styled.div`
  position: fixed;
  z-index: 10000;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  justify-content: center;
  padding: 0 clamp(12px, 3vw, 24px) max(14px, env(safe-area-inset-bottom));
  pointer-events: none;

  &[data-state='open'] > section {
    animation: ${dockIn} 340ms cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  &[data-state='closing'] > section {
    animation: ${dockOut} 300ms cubic-bezier(0.4, 0, 0.2, 1) both;
  }

  &[data-interactive='true'] > section {
    pointer-events: auto;
  }

  @media (prefers-reduced-motion: reduce) {
    &[data-state='open'] > section,
    &[data-state='closing'] > section {
      animation-duration: 140ms !important;
    }
  }
`

export const VoiceDock = styled.section`
  display: flex;
  width: min(620px, 100%);
  max-height: min(72vh, 520px);
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  overflow: hidden;
  border: 1px solid var(--rule);
  border-radius: 20px;
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow:
    0 24px 64px rgba(0, 0, 0, 0.42),
    0 0 38px var(--atlas-halo);
  color: var(--ink);
  pointer-events: none;
  transition: border-color 240ms ease, box-shadow 240ms ease;

  &[data-state='listening'] {
    border-color: color-mix(in srgb, var(--accent) 65%, var(--rule));
  }

  &[data-state='speaking'] {
    border-color: color-mix(in srgb, var(--accent-hover) 65%, var(--rule));
  }

  .dock-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .dock-chip {
    display: inline-flex;
    min-height: 32px;
    align-items: center;
    gap: 6px;
    padding: 0 12px;
    border: 1px solid var(--rule);
    border-radius: 999px;
    background: var(--page);
    color: var(--accent);
    cursor: pointer;
    font-size: 0.75rem;
    font-weight: 650;
    transition: border-color 180ms ease, background-color 180ms ease;
  }

  .dock-chip:hover {
    border-color: var(--accent);
    background: color-mix(in srgb, var(--accent) 10%, var(--page));
  }

  @media (max-width: 480px) {
    gap: 9px;
    padding: 12px 13px;
    border-radius: 18px;
  }
`

export const VoiceDockHeader = styled.div`
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`

export const VoiceStatus = styled.p`
  display: inline-flex;
  min-width: 0;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--ink);
  font-size: 0.78rem;
  font-weight: 650;

  .status-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .status-indicator {
    width: 8px;
    height: 8px;
    flex: 0 0 auto;
    border-radius: 50%;
    background: var(--muted);
    transition: background-color 200ms ease;
  }

  &[data-state='connecting'] .status-indicator {
    background: var(--accent);
    animation: ${pulse} 1s ease-in-out infinite;
  }

  &[data-state='listening'] .status-indicator {
    background: var(--accent);
  }

  &[data-state='thinking'] .status-indicator {
    background: var(--status-warn);
    animation: ${pulse} 0.9s ease-in-out infinite;
  }

  &[data-state='speaking'] .status-indicator {
    background: var(--accent-hover);
  }
`

export const VoiceDockActions = styled.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 6px;
`

export const VoiceTranscriptToggle = styled.button`
  display: inline-flex;
  min-height: 32px;
  align-items: center;
  padding: 0 10px;
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
  transition: border-color 160ms ease, color 160ms ease;

  &:hover,
  &[aria-expanded='true'] {
    border-color: var(--accent);
    color: var(--ink);
  }
`

export const VoiceExitButton = styled.button`
  display: inline-flex;
  min-height: 32px;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: var(--page);
  color: var(--ink);
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 600;
  transition: border-color 160ms ease, color 160ms ease;

  > span:last-child {
    color: var(--muted);
    font-size: 1.05rem;
    line-height: 1;
  }

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
  }

  @media (max-width: 420px) {
    min-width: 32px;
    justify-content: center;
    padding: 0 8px;

    .close-label {
      display: none;
    }
  }
`

export const VoiceDockCaption = styled.p`
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  color: var(--muted);
  font-size: 0.82rem;
  line-height: 1.5;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`

export const VoiceTranscript = styled.div`
  display: flex;
  max-height: 210px;
  min-height: 90px;
  flex-direction: column;
  gap: 10px;
  overflow: auto;
  padding: 10px 12px;
  border: 1px solid var(--subtle-rule);
  border-radius: 12px;
  background: color-mix(in srgb, var(--page) 78%, transparent);

  .transcript-empty {
    color: var(--muted);
    font-size: 0.78rem;
  }

  .transcript-empty p {
    margin: 0 0 6px;
    color: var(--accent);
    font-weight: 650;
  }

  .transcript-empty ul {
    display: grid;
    gap: 4px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
`

export const VoiceTranscriptBlock = styled.div`
  &[data-speaker='you'] {
    align-self: flex-end;
    max-width: 88%;
    padding: 8px 11px;
    border: 1px solid var(--rule);
    border-radius: 12px 12px 3px 12px;
    background: var(--surface);
  }

  &[data-speaker='guide'] {
    align-self: flex-start;
    max-width: 92%;
  }

  > span {
    color: var(--accent);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  p {
    margin: 2px 0 0;
    color: var(--ink);
    font-size: 0.82rem;
    line-height: 1.5;
  }
`

export const VoiceError = styled.p`
  margin: 0;
  padding: 8px 12px;
  border: 1px solid var(--error-border);
  border-radius: 10px;
  background: var(--error-bg);
  color: var(--error-text);
  font-size: 0.76rem;
  line-height: 1.45;
  animation: ${feedbackIn} 200ms ease both;

  a {
    color: inherit;
    font-weight: 650;
    text-underline-offset: 3px;
  }
`

export const VoiceDockBody = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

/* Rigid container — NEVER scales on audioLevel (fixes jumping border!) */
export const VoiceBeam = styled.div`
  display: flex;
  min-width: 0;
  height: 44px;
  flex: 1;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 0 12px;
  border: 1px solid var(--subtle-rule);
  border-radius: 999px;
  background: color-mix(in srgb, var(--page) 82%, transparent);
  transition: border-color 220ms ease;

  &[data-state='listening'] {
    border-color: color-mix(in srgb, var(--accent) 55%, var(--subtle-rule));
  }

  &[data-state='speaking'] {
    border-color: color-mix(in srgb, var(--accent-hover) 55%, var(--subtle-rule));
  }
`

export const VoiceBeamBars = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  gap: clamp(2px, 0.8vw, 5px);
  pointer-events: none;
`

export const VoiceBeamBar = styled.span`
  width: 3px;
  height: 28px;
  border-radius: 99px;
  background: var(--accent);
  transform-origin: center;
  will-change: transform;
  transition: transform 80ms ease-out, background-color 220ms ease, opacity 200ms ease;

  &[data-live='false'] {
    animation: ${barIdle} 1.6s ease-in-out infinite;
  }

  [data-state='thinking'] & {
    background: var(--status-warn);
  }

  [data-state='speaking'] & {
    background: var(--accent-hover);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none !important;
    transition: none;
  }
`

export const VoiceDockPrimary = styled.button<{ $ending?: boolean }>`
  display: inline-flex;
  min-height: 44px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 18px;
  border: 1px solid ${({ $ending }) => ($ending ? 'var(--rule)' : 'var(--accent)')};
  border-radius: 999px;
  background: ${({ $ending }) => ($ending ? 'var(--page)' : 'var(--accent)')};
  color: ${({ $ending }) => ($ending ? 'var(--ink)' : 'var(--on-accent)')};
  cursor: pointer;
  font-size: 0.82rem;
  font-weight: 700;
  white-space: nowrap;
  transition: transform 160ms ease, background-color 160ms ease, border-color 160ms ease;

  &:hover {
    transform: translateY(-1px);
    border-color: var(--accent);
  }

  svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 1.9;
  }
`
