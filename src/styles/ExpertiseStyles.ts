import styled from 'styled-components'

export const PracticeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--rule);

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`

export const PracticeArea = styled.article`
  padding: 22px 20px 24px 0;
  border-bottom: 1px solid var(--rule);

  &:nth-child(odd) {
    margin-right: 28px;
  }

  > span {
    display: block;
    margin-bottom: 13px;
    color: var(--accent);
    font-family: var(--display);
    font-size: 1.4rem;
  }

  @media (max-width: 650px) {
    &:nth-child(odd) {
      margin-right: 0;
    }
  }
`

export const CapabilityList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`

export const Capability = styled.span`
  padding: 6px 10px;
  border: 1px solid var(--rule);
  border-radius: 4px;
  color: var(--muted);
  font-size: 0.78rem;
  transition: border-color 180ms ease, color 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);

  &:hover {
    border-color: var(--accent);
    color: var(--ink);
    transform: translateY(-1px);
  }
`
