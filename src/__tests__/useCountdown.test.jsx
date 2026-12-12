import { describe, it, expect, vi, afterEach } from 'vitest'
import { renderHook, cleanup, act } from '@testing-library/react'
import { useCountdown } from '../hooks/useCountdown.js'

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe('useCountdown', () => {
  it('shows 2 hours and 5 minutes remaining', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 12, 21, 55, 0))

    const { result } = renderHook(() => useCountdown())

    expect(result.current).toBe('02:05:00')
  })

  it('shows less than 1 minute remaining', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 12, 23, 59, 15))

    const { result } = renderHook(() => useCountdown())

    expect(result.current).toBe('00:00:45')
  })

  it('updates the countdown every second', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 12, 21, 55, 0))

    const { result } = renderHook(() => useCountdown())

    act(() => {
        vi.advanceTimersByTime(1000)
    })

    expect(result.current).toBe('02:04:59')
})
})