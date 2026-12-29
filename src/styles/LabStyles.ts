import styled from 'styled-components'

export const LabPageContainer = styled.div`
  width: min(1440px, calc(100% - 64px));
  margin: 0 auto;

  @media (max-width: 700px) {
    width: calc(100% - 36px);
  }
`

export const LabSection = styled.section`
  --lab-accent: ${({ theme }) => theme.accent};
  --lab-surface: ${({ theme }) => theme.surface};
  --accent: var(--lab-accent);
  --surface: var(--lab-surface);
  --lab-radius: 8px;
  --lab-row-height: 38px;

  padding: 40px 0 56px;
  color: var(--ink);

  @media (max-width: 700px) {
    padding-top: 28px;
  }
`

export const LabHeading = styled.div`
  margin-bottom: 22px;

  .lab-kicker {
    display: block;
    margin-bottom: 7px;
    color: var(--lab-accent);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  h1 {
    margin: 0 0 8px;
    font-family: var(--display);
    font-size: clamp(2.1rem, 3.6vw, 3.2rem);
    font-weight: 500;
    letter-spacing: -0.045em;
    line-height: 1.02;
  }

  p {
    max-width: 700px;
    margin: 0;
    color: var(--muted);
    font-size: 0.95rem;
  }
`

export const LabLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
`

export const LabPanel = styled.article`
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--rule);
  border-radius: var(--lab-radius);
  background: var(--lab-surface);
`

export const LabPanelHeader = styled.div`
  display: flex;
  min-height: 50px;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 0 16px;
  border-bottom: 1px solid var(--rule);

  h2 {
    margin: 0;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  > span {
    color: var(--muted);
    font-size: 0.75rem;
    white-space: nowrap;
  }
`

export const TokenControls = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  padding: 14px 16px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 460px) {
    grid-template-columns: 1fr;
  }
`

export const TokenControl = styled.label`
  display: grid;
  min-height: 68px;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 6px 8px;
  padding: 10px 12px;
  border: 1px solid var(--subtle-rule);
  border-radius: 8px;
  background: color-mix(in srgb, var(--page) 60%, transparent);
  color: var(--ink);
  font-size: 0.78rem;

  > span:first-child {
    color: var(--muted);
  }

  > span:nth-child(2) {
    text-align: right;
  }

  input[type='color'] {
    width: 100%;
    height: 24px;
    grid-column: 1 / -1;
    padding: 2px;
    border: 1px solid var(--rule);
    border-radius: 4px;
    background: transparent;
    cursor: pointer;
  }

  input[type='range'] {
    width: 100%;
    grid-column: 1 / -1;
    accent-color: var(--lab-accent);
  }

  select {
    width: 100%;
    grid-column: 1 / -1;
    padding: 5px 8px;
    border: 1px solid var(--rule);
    border-radius: 6px;
    background: var(--page);
    color: var(--ink);
    font-size: 0.8rem;
  }
`

export const TokenValue = styled.span`
  color: var(--ink);
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
`

export const TokenReset = styled.button`
  flex: 0 0 auto;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--lab-accent);
  cursor: pointer;
  font-size: 0.78rem;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`

export const TokenReadout = styled.code`
  display: block;
  min-width: 0;
  max-width: 100%;
  overflow-wrap: anywhere;
  color: var(--muted);
  font-size: 0.75rem;
  line-height: 1.5;

  span {
    color: var(--ink);
  }
`

export const TokenActions = styled.div`
  display: flex;
  min-height: 40px;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 0 16px 14px;

  @media (max-width: 720px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }
`

export const LabMetrics = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--rule);

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

export const LabMetric = styled.div`
  min-width: 0;
  padding: 10px 12px;
  border: 1px solid var(--subtle-rule);
  border-radius: 8px;
  background: color-mix(in srgb, var(--page) 75%, transparent);

  span {
    display: block;
    color: var(--muted);
    font-size: 0.75rem;
  }

  strong {
    display: block;
    margin-top: 3px;
    font-size: clamp(1.05rem, 2vw, 1.3rem);
    font-variant-numeric: tabular-nums;
    font-weight: 650;
    letter-spacing: -0.03em;
  }

  em {
    color: var(--muted);
    font-size: 0.75rem;
    font-style: normal;
    font-weight: 450;
    letter-spacing: 0;
  }
`

export const GridScrollHint = styled.p`
  display: none;
  margin: 0;
  padding: 8px 16px;
  border-bottom: 1px solid var(--subtle-rule);
  color: var(--muted);
  font-size: 0.75rem;

  @media (max-width: 740px) {
    display: block;
  }
`

export const GridViewport = styled.div`
  height: clamp(460px, 66vh, 720px);
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-color: var(--lab-accent) transparent;
  scrollbar-width: thin;

  &:focus-visible {
    outline-offset: -3px;
  }
`

export const GridContent = styled.div`
  position: relative;
  min-width: 720px;
`

export const GridHeader = styled.div`
  position: sticky;
  z-index: 2;
  top: 0;
  display: grid;
  height: 36px;
  grid-template-columns: 0.65fr 1.6fr 1.2fr 0.9fr;
  align-items: center;
  padding: 0 16px;
  border-bottom: 1px solid var(--rule);
  background: var(--lab-surface);
  color: var(--muted);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`

export const GridRow = styled.div`
  position: absolute;
  right: 0;
  left: 0;
  display: grid;
  height: var(--lab-row-height);
  grid-template-columns: 0.65fr 1.6fr 1.2fr 0.9fr;
  align-items: center;
  padding: 0 16px;
  border-bottom: 1px solid var(--subtle-rule);
  color: var(--ink);
  font-size: 0.8rem;

  .row-id {
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }

  .project-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .status {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: var(--status-ok);
    font-weight: 600;
    white-space: nowrap;
  }

  .status::before {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    content: '';
  }

  .status.review {
    color: var(--status-warn);
  }

  .status.queued {
    color: var(--muted);
  }
`

export const GridFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 16px;
  padding: 12px 16px;
  border-top: 1px solid var(--rule);
  color: var(--muted);
  font-size: 0.75rem;
`

export const GridHint = styled.p`
  margin: 14px 0 0;
  color: var(--muted);
  font-size: 0.78rem;
`
