"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { X, Volume2, VolumeX } from "lucide-react"
import type { Profile } from "@/lib/types"
import { createClient } from "@/lib/supabase/client"

interface BreathingExerciseProps {
  onClose: () => void
  profile: Profile | null
}

type BreathingPhase = "inhale" | "hold" | "exhale" | "rest"

export function BreathingExercise({ onClose, profile }: BreathingExerciseProps) {
  const [phase, setPhase] = useState<BreathingPhase>("inhale")
  const [seconds, setSeconds] = useState(4)
  const [totalSeconds, setTotalSeconds] = useState(0)
  const [sessionComplete, setSessionComplete] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [cycleCount, setCycleCount] = useState(0)

  const audioContextRef = useRef<AudioContext | null>(null)
  const rainNoiseRef = useRef<AudioBufferSourceNode | null>(null)
  const rainGainRef = useRef<GainNode | null>(null)
  const rainFilterRef = useRef<BiquadFilterNode | null>(null)
  const toneOscRef = useRef<OscillatorNode | null>(null)
  const toneGainRef = useRef<GainNode | null>(null)

  const phaseDurations = {
    inhale: 4,
    hold: 7,
    exhale: 8,
    rest: 2,
  }

  const phaseTexts = {
    inhale: "Breathe In",
    hold: "Hold",
    exhale: "Breathe Out",
    rest: "Rest",
  }

  const safetyMessages = [
    "Urges rise and fall",
    "You don't have to act",
    "This will pass",
    "You're safe",
    "Stay present",
  ]

  useEffect(() => {
    if (typeof window !== "undefined") {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      if (soundEnabled) {
        initializeSounds()
      }
    }

    return () => {
      cleanupSounds()
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [])

  useEffect(() => {
    if (soundEnabled && audioContextRef.current && !rainNoiseRef.current) {
      initializeSounds()
    } else if (!soundEnabled) {
      cleanupSounds()
    }
  }, [soundEnabled])

  const initializeSounds = () => {
    if (!audioContextRef.current) return

    const ctx = audioContextRef.current

    const bufferSize = ctx.sampleRate * 3
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const output = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.3
    }

    rainFilterRef.current = ctx.createBiquadFilter()
    rainFilterRef.current.type = "lowpass"
    rainFilterRef.current.frequency.value = 1500
    rainFilterRef.current.Q.value = 0.3

    rainNoiseRef.current = ctx.createBufferSource()
    rainNoiseRef.current.buffer = buffer
    rainNoiseRef.current.loop = true

    rainGainRef.current = ctx.createGain()
    rainGainRef.current.gain.setValueAtTime(0, ctx.currentTime)

    rainNoiseRef.current.connect(rainFilterRef.current)
    rainFilterRef.current.connect(rainGainRef.current)
    rainGainRef.current.connect(ctx.destination)
    rainNoiseRef.current.start(0)

    rainGainRef.current.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 3)
  }

  const cleanupSounds = () => {
    if (rainNoiseRef.current) {
      try {
        rainNoiseRef.current.stop()
        rainNoiseRef.current.disconnect()
      } catch (e) {}
      rainNoiseRef.current = null
    }
    if (toneOscRef.current) {
      try {
        toneOscRef.current.stop()
        toneOscRef.current.disconnect()
      } catch (e) {}
      toneOscRef.current = null
    }
  }

  const playPhaseSound = (currentPhase: BreathingPhase, duration: number) => {
    if (!audioContextRef.current || !soundEnabled) return

    const ctx = audioContextRef.current
    const now = ctx.currentTime

    if (rainGainRef.current && rainFilterRef.current) {
      if (currentPhase === "inhale") {
        rainGainRef.current.gain.cancelScheduledValues(now)
        rainGainRef.current.gain.setValueAtTime(rainGainRef.current.gain.value, now)
        rainGainRef.current.gain.linearRampToValueAtTime(0.12, now + duration)

        rainFilterRef.current.frequency.cancelScheduledValues(now)
        rainFilterRef.current.frequency.setValueAtTime(rainFilterRef.current.frequency.value, now)
        rainFilterRef.current.frequency.linearRampToValueAtTime(2200, now + duration)
      } else if (currentPhase === "hold") {
        rainGainRef.current.gain.cancelScheduledValues(now)
        rainGainRef.current.gain.setValueAtTime(rainGainRef.current.gain.value, now)
        rainGainRef.current.gain.linearRampToValueAtTime(0.1, now + 1)

        rainFilterRef.current.frequency.cancelScheduledValues(now)
        rainFilterRef.current.frequency.setValueAtTime(rainFilterRef.current.frequency.value, now)
        rainFilterRef.current.frequency.linearRampToValueAtTime(1800, now + 1)
      } else if (currentPhase === "exhale") {
        rainGainRef.current.gain.cancelScheduledValues(now)
        rainGainRef.current.gain.setValueAtTime(rainGainRef.current.gain.value, now)
        rainGainRef.current.gain.linearRampToValueAtTime(0.05, now + duration)

        rainFilterRef.current.frequency.cancelScheduledValues(now)
        rainFilterRef.current.frequency.setValueAtTime(rainFilterRef.current.frequency.value, now)
        rainFilterRef.current.frequency.linearRampToValueAtTime(1000, now + duration)
      } else {
        rainGainRef.current.gain.cancelScheduledValues(now)
        rainGainRef.current.gain.setValueAtTime(rainGainRef.current.gain.value, now)
        rainGainRef.current.gain.linearRampToValueAtTime(0.06, now + duration)

        rainFilterRef.current.frequency.cancelScheduledValues(now)
        rainFilterRef.current.frequency.setValueAtTime(rainFilterRef.current.frequency.value, now)
        rainFilterRef.current.frequency.linearRampToValueAtTime(1200, now + duration)
      }
    }

    if (currentPhase === "inhale" || currentPhase === "exhale") {
      if (toneOscRef.current) {
        try {
          toneOscRef.current.stop()
          toneOscRef.current.disconnect()
        } catch (e) {}
      }

      toneOscRef.current = ctx.createOscillator()
      toneGainRef.current = ctx.createGain()

      toneOscRef.current.type = "sine"
      toneOscRef.current.connect(toneGainRef.current)
      toneGainRef.current.connect(ctx.destination)

      if (currentPhase === "inhale") {
        toneOscRef.current.frequency.setValueAtTime(150, now)
        toneOscRef.current.frequency.exponentialRampToValueAtTime(250, now + duration)
        toneGainRef.current.gain.setValueAtTime(0, now)
        toneGainRef.current.gain.linearRampToValueAtTime(0.03, now + 0.2)
        toneGainRef.current.gain.linearRampToValueAtTime(0, now + duration)
      } else {
        toneOscRef.current.frequency.setValueAtTime(250, now)
        toneOscRef.current.frequency.exponentialRampToValueAtTime(150, now + duration)
        toneGainRef.current.gain.setValueAtTime(0, now)
        toneGainRef.current.gain.linearRampToValueAtTime(0.04, now + 0.3)
        toneGainRef.current.gain.linearRampToValueAtTime(0, now + duration)
      }

      toneOscRef.current.start(now)
      toneOscRef.current.stop(now + duration)
    }
  }

  useEffect(() => {
    if (sessionComplete) return

    setSeconds(phaseDurations[phase])

    playPhaseSound(phase, phaseDurations[phase])

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          moveToNextPhase()
          return phaseDurations[phase]
        }
        return prev - 1
      })
    }, 1000)

    const totalTimer = setInterval(() => {
      setTotalSeconds((prev) => prev + 1)
    }, 1000)

    return () => {
      clearInterval(timer)
      clearInterval(totalTimer)
    }
  }, [phase, sessionComplete])

  const moveToNextPhase = () => {
    const phases: BreathingPhase[] = ["inhale", "hold", "exhale", "rest"]
    const currentIndex = phases.indexOf(phase)
    const nextIndex = (currentIndex + 1) % phases.length

    if (nextIndex === 0) {
      const newCount = cycleCount + 1
      setCycleCount(newCount)
      if (totalSeconds >= 180) {
        setSessionComplete(true)
        saveSession()
      }
    }

    setPhase(phases[nextIndex])
  }

  const saveSession = async () => {
    if (profile?.id && profile.id !== "admin") {
      const supabase = createClient()
      await supabase.from("routines").insert({
        user_id: profile.id,
        routine_type: "breathing",
        duration_minutes: Math.round(totalSeconds / 60),
        completed_at: new Date().toISOString(),
      })
    }
  }

  const handleSoundToggle = () => {
    setSoundEnabled(!soundEnabled)
  }

  const getScale = () => {
    if (phase === "inhale") return 1.4
    if (phase === "exhale") return 0.8
    return 1.1
  }

  const getTransitionDuration = () => {
    return `${phaseDurations[phase]}s`
  }

  if (sessionComplete) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-6 z-50">
        <div className="max-w-md text-center space-y-6 animate-in fade-in zoom-in duration-700">
          <div className="text-6xl mb-4">✓</div>
          <h2 className="text-3xl font-bold text-white text-balance">Nice work</h2>
          <p className="text-xl text-cyan-200 text-pretty">Your body is calmer now.</p>
          <p className="text-lg text-cyan-300 text-pretty">Stay present.</p>
          <Button
            onClick={onClose}
            size="lg"
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold px-12 mt-8"
          >
            Return to Recovery
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex flex-col items-center justify-center p-6 z-50">
      <div className="absolute top-6 right-6 flex gap-3">
        <button
          onClick={handleSoundToggle}
          className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        >
          {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        </button>
        <button
          onClick={onClose}
          className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center w-full">
        <div className="relative w-80 h-80 sm:w-96 sm:h-96">
          <div
            className="absolute inset-0 rounded-full bg-cyan-500/10 animate-pulse"
            style={{ animationDuration: "3s" }}
          />
          <div
            className="absolute inset-4 rounded-full bg-cyan-400/10 animate-pulse"
            style={{ animationDuration: "3s", animationDelay: "0.5s" }}
          />

          <div
            className="absolute inset-8 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 shadow-2xl flex items-center justify-center transition-transform ease-in-out"
            style={{
              transform: `scale(${getScale()})`,
              transitionDuration: getTransitionDuration(),
            }}
          >
            <div className="text-center text-white px-6">
              <div className="text-2xl sm:text-3xl font-medium mb-6 text-balance">{phaseTexts[phase]}</div>
              <div className="text-7xl sm:text-8xl font-bold tabular-nums">{seconds}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center space-y-4 mb-8">
        <p className="text-xl sm:text-2xl text-cyan-200 font-medium text-balance">
          {safetyMessages[cycleCount % safetyMessages.length]}
        </p>
        <div className="flex items-center justify-center gap-2">
          {[...Array(Math.min(cycleCount, 10))].map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-cyan-400" />
          ))}
          {cycleCount < 10 &&
            [...Array(10 - cycleCount)].map((_, i) => (
              <div key={`empty-${i}`} className="w-2 h-2 rounded-full bg-white/20" />
            ))}
        </div>
        <p className="text-sm text-cyan-300/60">
          {Math.floor(totalSeconds / 60)}:{(totalSeconds % 60).toString().padStart(2, "0")}
        </p>
      </div>
    </div>
  )
}
