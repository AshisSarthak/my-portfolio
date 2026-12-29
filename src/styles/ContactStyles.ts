import styled from 'styled-components'

export const PrimaryLink = styled.a`
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  gap: 8px;
  padding: 0 18px;
  border-radius: 7px;
  background: var(--accent);
  color: var(--on-accent);
  font-size: 0.84rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color 180ms ease,
    transform 200ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 200ms ease;

  span {
    display: inline-block;
    transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover {
    background: var(--accent-hover);
    transform: translateY(-1px);
    box-shadow: 0 10px 28px color-mix(in srgb, var(--accent) 22%, transparent);
  }

  &:hover span {
    transform: translate(2px, -2px);
  }
`

export const ContactLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
  margin-top: 18px;

  a {
    color: var(--muted);
    font-size: 0.82rem;
    text-decoration-color: var(--rule);
    text-underline-offset: 3px;
    transition: color 180ms ease, text-decoration-color 180ms ease;
  }

  a:hover {
    color: var(--accent);
    text-decoration-color: var(--accent);
  }
`

export const CopyButton = styled.button`
  padding: 4px 10px;
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: transparent;
  color: var(--accent);
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 650;
  transition:
    border-color 180ms ease,
    color 180ms ease,
    background-color 180ms ease,
    transform 180ms cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    border-color: var(--accent);
    background: color-mix(in srgb, var(--accent) 10%, transparent);
    transform: translateY(-1px);
  }

  &[data-copied='true'] {
    border-color: var(--status-ok);
    color: var(--status-ok);
  }
`

export const FooterWordmark = styled.a`
  color: var(--ink);
  font-size: 0.94rem;
  font-weight: 750;
  letter-spacing: -0.03em;
  text-decoration: none;
  white-space: nowrap;
  transition: opacity 180ms ease;

  span {
    color: var(--accent);
  }

  &:hover {
    opacity: 0.85;
  }
`

export const Footer = styled.footer`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px 24px;
  padding: 24px 0 36px;
  color: var(--muted);
  font-size: 0.78rem;

  .footer-brand {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px 14px;
  }

  .social-links {
    display: flex;
    flex-wrap: wrap;
    gap: 18px;
  }

  .social-links a {
    color: inherit;
    text-decoration: none;
    transition: color 180ms ease;
  }

  .social-links a:hover {
    color: var(--accent);
  }

  @media (max-width: 640px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }
`
