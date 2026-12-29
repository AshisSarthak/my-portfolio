import { useEffect, useState, type MouseEvent } from 'react'
import { profile } from '../data/portfolio'
import { appPath } from '../paths'
import type { ThemeName } from '../theme'
import {
  CommandLaunchButton,
  Header,
  HeaderInner,
  Navigation,
  ReadingProgress,
  ResumeLink,
  ThemeToggle,
  VoiceLaunchButton,
  Wordmark,
} from '../styles/HeaderStyles'
import { Container } from '../styles/PortfolioStyles'

interface SiteHeaderProps {
  themeName: ThemeName
  onThemeChange: (themeName: ThemeName, origin?: { x: number; y: number }) => void
  onVoiceOpen: () => void
  onVoicePreload?: () => void
  onCommandOpen: () => void
  onCommandPreload?: () => void
  onNavigate: (route: '/' | '/playground', hash?: string) => void
  isPlaygroundRoute: boolean
}

export function SiteHeader({
  themeName,
  onThemeChange,
  onVoiceOpen,
  onVoicePreload,
  onCommandOpen,
  onCommandPreload,
  onNavigate,
  isPlaygroundRoute,
}: SiteHeaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [prevRoute, setPrevRoute] = useState(isPlaygroundRoute)

  if (prevRoute !== isPlaygroundRoute) {
    setPrevRoute(isPlaygroundRoute)
    setScrollProgress(0)
  }

  useEffect(() => {
    let raf = 0
    const updateProgress = () => {
      raf = 0
      if (window.scrollY === 0) {
        setScrollProgress(0)
        return
      }
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      setScrollProgress(ratio)
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateProgress)
    }
    if (window.scrollY > 0) onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [isPlaygroundRoute])

  function handleRouteClick(event: MouseEvent<HTMLAnchorElement>, route: '/' | '/playground', hash?: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onNavigate(route, hash)
  }

  function handleThemeClick(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    onThemeChange(themeName === 'dark' ? 'light' : 'dark', {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    })
  }

  return (
    <Header>
      <Container>
        <HeaderInner>
          <Wordmark
            href={isPlaygroundRoute ? appPath('/') : '#top'}
            aria-label="Ashis Sarthak Singh, home"
            onClick={(event) => handleRouteClick(event, '/', 'top')}
          >
            Ashis Sarthak Singh<span>.</span>
          </Wordmark>
          <Navigation aria-label="Main navigation">
            <a
              href={isPlaygroundRoute ? appPath('/#work') : '#work'}
              onClick={(event) => handleRouteClick(event, '/', 'work')}
            >
              Work
            </a>
            <a
              href={appPath('/playground')}
              aria-current={isPlaygroundRoute ? 'page' : undefined}
              onClick={(event) => handleRouteClick(event, '/playground')}
            >
              Playground
            </a>
            <a
              href={isPlaygroundRoute ? appPath('/#career') : '#career'}
              onClick={(event) => handleRouteClick(event, '/', 'career')}
            >
              Journey
            </a>
            <a
              href={isPlaygroundRoute ? appPath('/#services') : '#services'}
              onClick={(event) => handleRouteClick(event, '/', 'services')}
            >
              How I help
            </a>
            <a
              href={isPlaygroundRoute ? appPath('/#contact') : '#contact'}
              onClick={(event) => handleRouteClick(event, '/', 'contact')}
            >
              Contact
            </a>
          </Navigation>
          <div className="header-actions">
            <ResumeLink href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Resume <span aria-hidden="true">↗</span>
            </ResumeLink>
            <CommandLaunchButton
              type="button"
              onClick={onCommandOpen}
              onMouseEnter={onCommandPreload}
              onFocus={onCommandPreload}
              aria-label="Open command palette"
              aria-keyshortcuts="Meta+K Control+K"
            >
              <span>⌘ K</span>
            </CommandLaunchButton>
            <VoiceLaunchButton
              type="button"
              onClick={onVoiceOpen}
              onMouseEnter={onVoicePreload}
              onFocus={onVoicePreload}
              aria-label="Voice mode"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v18M7.5 7v10M3 9.5v5M16.5 7v10M21 9.5v5" />
              </svg>
              <span>Voice mode</span>
            </VoiceLaunchButton>
            <ThemeToggle
              type="button"
              aria-label="Switch theme"
              title="Switch theme"
              onClick={handleThemeClick}
            >
              {themeName === 'dark' ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.7 8.7 0 1 0 20.2 15.1Z" />
                  <path d="m16.5 3 .5 1.5 1.5.5-1.5.5-.5 1.5L16 5.5 14.5 5 16 4.5l.5-1.5Z" />
                </svg>
              )}
            </ThemeToggle>
          </div>
        </HeaderInner>
      </Container>
      <ReadingProgress aria-hidden="true" style={{ transform: `scaleX(${scrollProgress})` }} />
    </Header>
  )
}
