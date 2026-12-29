import 'styled-components'

export type ThemeName = 'dark' | 'light'

export interface PortfolioTheme {
  background: string
  surface: string
  surfaceStrong: string
  text: string
  muted: string
  accent: string
  accentSecondary: string
  border: string
  subtleBorder: string
  glow: string
  buttonText: string
  statusSuccess: string
  statusWarning: string
  statusErrorBg: string
  statusErrorBorder: string
  statusErrorText: string
}

declare module 'styled-components' {
  export interface DefaultTheme extends PortfolioTheme {}
}

export const themes: Record<ThemeName, PortfolioTheme> = {
  dark: {
    background: '#090c10',
    surface: '#111820',
    surfaceStrong: '#1a242d',
    text: '#f4f7fa',
    muted: '#b5c0ca',
    accent: '#62e6ff',
    accentSecondary: '#b5a2ff',
    border: 'rgba(225, 238, 248, 0.2)',
    subtleBorder: 'rgba(225, 238, 248, 0.1)',
    glow: 'rgba(98, 230, 255, 0.14)',
    buttonText: '#090c10',
    statusSuccess: '#8ee0ad',
    statusWarning: '#f0ca75',
    statusErrorBg: 'rgba(120, 42, 44, 0.28)',
    statusErrorBorder: 'rgba(255, 164, 152, 0.4)',
    statusErrorText: '#ffcec7',
  },
  light: {
    background: '#f7f6f2',
    surface: '#eeede7',
    surfaceStrong: '#ffffff',
    text: '#1e231d',
    muted: '#4f5750',
    accent: '#35634c',
    accentSecondary: '#274d3a',
    border: 'rgba(30, 35, 29, 0.18)',
    subtleBorder: 'rgba(30, 35, 29, 0.11)',
    glow: 'rgba(53, 99, 76, 0.1)',
    buttonText: '#ffffff',
    statusSuccess: '#1d683f',
    statusWarning: '#7d5307',
    statusErrorBg: 'rgba(176, 48, 42, 0.08)',
    statusErrorBorder: 'rgba(176, 48, 42, 0.35)',
    statusErrorText: '#8c201b',
  },
}

export function isThemeName(value: string): value is ThemeName {
  return value === 'dark' || value === 'light'
}
