import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { themes } from './theme'

describe('portfolio', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.history.replaceState({}, '', '/')
  })

  it('renders the Playground as its own route, separate from the homepage', async () => {
    window.history.pushState({}, '', '/playground')
    render(<App />)

    expect(await screen.findByRole('grid', { name: 'Virtualized sample project data' }, { timeout: 5000 })).toHaveAttribute('aria-rowcount', '100001')
    expect(document.getElementById('work')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ashis Sarthak Singh, home' })).toHaveAttribute('href', '/')
  })

  it('opens the command palette with the platform shortcut and filters commands', async () => {
    const user = userEvent.setup()
    render(<App />)

    screen.getByRole('button', { name: 'Open command palette' }).focus()
    await user.keyboard('{Meta>}k{/Meta}')

    expect(await screen.findByRole('dialog', { name: 'Command palette' }, { timeout: 5000 })).toBeInTheDocument()
    const search = screen.getByRole('textbox', { name: 'Search commands' })
    await user.type(search, 'playground')

    expect(screen.getByRole('button', { name: /Open Playground/ })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Career journey Experience' })).not.toBeInTheDocument()

    await user.keyboard('{Escape}')

    expect(screen.queryByRole('dialog', { name: 'Command palette' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open command palette' })).toHaveFocus()
  }, 15_000)

  it('runs a theme action from the command palette', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Open command palette' }))
    await user.click(await screen.findByRole('button', { name: /Switch to light theme/ }, { timeout: 5000 }))

    expect(document.querySelector('[data-theme="light"]')).toBeInTheDocument()
    expect(screen.queryByRole('dialog', { name: 'Command palette' })).not.toBeInTheDocument()
  })

  it('renders the profile and primary portfolio sections', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: 'I help teams build clear, fast frontend products.' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Playground' })).toHaveAttribute('href', '/playground')
    expect(screen.getAllByRole('link', { name: /Resume/ })[0]).toHaveAttribute('href', '/ashis-sarthak-singh-resume.pdf')
    expect(document.getElementById('playground')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'How I help' })).toHaveAttribute('href', '#services')
    expect(screen.getByRole('heading', { name: 'Bring me the messy, important part.' })).toBeInTheDocument()
    expect(screen.getByText(/building web applications across banking, analytics, and SaaS/)).toBeInTheDocument()
    expect(screen.queryByText(/90%/)).not.toBeInTheDocument()
    expect(document.getElementById('career')).toBeInTheDocument()
    expect(document.getElementById('work')).toBeInTheDocument()
    expect(screen.getByText('A modular frontend foundation for a complex dashboard.')).toBeInTheDocument()
    expect(screen.getAllByText('Challenge')).toHaveLength(3)
    expect(screen.getAllByText('Outcome')).toHaveLength(3)
    expect(screen.getByText(/Shipped responsive, high-performance banking experiences/)).toBeInTheDocument()
    expect(screen.getByText(/guiding a team of four to five engineers/)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /banking module and frontend team illustration/ })).toBeInTheDocument()
    expect(screen.getByText('Guarantees')).toBeInTheDocument()
    expect(document.querySelector('[data-theme="dark"]')).toBeInTheDocument()
    expect(themes.dark.accent).toBe('#62e6ff')
    expect(screen.getByRole('button', { name: /Product/ })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Systems' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('link', { name: 'Ashis Sarthak Singh, return to top' })).toBeInTheDocument()
    const careerIndex = screen.getByRole('region', { name: 'Career index' })
    const careerTimeline = within(careerIndex).getByRole('list', { name: 'Career timeline' })
    expect(careerTimeline).toBeInTheDocument()
    const latestRole = within(careerTimeline).getAllByRole('listitem')[0]
    expect(latestRole).toHaveTextContent('ADIA (via Intuitive)')
    expect(latestRole).toHaveTextContent('Principal Architect')
    expect(latestRole).toHaveTextContent('Mar 2026 — Present')
    expect(screen.getAllByRole('img', { name: / logo$/i })).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'GitHub ↗' })).toHaveAttribute('href', 'https://github.com/ashissarthak')
    expect(screen.getByRole('link', { name: 'Connect on LinkedIn ↗' })).toHaveAttribute('href', 'https://www.linkedin.com/in/ashissarthaksingh')
    expect(screen.getByRole('link', { name: 'ashissarthaksingh@gmail.com' })).toHaveAttribute('href', expect.stringContaining('mailto:'))
    expect(Array.from(document.querySelectorAll('#work h3'), (heading) => heading.textContent)).toEqual([
      'Leading end-to-end delivery of a banking module.',
      'A modular frontend foundation for a complex dashboard.',
      'Helping teams deliver frontend work faster with guardrails.',
    ])
  })

  it('updates the atlas focus card when visitors choose a different focus area', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Systems' }))

    expect(screen.getByText(/Create frontend foundations that hold up/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Systems' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('cycles through the focus pillars strictly sequentially when progress completes', () => {
    render(<App />)
    const pillarsRegion = screen.getByRole('region', { name: 'Core focus areas' })
    const expectedOrder = ['Product', 'Systems', 'Interface craft', 'People', 'Product']

    for (let index = 0; index < expectedOrder.length; index += 1) {
      const currentLabel = expectedOrder[index]
      const button = within(pillarsRegion).getByRole('button', { name: currentLabel })
      expect(button, `step ${index}: ${currentLabel}`).toHaveAttribute('aria-pressed', 'true')

      if (index < expectedOrder.length - 1) {
        const progressBar = pillarsRegion.children[index].lastElementChild?.firstElementChild
        expect(progressBar?.tagName).toBe('SPAN')
        // jsdom lacks window.AnimationEvent, so React 19 listens for webkitAnimationEnd instead.
        const eventName = 'AnimationEvent' in window ? 'animationend' : 'webkitAnimationEnd'
        fireEvent(progressBar!, new Event(eventName, { bubbles: true }))
      }
    }
  })

  it('opens and closes a case study decision note (ADR) dialog', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getAllByRole('button', { name: /Read decision note/ })[0])

    const dialog = screen.getByRole('dialog', { name: 'Leading end-to-end delivery of a banking module.' })
    expect(dialog).toBeInTheDocument()
    expect(within(dialog).getByText('Architectural decision')).toBeInTheDocument()
    expect(within(dialog).getByText('Key trade-off')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('takes the hero challenge action to the contact section', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('link', { name: 'Talk through a challenge' }))

    expect(window.location.hash).toBe('#contact')
  })

  it('lets visitors switch between dark and light themes and remembers their choice', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Switch theme' }))

    expect(document.querySelector('[data-theme="light"]')).toBeInTheDocument()
    expect(themes.light.accent).toBe('#35634c')
    expect(window.localStorage.getItem('ashis-portfolio-theme-v4')).toBe('light')
  })

  it('keeps voice mode out of the main page and exposes one voice entry point', () => {
    render(<App />)

    expect(screen.getByRole('button', { name: 'Voice mode' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Playground' })).toBeInTheDocument()
    expect(screen.queryByText('Ask about the work.')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Start a voice conversation' })).not.toBeInTheDocument()
  })

  it('shows the career index and updates the overview when a step is selected', async () => {
    const user = userEvent.setup()
    render(<App />)

    const careerIndex = screen.getByRole('region', { name: 'Career index' })
    expect(screen.getAllByRole('img', { name: / logo$/i })).toHaveLength(1)
    const overview = screen.getByRole('complementary', { name: 'Role overview' })
    expect(overview).toHaveTextContent('ADIA (via Intuitive)')
    expect(overview).toHaveTextContent('Principal Architect')
    expect(overview).toHaveTextContent('Mar 2026 — Present')
    expect(overview).toHaveTextContent('AI-assisted workflows across frontend streams')

    await user.click(within(careerIndex).getByRole('button', { name: /Sberbank/ }))

    expect(within(careerIndex).getByRole('button', { name: /Sberbank/ })).toHaveAttribute('aria-pressed', 'true')
    const updatedOverview = screen.getByRole('complementary', { name: 'Role overview' })
    expect(updatedOverview).toHaveTextContent('Overview')
    expect(updatedOverview).toHaveTextContent('Sberbank')
    expect(updatedOverview).toHaveTextContent('Lead Software Engineer')
    expect(updatedOverview).toHaveTextContent('Aug 2024 — Feb 2026')
    expect(updatedOverview).toHaveTextContent('Led frontend execution from initial design through production')
    expect(updatedOverview).toHaveTextContent('data visualization and responsiveness')

    for (const [company, expectedRole] of [
      ['GlobalLogic', 'UI Engineering Consultant'],
      ['EPAM Systems', 'Senior Software Engineer'],
      ['Catchpoint', 'Software Engineer, Level 2'],
    ] as const) {
      await user.click(within(careerIndex).getByRole('button', { name: new RegExp(company) }))
      const activeOverview = screen.getByRole('complementary', { name: 'Role overview' })
      expect(activeOverview).toHaveTextContent(expectedRole)
      expect(screen.getAllByRole('img', { name: / logo$/i })).toHaveLength(1)
    }
  })

  it('opens the immersive voice experience and dismisses it with Escape', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Voice mode' }))

    expect(await screen.findByRole('dialog', { name: 'Voice mode' }, { timeout: 5000 })).toBeInTheDocument()
    expect(await screen.findByRole('button', { name: 'Start voice session' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Start voice session' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(/Realtime voice needs a supported browser/)
    expect(document.body.style.overflow).toBe('')

    await user.keyboard('{Escape}')

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
    expect(screen.getByRole('button', { name: 'Voice mode' })).toHaveFocus()
  })

  it('explains that voice is unavailable when browser audio APIs are missing', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Voice mode' }))

    expect(screen.getByRole('button', { name: 'Start voice session' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Start voice session' }))
    expect(await screen.findByText(/Realtime voice needs a supported browser/)).toBeInTheDocument()
  })

  it('migrates the saved light theme from the previous theme setting', () => {
    window.localStorage.setItem('ashis-portfolio-theme-v3', 'lunar')
    render(<App />)

    expect(document.querySelector('[data-theme="light"]')).toBeInTheDocument()
  })
})
