import { Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

/**
 * Trail Whisper — unique ambient “soundscape” synthesizer.
 * Builds soft forest-like tones with Web Audio (no external audio files).
 */
export function TrailWhisper() {
  const [on, setOn] = useState(false)
  const ctxRef = useRef<AudioContext | null>(null)
  const nodesRef = useRef<AudioNode[]>([])

  useEffect(() => {
    return () => {
      nodesRef.current.forEach((node) => {
        try {
          node.disconnect()
        } catch {
          /* ignore */
        }
      })
      void ctxRef.current?.close()
      ctxRef.current = null
      nodesRef.current = []
    }
  }, [])

  const stop = () => {
    nodesRef.current.forEach((node) => {
      try {
        node.disconnect()
      } catch {
        /* ignore */
      }
    })
    nodesRef.current = []
    void ctxRef.current?.suspend()
    setOn(false)
  }

  const start = async () => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return

    const ctx = ctxRef.current ?? new AudioCtx()
    ctxRef.current = ctx
    if (ctx.state === 'suspended') await ctx.resume()

    const master = ctx.createGain()
    master.gain.value = 0.045
    master.connect(ctx.destination)

    const makeTone = (freq: number, type: OscillatorType, gainValue: number) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const filter = ctx.createBiquadFilter()
      osc.type = type
      osc.frequency.value = freq
      filter.type = 'lowpass'
      filter.frequency.value = 900
      gain.gain.value = gainValue
      osc.connect(filter)
      filter.connect(gain)
      gain.connect(master)
      osc.start()
      nodesRef.current.push(osc, gain, filter)
    }

    // Soft layered drones + higher “insect/wing” shimmer
    makeTone(110, 'sine', 0.5)
    makeTone(164.5, 'triangle', 0.22)
    makeTone(220, 'sine', 0.12)
    makeTone(880, 'sine', 0.03)

    // Gentle modulation
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.value = 0.08
    lfoGain.gain.value = 0.01
    lfo.connect(lfoGain)
    lfoGain.connect(master.gain)
    lfo.start()
    nodesRef.current.push(lfo, lfoGain, master)

    setOn(true)
  }

  return (
    <button
      type="button"
      className={`trail-whisper${on ? ' on' : ''}`}
      aria-pressed={on}
      aria-label={on ? 'Stop Trail Whisper soundscape' : 'Start Trail Whisper soundscape'}
      onClick={() => (on ? stop() : void start())}
    >
      {on ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
      <span>{on ? 'Trail Whisper on' : 'Trail Whisper'}</span>
    </button>
  )
}
