import styled, { keyframes } from 'styled-components'

const dotVertical = keyframes`
  0% { transform: translate3d(0, 0, 0); opacity: 0; }
  15%, 85% { opacity: 1; }
  100% { transform: translate3d(0, 20px, 0); opacity: 0; }
`

const dotHorizontal = keyframes`
  0% { transform: translate3d(0, 0, 0); opacity: 0; }
  15%, 85% { opacity: 1; }
  100% { transform: translate3d(25px, 0, 0); opacity: 0; }
`

const dotBusLeft = keyframes`
  0% { transform: translate3d(0, 0, 0); opacity: 0; }
  10% { opacity: 1; }
  38.4% { transform: translate3d(0, 28px, 0); }
  78.1% { transform: translate3d(29px, 28px, 0); opacity: 1; }
  100% { transform: translate3d(29px, 44px, 0); opacity: 0; }
`

const dotBusRight = keyframes`
  0% { transform: translate3d(0, 0, 0); opacity: 0; }
  10% { opacity: 1; }
  38.4% { transform: translate3d(0, 28px, 0); }
  78.1% { transform: translate3d(-29px, 28px, 0); opacity: 1; }
  100% { transform: translate3d(-29px, 44px, 0); opacity: 0; }
`

export const CaseStudyList = styled.div`
  display: grid;
  gap: 20px;
`

export const CaseStudy = styled.article`
  position: relative;
  display: grid;
  grid-template-columns: minmax(260px, 0.88fr) minmax(0, 1.12fr);
  min-height: 290px;
  scroll-margin-top: 6rem;
  overflow: hidden;
  border: 1px solid var(--rule);
  border-radius: 12px;
  background: var(--surface);
  transition:
    border-color 220ms ease,
    transform 260ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 260ms ease;

  &::before {
    position: absolute;
    inset: 0;
    z-index: 2;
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

  &:hover {
    border-color: var(--accent);
    transform: translateY(-2px);
    box-shadow: 0 18px 46px rgba(0, 0, 0, 0.14);
  }

  &:hover::before {
    opacity: 1;
  }

  &:nth-child(even) {
    grid-template-columns: minmax(0, 1.12fr) minmax(260px, 0.88fr);
  }

  &:nth-child(even) > div:first-child {
    order: 2;
    border-right: 0;
    border-left: 1px solid var(--rule);
  }

  @media (max-width: 780px) {
    grid-template-columns: 1fr;

    &:nth-child(even) {
      grid-template-columns: 1fr;
    }

    &:nth-child(even) > div:first-child {
      order: 0;
      border-left: 0;
    }
  }
`

export const WorkArtwork = styled.div`
  display: grid;
  place-items: center;
  min-height: 260px;
  padding: clamp(20px, 4vw, 38px);
  overflow: hidden;
  border-right: 1px solid var(--rule);
  background-color: var(--art-bg);
  background-image: radial-gradient(var(--art-dot) 0.7px, transparent 0.7px);
  background-size: 16px 16px;

  svg {
    width: 100%;
    max-width: 400px;
    height: auto;
  }

  .art-frame {
    fill: var(--art-panel);
    stroke: var(--art-line);
    stroke-width: 1.25;
  }

  .art-frame-accent {
    fill: color-mix(in srgb, var(--accent) 10%, var(--art-panel));
    stroke: var(--accent);
    stroke-width: 1.4;
  }

  .art-accent {
    fill: var(--accent);
  }

  .art-dot {
    fill: var(--accent);
    opacity: 0;
  }

  .art-dot-v {
    animation: ${dotVertical} 2.6s linear infinite;
  }

  .art-dot-h {
    animation: ${dotHorizontal} 2.4s linear infinite;
  }

  .art-dot-bus-left {
    animation: ${dotBusLeft} 3.2s linear infinite;
  }

  .art-dot-bus-right {
    animation: ${dotBusRight} 3.2s linear 1.1s infinite;
  }

  .art-delay-1 {
    animation-delay: 0.8s;
  }

  .art-delay-2 {
    animation-delay: 1.6s;
  }

  .art-delay-h {
    animation-delay: 1.2s;
  }

  [data-reveal-visible='false'] & .art-dot {
    animation-play-state: paused;
  }

  .art-soft {
    fill: var(--art-soft);
  }

  .art-skeleton {
    fill: color-mix(in srgb, var(--art-muted) 32%, transparent);
  }

  .art-wire {
    fill: none;
    stroke: var(--art-line);
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .art-wire-accent {
    fill: none;
    stroke: var(--accent);
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .art-boundary {
    fill: color-mix(in srgb, var(--page) 35%, transparent);
    stroke: var(--art-line);
    stroke-width: 1;
    stroke-dasharray: 4 4;
  }

  .art-heading {
    fill: var(--accent);
    font-size: 9.5px;
    font-weight: 700;
    letter-spacing: 1.2px;
  }

  .art-caption {
    fill: var(--art-muted);
    font-size: 9.5px;
    font-weight: 500;
    letter-spacing: 0.2px;
  }

  .art-label {
    fill: var(--ink);
    font-size: 11px;
    font-weight: 650;
  }

  .art-label-accent {
    fill: var(--accent);
    font-size: 11px;
    font-weight: 700;
  }

  @media (prefers-reduced-motion: reduce) {
    .art-dot {
      display: none;
    }
  }

  @media (max-width: 780px) {
    min-height: 200px;
    border-right: 0;
    border-bottom: 1px solid var(--rule);
  }
`

export const CaseStudyCopy = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: clamp(24px, 3.5vw, 36px);

  .case-org {
    color: var(--accent);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h3 {
    max-width: 540px;
    margin: 10px 0 14px;
    font-family: var(--display);
    font-size: clamp(1.65rem, 3vw, 2.45rem);
    font-weight: 500;
    line-height: 1.07;
    letter-spacing: -0.04em;
  }

  .case-story {
    display: grid;
    gap: 12px;
    max-width: 560px;
  }

  .case-story p {
    margin: 0;
    color: var(--muted);
    font-size: 0.88rem;
    line-height: 1.62;
  }

  .case-story strong {
    display: block;
    margin-bottom: 2px;
    color: var(--accent);
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .case-story p:last-child {
    color: var(--ink);
  }

  .case-footer {
    display: flex;
    width: 100%;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 14px;
    margin-top: auto;
    padding-top: 22px;
    border-top: 1px solid var(--subtle-rule);
  }

  small {
    color: var(--muted);
    font-size: 0.78rem;
    line-height: 1.6;
  }

  small strong {
    color: var(--ink);
  }
`

export const CaseStudyIndex = styled.span`
  margin-bottom: 8px;
  color: var(--muted);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`

export const AdrButton = styled.button`
  display: inline-flex;
  min-height: 36px;
  align-items: center;
  gap: 6px;
  padding: 0 13px;
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: transparent;
  color: var(--accent);
  cursor: pointer;
  font-size: 0.78rem;
  font-weight: 650;
  white-space: nowrap;
  transition: border-color 160ms ease, background 160ms ease;

  &:hover {
    border-color: var(--accent);
    background: color-mix(in srgb, var(--accent) 10%, transparent);
  }
`

export const AdrOverlay = styled.div`
  position: fixed;
  z-index: 12000;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(4, 7, 10, 0.64);
  backdrop-filter: blur(6px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 240ms cubic-bezier(0.22, 1, 0.36, 1);

  &[data-interactive='true'] {
    pointer-events: auto;
  }

  &[data-open='true'] {
    opacity: 1;
  }
`

export const AdrDialog = styled.div`
  display: flex;
  width: min(680px, 100%);
  max-height: 86vh;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--rule);
  border-radius: 16px;
  background: var(--surface);
  color: var(--ink);
  box-shadow: 0 28px 90px rgba(0, 0, 0, 0.48);
  transform: translateY(14px) scale(0.97);
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);

  [data-open='true'] & {
    transform: translateY(0) scale(1);
  }

  .adr-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    padding: 20px 24px;
    border-bottom: 1px solid var(--rule);
  }

  .adr-kicker {
    margin: 0 0 6px;
    color: var(--accent);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h3 {
    margin: 0;
    font-family: var(--display);
    font-size: clamp(1.35rem, 2.5vw, 1.8rem);
    font-weight: 500;
    line-height: 1.15;
    letter-spacing: -0.03em;
  }

  .adr-body {
    display: grid;
    gap: 16px;
    overflow: auto;
    padding: 20px 24px 24px;
  }
`

export const AdrClose = styled.button`
  flex: 0 0 auto;
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  font-size: 0.78rem;
  font-weight: 600;

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
`

export const AdrTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  span {
    padding: 4px 10px;
    border: 1px solid var(--subtle-rule);
    border-radius: 999px;
    background: var(--page);
    color: var(--muted);
    font-size: 0.75rem;
    font-weight: 600;
  }
`

export const AdrSection = styled.section`
  h4 {
    margin: 0 0 5px;
    color: var(--accent);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.07em;
    text-transform: uppercase;
  }

  p {
    margin: 0;
    color: var(--muted);
    font-size: 0.92rem;
    line-height: 1.65;
  }

  &.adr-outcome {
    padding: 14px 16px;
    border: 1px solid var(--rule);
    border-left: 3px solid var(--accent);
    border-radius: 8px;
    background: var(--page);

    p {
      color: var(--ink);
    }
  }
`

export const ContactBlock = styled.section`
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 22px;
  margin-top: 56px;
  padding: 32px 0;
  border-bottom: 1px solid var(--rule);
  scroll-margin-top: 5rem;

  h2 {
    max-width: 620px;
    margin: 0;
    font-family: var(--display);
    font-size: clamp(2rem, 4.4vw, 3.6rem);
    font-weight: 500;
    line-height: 1.04;
    letter-spacing: -0.045em;
  }

  @media (max-width: 720px) {
    align-items: flex-start;
    flex-direction: column;
  }
`
