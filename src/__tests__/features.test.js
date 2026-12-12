import { describe, it, expect } from 'vitest'
import { formatCountdown } from '../features.js'

describe('formatCountdown', () => {
  it('formats 2 hours and 5 minutes correctly', () => {
    expect(formatCountdown(7500)).toBe('02:05:00')
  })

  it('formats a countdown under 1 minute correctly', () => {
    expect(formatCountdown(45)).toBe('00:00:45')
  })

  it('returns zero when the countdown has already ended', () => {
    expect(formatCountdown(-10)).toBe('00:00:00')
  })
})