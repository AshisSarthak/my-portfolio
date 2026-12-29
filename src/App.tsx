import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { ThemeProvider } from 'styled-components'
import { Career } from './components/Career'
import { Contact } from './components/Contact'
import { Expertise } from './components/Expertise'
import { HowIHelp } from './components/HowIHelp'
import { Reveal } from './components/Reveal'
import { SelectedWork } from './components/SelectedWork'
import { SiteHeader } from './components/SiteHeader'
import { SystemsAtlas } from './components/SystemsAtlas'
import { Page, RouteStage } from './styles/PortfolioStyles'
import { GlobalStyles } from './styles/GlobalStyles'
import { isThemeName, themes, type ThemeName } from './theme'
import { appPath, isAppRoute } from './paths'

const themeStorageKey = 'ashis-portfolio-theme-v4'
const loadCommandPalette = () =>
  import('./components/CommandPalette').then(({ CommandPalette: component }) => ({ default: component }))
const CommandPalette = lazy(loadCommandPalette)
const loadVoiceMode = () =>
  import('./components/Playground').then(({ Playground: component }) => ({ default: component }))
const VoiceMode = lazy(loadVoiceMode)
const PlaygroundLab = lazy(() =>
  import('./components/PlaygroundLab').then(({ PlaygroundLab: component }) => ({ default: component })),
)

function getInitialTheme(): ThemeName {
  const savedTheme = window.localStorage.getItem(themeStorageKey)
  if (savedTheme && isThemeName(savedTheme)) return savedTheme

  const previousTheme = window.localStorage.getItem('ashis-portfolio-theme-v3')
  if (previousTheme === 'lunar') return 'light'
  return 'dark'
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => void
}

function App() {
  const [themeName, setThemeName] = useState<ThemeName>(getInitialTheme)
  const [voiceModeOpen, setVoiceModeOpen] = useState(false)
  const [voiceModeMounted, setVoiceModeMounted] = useState(false)
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
  const [commandPaletteMounted, setCommandPaletteMounted] = useState(false)
  const [pathname, setPathname] = useState(() => window.location.pathname)
  const [hasNavigated, setHasNavigated] = useState(false)
  const unmountTimerRef = useRef<number | undefined>(undefined)
  const commandTimerRef = useRef<number | undefined>(undefined)

  const openCommandPalette = useCallback(() => {
    window.clearTimeout(commandTimerRef.current)
    setCommandPaletteMounted(true)
    setCommandPaletteOpen(true)
  }, [])
  const closeCommandPalette = useCallback(() => {
    setCommandPaletteOpen(false)
    window.clearTimeout(commandTimerRef.current)
    commandTimerRef.current = window.setTimeout(() => {
      setCommandPaletteMounted(false)
    }, 280)
  }, [])
  const isPlaygroundRoute = isAppRoute(pathname, 'playground')

  const openVoiceMode = useCallback(() => {
    window.clearTimeout(unmountTimerRef.current)
    setVoiceModeMounted(true)
    setVoiceModeOpen(true)
  }, [])

  const closeVoiceMode = useCallback(() => {
    setVoiceModeOpen(false)
    window.clearTimeout(unmountTimerRef.current)
    unmountTimerRef.current = window.setTimeout(() => {
      setVoiceModeMounted(false)
    }, 520)
  }, [])

  useEffect(
    () => () => {
      window.clearTimeout(unmountTimerRef.current)
      window.clearTimeout(commandTimerRef.current)
    },
    [],
  )

  useEffect(() => {
    function handleCommandShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (commandPaletteOpen) closeCommandPalette()
        else openCommandPalette()
      }
    }
    document.addEventListener('keydown', handleCommandShortcut)
    return () => document.removeEventListener('keydown', handleCommandShortcut)
  }, [closeCommandPalette, commandPaletteOpen, openCommandPalette])

  const handleThemeChange = useCallback((nextTheme: ThemeName, origin?: { x: number; y: number }) => {
    const doc = document as ViewTransitionDocument
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (origin) {
      document.documentElement.style.setProperty('--vt-x', `${origin.x}px`)
      document.documentElement.style.setProperty('--vt-y', `${origin.y}px`)
    }

    if (typeof doc.startViewTransition === 'function' && !reduced) {
      doc.startViewTransition(() => {
        setThemeName(nextTheme)
      })
      return
    }
    setThemeName(nextTheme)
  }, [])

  useEffect(() => {
    window.localStorage.setItem(themeStorageKey, themeName)
    document.documentElement.removeAttribute('data-boot-theme')
    const themeColorMeta = document.querySelector('meta[name="theme-color"]')
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', themes[themeName].background)
    }
  }, [themeName])

  useEffect(() => {
    const handlePopState = () => {
      setHasNavigated(true)
      setPathname(window.location.pathname)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.title = isPlaygroundRoute
      ? 'Interactive Playground | Ashis Sarthak Singh'
      : 'Ashis Sarthak Singh | Principal Engineer & UI Architect'
  }, [isPlaygroundRoute])

  const navigate = useCallback((route: '/' | '/playground', hash?: string) => {
    const nextUrl = hash ? `${appPath(route)}#${hash}` : appPath(route)
    const currentIsPlayground = isAppRoute(window.location.pathname, 'playground')
    const targetIsPlayground = route === '/playground'

    if (currentIsPlayground !== targetIsPlayground) {
      setHasNavigated(true)
      window.history.pushState({}, '', nextUrl)
      setPathname(window.location.pathname)
      if (hash) {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          })
        })
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
      return
    }

    if (hash) {
      window.history.replaceState({}, '', `#${hash}`)
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  return (
    <ThemeProvider theme={themes[themeName]}>
      <GlobalStyles />
      <Page data-theme={themeName}>
        <SiteHeader
          themeName={themeName}
          onThemeChange={handleThemeChange}
          onVoiceOpen={openVoiceMode}
          onVoicePreload={() => void loadVoiceMode()}
          onCommandOpen={openCommandPalette}
          onCommandPreload={() => void loadCommandPalette()}
          onNavigate={navigate}
          isPlaygroundRoute={isPlaygroundRoute}
        />
        {commandPaletteMounted && (
          <Suspense fallback={null}>
            <CommandPalette
              open={commandPaletteOpen}
              onClose={closeCommandPalette}
              onNavigate={navigate}
              isPlaygroundRoute={isPlaygroundRoute}
              themeName={themeName}
              onThemeChange={handleThemeChange}
            />
          </Suspense>
        )}
        <main>
          <RouteStage key={isPlaygroundRoute ? 'playground' : 'home'} $animate={hasNavigated}>
            {isPlaygroundRoute ? (
              <Suspense fallback={null}>
                <PlaygroundLab themeName={themeName} />
              </Suspense>
            ) : (
              <>
                <SystemsAtlas />
                <HowIHelp />
                <Reveal>
                  <SelectedWork />
                </Reveal>
                <Reveal>
                  <Career />
                </Reveal>
                <Reveal>
                  <Expertise />
                </Reveal>
                <Reveal>
                  <Contact />
                </Reveal>
              </>
            )}
          </RouteStage>
        </main>
        {voiceModeMounted && (
          <Suspense fallback={null}>
            <VoiceMode
              themeName={themeName}
              onThemeChange={handleThemeChange}
              voiceModeOpen={voiceModeOpen}
              onVoiceClose={closeVoiceMode}
            />
          </Suspense>
        )}
      </Page>
    </ThemeProvider>
  )
}

export default App
