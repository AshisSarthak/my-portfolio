import styled from 'styled-components'

export const CareerPanel = styled.div`
  --career-glow: color-mix(in srgb, var(--accent) 12%, transparent);
  min-width: 0;
  overflow: hidden;
  padding: clamp(18px, 3vw, 30px);
  border: 1px solid var(--rule);
  border-radius: 16px;
  background:
    radial-gradient(ellipse at 82% 0%, var(--career-glow), transparent 44%),
    var(--surface);

  .index-layout {
    display: grid;
    grid-template-columns: minmax(0, 1.32fr) minmax(0, 1fr);
    gap: clamp(18px, 3vw, 36px);
    align-items: stretch;
  }

  .index-list-wrap {
    position: relative;
    min-width: 0;
  }

  .active-indicator {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 66px;
    transform: translateY(4px);
    border: 1px solid color-mix(in srgb, var(--accent) 32%, transparent);
    border-radius: 10px;
    background: color-mix(in srgb, var(--accent) 11%, transparent);
    box-shadow: inset 3px 0 0 var(--accent);
    pointer-events: none;
    transition:
      transform 360ms cubic-bezier(0.22, 1, 0.36, 1),
      height 300ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .career-entries {
    position: relative;
    z-index: 1;
    min-width: 0;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .index-list .career-entry {
    margin: 4px 0;
  }

  .index-list button {
    display: grid;
    width: 100%;
    min-height: 66px;
    grid-template-columns: minmax(108px, 0.85fr) minmax(0, 1fr) 74px;
    gap: 12px;
    align-items: center;
    padding: 10px 14px;
    border: 0;
    border-radius: 10px;
    background: transparent;
    color: var(--ink);
    cursor: pointer;
    text-align: left;
    transition:
      background 200ms ease,
      color 200ms ease,
      transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .index-list button:hover {
    background: color-mix(in srgb, var(--accent) 5%, transparent);
  }

  .index-list button[aria-pressed='true'] {
    background: transparent;
    transform: translateX(3px);
  }

  .index-list button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: -2px;
  }

  .index-list time {
    color: var(--muted);
    font-size: 0.75rem;
    font-variant-numeric: tabular-nums;
    line-height: 1.4;
  }

  .index-company-copy {
    display: grid;
    min-width: 0;
    gap: 2px;
  }

  .index-list .company-name {
    color: var(--ink);
    font-size: 0.9rem;
    font-weight: 680;
    line-height: 1.3;
  }

  .index-list button[aria-pressed='true'] .company-name {
    color: var(--accent);
  }

  .index-list .company-role {
    color: var(--muted);
    font-size: 0.78rem;
    line-height: 1.35;
  }

  .company-mark {
    display: inline-flex;
    width: 74px;
    height: 32px;
    align-items: center;
    justify-content: center;
    padding: 5px 8px;
    border: 1px solid var(--subtle-rule);
    border-radius: 8px;
    background: #ffffff;
  }

  .company-mark img {
    display: block;
    max-width: 100%;
    max-height: 100%;
    width: auto;
    height: 100%;
    object-fit: contain;
  }

  .detail-stack {
    position: relative;
    display: grid;
    height: 100%;
    min-width: 0;
    overflow: hidden;
    border-left: 2px solid var(--accent);
    background: linear-gradient(110deg, var(--career-glow), transparent);
  }

  .index-detail {
    grid-area: 1 / 1;
    display: flex;
    min-width: 0;
    height: 100%;
    flex-direction: column;
    justify-content: flex-start;
    gap: 14px;
    padding: 18px 0 18px 22px;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 100ms ease, visibility 0s linear 100ms;
  }

  .index-detail[data-active='true'] {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transition: opacity 160ms ease, visibility 0s linear 0s;
  }

  .index-detail .detail-step {
    opacity: 0;
    transform: translateX(14px);
    transition: opacity 120ms ease, transform 120ms ease;
  }

  .index-detail[data-active='true'] .detail-step {
    opacity: 1;
    transform: translateX(0);
    transition:
      opacity 320ms cubic-bezier(0.22, 1, 0.36, 1),
      transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .index-detail[data-active='true'] .step-1 { transition-delay: 20ms; }
  .index-detail[data-active='true'] .step-2 { transition-delay: 60ms; }
  .index-detail[data-active='true'] .step-3 { transition-delay: 100ms; }
  .index-detail[data-active='true'] .step-4 { transition-delay: 140ms; }
  .index-detail[data-active='true'] .step-5 { transition-delay: 180ms; }

  .detail-logo {
    display: inline-flex;
    width: fit-content;
    max-width: 180px;
    height: 44px;
    align-items: center;
    justify-content: center;
    padding: 8px 14px;
    border: 1px solid var(--rule);
    border-radius: 10px;
    background: #ffffff;
  }

  .detail-logo img {
    display: block;
    max-width: 152px;
    height: 26px;
    width: auto;
    object-fit: contain;
  }

  .index-heading {
    min-width: 0;
  }

  .index-detail h3 {
    margin: 0;
    color: var(--ink);
    font-family: var(--display);
    font-size: clamp(1.35rem, 2vw, 1.75rem);
    font-weight: 500;
    letter-spacing: -0.03em;
  }

  .index-detail p {
    margin: 4px 0;
    color: var(--ink);
    font-size: 0.9rem;
  }

  .index-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 10px;
    color: var(--muted);
    font-size: 0.78rem;
  }

  .index-meta > span::before {
    margin-right: 8px;
    color: var(--accent);
    content: '·';
  }

  .index-detail .index-meta time {
    color: var(--muted);
    font-size: 0.78rem;
    font-variant-numeric: tabular-nums;
  }

  .index-overview h4 {
    margin: 0 0 6px;
    color: var(--accent);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .index-overview p {
    margin: 0;
    color: var(--muted);
    font-size: 0.88rem;
    line-height: 1.68;
  }

  .index-highlights {
    display: grid;
    gap: 9px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .index-highlights li {
    position: relative;
    padding-left: 14px;
    color: var(--muted);
    font-size: 0.84rem;
    line-height: 1.6;
  }

  .index-highlights li::before {
    position: absolute;
    top: 0.56em;
    left: 0;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--accent);
    content: '';
  }

  .index-focus {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin: auto 0 0;
    padding: 6px 0 0;
    list-style: none;
  }

  .index-focus li {
    padding: 5px 10px;
    border: 1px solid var(--rule);
    border-radius: 999px;
    color: var(--muted);
    font-size: 0.75rem;
    line-height: 1.3;
  }

  @media (max-width: 820px) {
    .index-layout {
      grid-template-columns: 1fr;
      gap: 16px;
    }

    .detail-stack {
      border-top: 2px solid var(--accent);
      border-left: 0;
    }

    .index-detail {
      padding: 16px 0 0;
    }
  }

  @media (max-width: 520px) {
    padding: 14px;

    .index-list button {
      grid-template-columns: minmax(0, 1fr) 68px;
      gap: 4px 10px;
      padding: 10px;
    }

    .index-list time {
      grid-column: 1 / -1;
      font-size: 0.75rem;
    }

    .company-mark {
      width: 68px;
      height: 30px;
      padding: 4px 6px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .active-indicator,
    .index-list button,
    .index-detail,
    .index-detail .detail-step {
      transition: none;
      transform: none;
    }
  }
`

export const Recognition = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin-top: 18px;
  color: var(--muted);
  font-size: 0.78rem;
`
