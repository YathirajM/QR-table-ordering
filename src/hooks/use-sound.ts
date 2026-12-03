'use client'

import { useCallback, useRef, useState } from 'react'

export function useSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [enabled, setEnabled] = useState(true)

  const play = useCallback((sound: string) => {
    if (!enabled) return

    try {
      if (!audioRef.current) {
        audioRef.current = new Audio()
      }

      // Use a simple beep sound generated via data URI
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      oscillator.frequency.value = sound === 'new-order' ? 800 : 440
      oscillator.type = 'sine'

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)

      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.5)
    } catch (error) {
      console.warn('Could not play sound:', error)
    }
  }, [enabled])

  const toggle = useCallback(() => setEnabled(prev => !prev), [])

  return { play, enabled, toggle }
}