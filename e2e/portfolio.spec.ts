import { expect, test } from '@playwright/test'

test('visitor can explore the portfolio and switch between light and dark themes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(
    'I help teams build clear, fast frontend products.',
  )
  await expect(page.getByRole('link', { name: 'Journey', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'How I help' })).toHaveAttribute('href', '#services')
  await expect(page.getByRole('heading', { name: 'Bring me the messy, important part.' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Leading end-to-end delivery of a banking module.' })).toBeVisible()
  await expect(page.getByText(/90%/)).toHaveCount(0)
  await expect(page.getByRole('img', { name: /banking module and frontend team illustration/ })).toBeVisible()
  await expect(page.getByText('Guarantees')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'A modular frontend foundation for a complex dashboard.' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Ashis Sarthak Singh, return to top' })).toBeVisible()

  // Selecting a pillar expands its column in place without scrolling away
  await page.getByRole('button', { name: 'Systems', exact: true }).click()
  await expect(page.getByText(/Create frontend foundations that hold up/)).toBeInViewport()
  const scrollAfterClick = await page.evaluate(() => window.scrollY)
  expect(scrollAfterClick).toBeLessThan(100)

  // Clicking the pillar link navigates to the case study
  await page.getByRole('link', { name: 'Explore architecture' }).click()
  await expect(page.locator('#case-apple')).toBeInViewport()

  // Opening and dismissing the ADR decision note drawer
  await page.getByRole('button', { name: /Read decision note/ }).first().click()
  const adrDialog = page.getByRole('dialog', { name: 'Leading end-to-end delivery of a banking module.' })
  await expect(adrDialog).toBeVisible()
  await expect(adrDialog.getByText('Architectural decision')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(adrDialog).toHaveCount(0)

  await page.evaluate(() => window.scrollTo(0, 0))
  await page.getByRole('link', { name: 'Talk through a challenge' }).click()
  await expect(page).toHaveURL(/#contact$/)
  await expect(page.getByRole('heading', { name: "Let's make the complex feel clear." })).toBeVisible()
  await page.goto('/')

  await page.getByRole('button', { name: 'Switch theme' }).click()
  await expect(page.locator('[data-theme="light"]')).toBeVisible()

  await page.reload()
  await expect(page.locator('[data-theme="light"]')).toBeVisible()
  await page.getByRole('button', { name: 'Switch theme' }).click()
  await expect(page.locator('[data-theme="dark"]')).toBeVisible()
  await expect.poll(() =>
    page.locator('[data-theme="dark"]').evaluate((element) => getComputedStyle(element).getPropertyValue('--accent').trim()),
  ).toBe('#62e6ff')
})

test('portfolio fits a narrow mobile viewport without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  )
  expect(hasHorizontalOverflow).toBe(false)
})

test('voice mode dock is non-blocking, keyboard-dismissible, and fits a mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'mediaDevices', {
      configurable: true,
      value: {
        getUserMedia: async () => ({ getTracks: () => [{ stop() {} }] }),
      },
    })
  })
  await page.route('**/api/live-session', (route) => route.fulfill({
    status: 503,
    contentType: 'application/json',
    body: JSON.stringify({ error: 'Realtime voice is not configured on this site yet.' }),
  }))
  const voiceModuleRequests: string[] = []
  page.on('request', (request) => {
    if (request.url().includes('/src/components/Playground.tsx')) {
      voiceModuleRequests.push(request.url())
    }
  })
  await page.goto('/')
  expect(voiceModuleRequests).toHaveLength(0)
  await page.getByRole('button', { name: 'Voice mode' }).click()

  const dialog = page.getByRole('dialog', { name: 'Voice mode' })
  await expect(dialog).toBeVisible()
  await expect(dialog).toHaveAttribute('aria-modal', 'false')
  expect(voiceModuleRequests).not.toHaveLength(0)
  await expect(dialog.getByText('Voice mode ready')).toBeVisible()
  await expect(dialog.getByRole('button', { name: 'Start voice session' })).toBeVisible()
  await expect(dialog.getByRole('alert')).toHaveCount(0)

  await dialog.getByRole('button', { name: 'Start voice session' }).click()
  await expect(dialog.getByRole('alert')).toContainText(/not configured on this site yet/i)
  const beam = dialog.getByTestId('voice-beam')
  await expect(beam).toBeVisible()
  await expect(beam.locator('> div > span')).toHaveCount(22)
  await expect(beam).not.toHaveAttribute('style', /scaleX/)

  // Transcript drawer expands and collapses cleanly
  await dialog.getByRole('button', { name: /Transcript/ }).click()
  await expect(dialog.getByText('Try asking:')).toBeVisible()
  await dialog.getByRole('button', { name: /Hide chat/ }).click()

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  )
  expect(hasHorizontalOverflow).toBe(false)

  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Voice mode' })).toBeFocused()
})

test('Playground has a dedicated route with interactive tokens and a virtualized grid', async ({ page }) => {
  await page.goto('/playground')

  await expect(page.getByRole('heading', { level: 1, name: 'Playground' })).toBeVisible()
  await expect(page.getByRole('grid', { name: 'Virtualized sample project data' })).toHaveAttribute('aria-rowcount', '100001')
  await expect(page.getByRole('link', { name: 'Playground' })).toHaveAttribute('aria-current', 'page')

  await page.getByLabel('Corner radius token').focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('#playground')).toHaveCSS('--lab-radius', '9px')

  await page.getByRole('link', { name: 'Work', exact: true }).click()
  await expect(page).toHaveURL(/\/#work$/)
  await expect(page.getByRole('heading', { name: 'Not just what I built—how I made it better.' })).toBeVisible()
})

test('command palette searches actions and opens Playground via SPA navigation', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Control+k')

  const palette = page.getByRole('dialog', { name: 'Command palette' })
  await expect(palette).toBeVisible()
  await page.getByRole('textbox', { name: 'Search commands' }).fill('surprise')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toHaveText('You found the hidden command. Good interfaces reward curiosity.')

  await page.getByRole('textbox', { name: 'Search commands' }).fill('playground')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/playground$/)
  await expect(page.getByRole('grid', { name: 'Virtualized sample project data' })).toBeVisible()
})

test('career index selects roles without layout shift and loads crisp logos', async ({ page }) => {
  await page.goto('/')
  await page.locator('#career').scrollIntoViewIfNeeded()

  const careerIndex = page.getByRole('region', { name: 'Career index' })
  const listLogos = careerIndex.locator('.index-list img')
  await expect(listLogos).toHaveCount(8)

  await expect
    .poll(() =>
      listLogos.evaluateAll((images) =>
        images.every((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0),
      ),
    )
    .toBe(true)

  const detailStack = careerIndex.locator('.detail-stack')
  const initialBox = await detailStack.boundingBox()
  const overview = page.getByRole('complementary', { name: 'Role overview' })
  await expect(overview).toContainText('Principal Architect')

  for (const [company, expectedRole] of [
    ['Sberbank', 'Lead Software Engineer'],
    ['GlobalLogic', 'UI Engineering Consultant'],
    ['EPAM Systems', 'Senior Software Engineer'],
    ['Catchpoint', 'Software Engineer, Level 2'],
  ] as const) {
    await page.getByRole('button', { name: new RegExp(company) }).click()
    await expect(overview).toContainText(expectedRole)
    const box = await detailStack.boundingBox()
    expect(box?.height).toBe(initialBox?.height)
    const detailLogo = overview.locator('img')
    await expect(detailLogo).toBeVisible()
    const logoWidth = await detailLogo.evaluate((el) => el.getBoundingClientRect().width)
    expect(logoWidth).toBeGreaterThan(20)
  }
})
