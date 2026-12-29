import styled from 'styled-components'

export const PaletteOverlay = styled.div`
  position: fixed;
  z-index: 11000;
  inset: 0;
  display: grid;
  align-items: start;
  justify-items: center;
  padding: min(10vh, 88px) 20px 24px;
  background: rgba(4, 7, 10, 0.68);
  backdrop-filter: blur(7px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1);

  &[data-interactive='true'] {
    pointer-events: auto;
  }

  &[data-open='true'] {
    opacity: 1;
  }
`

export const PaletteDialog = styled.section`
  display: flex;
  width: min(580px, 100%);
  max-height: min(720px, 84vh);
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--rule);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: 0 28px 90px rgba(0, 0, 0, 0.55), 0 0 45px var(--atlas-halo);
  color: var(--ink);
  transform: translateY(-10px) scale(0.97);
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);

  [data-open='true'] & {
    transform: translateY(0) scale(1);
  }
`

export const PaletteSearch = styled.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--rule);

  > span {
    color: var(--accent);
    font-size: 1.15rem;
  }

  input {
    width: 100%;
    border: 0;
    outline: 0;
    background: transparent;
    color: var(--ink);
    font-size: 0.92rem;
  }

  input::placeholder {
    color: var(--muted);
  }

  kbd {
    padding: 3px 6px;
    border: 1px solid var(--rule);
    border-radius: 5px;
    color: var(--muted);
    font-size: 0.75rem;
  }
`

export const PaletteList = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding-bottom: 6px;
`

export const PaletteGroupLabel = styled.p`
  margin: 0;
  padding: 10px 17px 4px;
  color: var(--muted);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
`

export const PaletteItems = styled.div`
  padding: 0 8px 4px;
`

export const PaletteItem = styled.button<{ $selected: boolean }>`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 7px 10px;
  border: 0;
  border-radius: 8px;
  background: ${({ $selected }) => ($selected ? 'var(--atlas-active)' : 'transparent')};
  color: var(--ink);
  cursor: pointer;
  text-align: left;

  &:hover {
    background: var(--atlas-active);
  }

  .item-label {
    display: inline-flex;
    min-width: 0;
    align-items: center;
    gap: 10px;
    font-size: 0.84rem;
  }

  .item-icon {
    display: grid;
    width: 24px;
    height: 24px;
    flex: 0 0 auto;
    place-items: center;
    border: 1px solid var(--rule);
    border-radius: 6px;
    color: var(--accent);
    font-size: 0.75rem;
  }

  .item-hint {
    color: var(--muted);
    font-size: 0.75rem;
    white-space: nowrap;
  }
`

export const PaletteEmpty = styled.p`
  margin: 0;
  padding: 18px;
  color: var(--muted);
  font-size: 0.84rem;
`

export const PaletteFeedback = styled.p`
  flex: 0 0 auto;
  margin: 0 12px 10px;
  padding: 9px 12px;
  border: 1px solid var(--rule);
  border-radius: 8px;
  color: var(--accent);
  font-size: 0.8rem;
`

export const PaletteFooter = styled.div`
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 16px;
  border-top: 1px solid var(--rule);
  color: var(--muted);
  font-size: 0.75rem;

  span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  kbd {
    padding: 2px 5px;
    border: 1px solid var(--rule);
    border-radius: 4px;
    color: var(--ink);
    font: inherit;
  }
`
