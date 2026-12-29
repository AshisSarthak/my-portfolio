import { afterEach, describe, expect, it } from 'vitest'
import { lockBodyScroll } from './scrollLock'

describe('lockBodyScroll', () => {
  afterEach(() => {
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
  })

  it('locks and restores body overflow cleanly', () => {
    document.body.style.overflow = 'auto'

    const unlock = lockBodyScroll()
    expect(document.body.style.overflow).toBe('hidden')

    unlock()
    expect(document.body.style.overflow).toBe('auto')
  })

  it('ref-counts nested locks and ignores duplicate unlock calls', () => {
    const unlockFirst = lockBodyScroll()
    const unlockSecond = lockBodyScroll()
    expect(document.body.style.overflow).toBe('hidden')

    unlockFirst()
    // Calling the same unlock twice must not release the second lock.
    unlockFirst()
    expect(document.body.style.overflow).toBe('hidden')

    unlockSecond()
    expect(document.body.style.overflow).toBe('')
  })

  it('compensates paddingRight when a scrollbar width is present', () => {
    const originalInnerWidth = window.innerWidth
    const originalClientWidth = Object.getOwnPropertyDescriptor(document.documentElement, 'clientWidth')
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1200 })
    Object.defineProperty(document.documentElement, 'clientWidth', { configurable: true, value: 1185 })
    document.body.style.paddingRight = '4px'

    const unlock = lockBodyScroll()
    expect(document.body.style.paddingRight).toBe('19px')

    unlock()
    expect(document.body.style.paddingRight).toBe('4px')

    Object.defineProperty(window, 'innerWidth', { configurable: true, value: originalInnerWidth })
    if (originalClientWidth) {
      Object.defineProperty(document.documentElement, 'clientWidth', originalClientWidth)
    }
  })
})
