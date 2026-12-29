import styled from 'styled-components'

export const HelpGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`

export const HelpItem = styled.article`
  display: flex;
  min-height: 245px;
  flex-direction: column;
  align-items: flex-start;
  padding: 22px 24px 22px 0;

  & + & {
    padding-left: 24px;
    border-left: 1px solid var(--rule);
  }

  h3 {
    max-width: 270px;
    margin: 0 0 10px;
    font-family: var(--display);
    font-size: clamp(1.35rem, 2.1vw, 1.75rem);
    font-weight: 500;
    letter-spacing: -0.03em;
    line-height: 1.12;
  }

  p {
    max-width: 330px;
    margin: 0;
    color: var(--muted);
    font-size: 0.88rem;
    line-height: 1.65;
  }

  a {
    display: inline-flex;
    gap: 7px;
    margin-top: auto;
    padding-top: 20px;
    color: var(--ink);
    font-size: 0.78rem;
    font-weight: 650;
    text-decoration: underline;
    text-decoration-color: var(--accent);
    text-underline-offset: 4px;
    transition: color 180ms ease;
  }

  a span {
    display: inline-block;
    transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  a:hover {
    color: var(--accent);
  }

  a:hover span {
    transform: translate(2px, -2px);
  }

  @media (max-width: 760px) {
    min-height: 0;
    padding: 18px 0 20px;

    & + & {
      padding-left: 0;
      border-top: 1px solid var(--rule);
      border-left: 0;
    }

    h3 {
      max-width: none;
      margin: 4px 0 8px;
    }

    p {
      max-width: 540px;
    }

    a {
      margin-top: 0;
      padding-top: 12px;
    }
  }
`

export const ImpactBar = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 20px;
  border: 1px solid var(--rule);
  border-radius: 10px;
  background: var(--surface);
  overflow: hidden;

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`

export const ImpactItem = styled.div`
  display: flex;
  min-height: 92px;
  align-items: center;
  gap: 15px;
  padding: 18px 20px;

  & + & {
    border-left: 1px solid var(--rule);
  }

  strong {
    flex: 0 0 auto;
    color: var(--accent);
    font-family: var(--display);
    font-size: clamp(1.35rem, 2.2vw, 1.85rem);
    font-weight: 500;
    letter-spacing: -0.04em;
    line-height: 1;
    white-space: nowrap;
  }

  span {
    max-width: 260px;
    color: var(--muted);
    font-size: 0.78rem;
    line-height: 1.5;
  }

  @media (max-width: 680px) {
    min-height: 68px;
    padding: 14px 16px;

    & + & {
      border-top: 1px solid var(--rule);
      border-left: 0;
    }

    span {
      max-width: none;
    }
  }
`
