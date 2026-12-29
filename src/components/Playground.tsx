import { useCallback, useEffect, useRef, useState } from 'react'
import { profile, work } from '../data/portfolio'
import { useGeminiLive } from '../hooks/useGeminiLive'
import type { ThemeName } from '../theme'
import { getVoiceCommand } from '../voiceCommands'
import {
  VoiceBeam,
  VoiceBeamBar,
  VoiceBeamBars,
  VoiceDock,
  VoiceDockActions,
  VoiceDockBody,
  VoiceDockCaption,
  VoiceDockHeader,
  VoiceDockLayer,
  VoiceDockPrimary,
  VoiceError,
  VoiceExitButton,
  VoiceStatus,
  VoiceTranscript,
  VoiceTranscriptBlock,
  VoiceTranscriptToggle,
} from '../styles/PlaygroundStyles'

interface PlaygroundProps {
  themeName: ThemeName
  onThemeChange: (themeName: ThemeName) => void
  voiceModeOpen: boolean
  onVoiceClose: () => void
}

function appendConversation(messages: TranscriptMessage[], speaker: TranscriptMessage['speaker'], text: string) {
  const lastMessage = messages[messages.length - 1]
  if (lastMessage?.speaker === speaker) {
    const updatedText = appendTranscript(lastMessage.text, text)
    if (updatedText === lastMessage.text) return messages
    return [...messages.slice(0, -1), { ...lastMessage, text: updatedText }]
  }
  return [...messages, { speaker, text: text.trim() }]
}

interface NavigationAction {
  id: string
  label: string
}

interface TranscriptMessage {
  speaker: 'you' | 'guide'
  text: string
}

function appendTranscript(current: string, next: string) {
  const text = next.trim()
  if (!text || current.endsWith(text)) return current
  return current ? `${current} ${text}` : text
}

function resolveProject(text: string) {
  const normalizedText = text.toLowerCase()
  return work.find((project) => {
    const name = project.organization.toLowerCase().split(' · ')[0]
    return normalizedText.includes(name)
      || (project.id === 'case-apple' && normalizedText.includes('apple'))
      || (project.id === 'case-adia' && normalizedText.includes('ai workflow'))
  }) ?? (/\b(project|projects|work|case stud(y|ies))\b/.test(normalizedText) ? work[0] : undefined)
}

function getNavigationAction(text: string): NavigationAction | undefined {
  const command = text.toLowerCase()
  if (!/\b(show|open|go to|navigate to|take me to|jump to|view|explore)\b/.test(command)) {
    return undefined
  }
  if (/\b(journey|career|experience|timeline)\b/.test(command)) {
    return { id: 'career', label: 'Career journey' }
  }
  if (/\b(approach|expertise|skills)\b/.test(command)) {
    return { id: 'approach', label: 'Engineering approach' }
  }
  if (/\b(contact|email)\b/.test(command)) {
    return { id: 'contact', label: 'Contact details' }
  }
  return undefined
}

interface VoiceModeProps {
  themeName: ThemeName
  isOpen: boolean
  state: 'idle' | 'connecting' | 'listening' | 'thinking' | 'speaking'
  audioLevel: number
  error: string
  messages: TranscriptMessage[]
  selectedProject?: (typeof work)[number]
  navigationAction?: NavigationAction
  onStart: () => void
  onStop: () => void
  onClose: () => void
  onNavigate: (action: NavigationAction) => void
  onProjectOpen: (projectId: string) => void
}

const BAR_COUNT = 22

function VoiceMode({
  themeName,
  isOpen,
  state,
  audioLevel,
  error,
  messages,
  selectedProject,
  navigationAction,
  onStart,
  onStop,
  onClose,
  onNavigate,
  onProjectOpen,
}: VoiceModeProps) {
  const isStaticHost = import.meta.env.BASE_URL !== '/'
  const [transcriptExpanded, setTranscriptExpanded] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const transcriptEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    closeButtonRef.current?.focus({ preventScroll: true })

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus({ preventScroll: true })
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (transcriptExpanded && typeof transcriptEndRef.current?.scrollIntoView === 'function') {
      transcriptEndRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }, [messages, state, transcriptExpanded])

  const statusLabel = {
    idle: 'Voice mode ready',
    connecting: 'Connecting to Gemini Live…',
    listening: 'Listening · speak naturally',
    thinking: 'Thinking…',
    speaking: 'Speaking · interrupt anytime',
  }[state]

  const latestMessage = messages[messages.length - 1]
  const caption = latestMessage
    ? `${latestMessage.speaker === 'you' ? 'You: ' : ''}${latestMessage.text}`
    : 'Ask about my work, architecture, or experience. Scroll freely while we talk.'

  return (
    <VoiceDockLayer
      data-theme={themeName}
      data-state={isOpen ? 'open' : 'closing'}
      data-interactive={isOpen}
      aria-hidden={!isOpen}
    >
      <VoiceDock
        role={isOpen ? 'dialog' : undefined}
        aria-modal={isOpen ? 'false' : undefined}
        aria-label={isOpen ? 'Voice mode' : undefined}
        data-state={state}
      >
        <VoiceDockHeader>
          <VoiceStatus aria-live="polite" data-state={state}>
            <span className="status-indicator" />
            <span className="status-text">{statusLabel}</span>
          </VoiceStatus>

          <VoiceDockActions>
            <VoiceTranscriptToggle
              type="button"
              aria-expanded={transcriptExpanded}
              onClick={() => setTranscriptExpanded((open) => !open)}
            >
              {transcriptExpanded ? 'Hide chat' : 'Transcript'}
              {messages.length > 0 ? ` (${messages.length})` : ''}
            </VoiceTranscriptToggle>
            <VoiceExitButton ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close voice mode">
              <span className="close-label">Close</span>
              <span aria-hidden="true">×</span>
            </VoiceExitButton>
          </VoiceDockActions>
        </VoiceDockHeader>

        {transcriptExpanded ? (
          <VoiceTranscript aria-live="polite" aria-relevant="additions text">
            {messages.length === 0 && (
              <div className="transcript-empty">
                <p>Try asking:</p>
                <ul>
                  <li>“How do you approach architecture?”</li>
                  <li>“What did you own at Sberbank?”</li>
                  <li>“Show me your work at ADIA.”</li>
                </ul>
              </div>
            )}
            {messages.map((message, index) => (
              <VoiceTranscriptBlock key={`${message.speaker}-${index}`} data-speaker={message.speaker}>
                <span>{message.speaker === 'you' ? 'YOU' : 'ASHIS’ GUIDE'}</span>
                <p>{message.text}</p>
              </VoiceTranscriptBlock>
            ))}
            <div ref={transcriptEndRef} />
          </VoiceTranscript>
        ) : (
          <VoiceDockCaption aria-live="polite">{caption}</VoiceDockCaption>
        )}

        {(selectedProject || navigationAction) && (
          <div className="dock-chips">
            {selectedProject && (
              <button type="button" className="dock-chip" onClick={() => onProjectOpen(selectedProject.id)}>
                View {selectedProject.organization.split(' · ')[0]} <span aria-hidden="true">↗</span>
              </button>
            )}
            {navigationAction && (
              <button type="button" className="dock-chip" onClick={() => onNavigate(navigationAction)}>
                Go to {navigationAction.label} <span aria-hidden="true">↗</span>
              </button>
            )}
          </div>
        )}

        {error && <VoiceError role="alert">{error}</VoiceError>}
        {isStaticHost && !error && (
          <VoiceError role="note">
            Live voice requires Cloudflare Pages Functions.{' '}
            <a href={profile.canonicalUrl} target="_blank" rel="noreferrer">
              Open live voice ↗
            </a>
          </VoiceError>
        )}

        {/* Rigid container — only inner bars scale vertically (zero border jumping!) */}
        <VoiceDockBody>
          <VoiceBeam aria-hidden="true" data-state={state} data-testid="voice-beam">
            <VoiceBeamBars>
              {Array.from({ length: BAR_COUNT }, (_, index) => {
                const centerWeight = Math.sin((index / (BAR_COUNT - 1)) * Math.PI)
                const wave = 0.25 + Math.abs(Math.sin(index * 1.17)) * 0.75
                const isLive = state === 'listening' || state === 'speaking'
                const scaleY = isLive
                  ? 0.16 + Math.min(1, audioLevel) * 0.84 * (0.35 + 0.65 * centerWeight) * wave
                  : 0.18 + centerWeight * 0.22
                return (
                  <VoiceBeamBar
                    key={index}
                    data-live={isLive}
                    style={{
                      transform: `scaleY(${scaleY.toFixed(3)})`,
                      animationDelay: `${(index % 7) * -110}ms`,
                    }}
                  />
                )
              })}
            </VoiceBeamBars>
          </VoiceBeam>

          {state === 'idle' ? (
            <VoiceDockPrimary
              type="button"
              onClick={onStart}
              aria-label={error ? 'Retry voice connection' : 'Start voice session'}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v18M7.5 7v10M3 9.5v5M16.5 7v10M21 9.5v5" />
              </svg>
              <span>{error ? 'Retry' : messages.length > 0 ? 'Restart' : 'Start'}</span>
            </VoiceDockPrimary>
          ) : (
            <VoiceDockPrimary type="button" $ending onClick={onStop} aria-label="End voice conversation">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="7" y="7" width="10" height="10" rx="2" />
              </svg>
              <span>Stop</span>
            </VoiceDockPrimary>
          )}
        </VoiceDockBody>
      </VoiceDock>
    </VoiceDockLayer>
  )
}

export function Playground({
  themeName,
  onThemeChange,
  voiceModeOpen,
  onVoiceClose,
}: PlaygroundProps) {
  const [messages, setMessages] = useState<TranscriptMessage[]>([])
  const [selectedProjectId, setSelectedProjectId] = useState<string>()
  const [navigationAction, setNavigationAction] = useState<NavigationAction>()
  const userTurnRef = useRef('')
  const closeVoiceModeRef = useRef<() => void>(() => {})
  const voice = useGeminiLive({
    onUserTranscript: (text) => {
      userTurnRef.current = appendTranscript(userTurnRef.current, text)
      setMessages((current) => appendConversation(current, 'you', text))
      const project = resolveProject(userTurnRef.current)
      if (project) setSelectedProjectId(project.id)
      setNavigationAction(getNavigationAction(userTurnRef.current))
      handleVoiceCommand(userTurnRef.current)
    },
    onAssistantTranscript: (text) => {
      setMessages((current) => appendConversation(current, 'guide', text))
      userTurnRef.current = ''
    },
  })
  const selectedProject = work.find(({ id }) => id === selectedProjectId)

  function handleVoiceCommand(utterance: string) {
    const command = getVoiceCommand(utterance)
    if (command === 'close') {
      closeVoiceModeRef.current()
    } else if (command === 'dark') {
      onThemeChange('dark')
    } else if (command === 'light') {
      onThemeChange('light')
    }
  }

  const stopVoice = voice.stop
  const closeVoiceMode = useCallback(() => {
    stopVoice()
    setMessages([])
    userTurnRef.current = ''
    setSelectedProjectId(undefined)
    setNavigationAction(undefined)
    onVoiceClose()
  }, [onVoiceClose, stopVoice])

  useEffect(() => {
    closeVoiceModeRef.current = closeVoiceMode
  }, [closeVoiceMode])

  const navigateFromVoice = useCallback((action: NavigationAction) => {
    const target = document.getElementById(action.id)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (target instanceof HTMLElement) {
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }
  }, [])

  const [exiting, setExiting] = useState(false)
  const [prevVoiceOpen, setPrevVoiceOpen] = useState(voiceModeOpen)

  if (prevVoiceOpen !== voiceModeOpen) {
    setPrevVoiceOpen(voiceModeOpen)
    setExiting(!voiceModeOpen)
  }

  useEffect(() => {
    if (voiceModeOpen) return
    const timer = window.setTimeout(() => setExiting(false), 380)
    return () => window.clearTimeout(timer)
  }, [voiceModeOpen])

  if (!voiceModeOpen && !exiting) return null

  return (
    <VoiceMode
      themeName={themeName}
      isOpen={voiceModeOpen}
      state={voice.state}
      audioLevel={voice.audioLevel}
      error={voice.error}
      messages={messages}
      selectedProject={selectedProject}
      navigationAction={navigationAction}
      onStart={() => void voice.start()}
      onStop={voice.stop}
      onClose={closeVoiceMode}
      onNavigate={navigateFromVoice}
      onProjectOpen={(projectId) => navigateFromVoice({ id: projectId, label: 'case study' })}
    />
  )
}
