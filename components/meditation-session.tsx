"use client"

import React from "react"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Play, Pause, RotateCcw, Volume2, VolumeX, Cloud, Waves, Music } from "lucide-react"
import type { Profile } from "@/lib/types"
import { createClient } from "@/lib/supabase/client"

interface MeditationSessionProps {
  onBack: () => void
  profile: Profile | null
}

type MeditationPhase = "inhale" | "hold" | "exhale" | "rest"
type SoundMode = "rain" | "nature" | "tones"

export function MeditationSession({ onBack, profile }: MeditationSessionProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [phase, setPhase] = useState<MeditationPhase>("inhale")
  const [cycleCount, setCycleCount] = useState(0)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [soundMode, setSoundMode] = useState<SoundMode>("rain")
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)

  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorRef = useRef<OscillatorNode | null>(null)
  const gainNodeRef = useRef<GainNode | null>(null)
  const rainNoiseRef = useRef<AudioBufferSourceNode | null>(null)
  const rainGainRef = useRef<GainNode | null>(null)
  const natureOscillatorsRef = useRef<OscillatorNode[]>([])
  const natureGainsRef = useRef<GainNode[]>([])
  const rainFilterRef = useRef<BiquadFilterNode | null>(null)

  const phaseDurations = {
    inhale: 4,
    hold: 4,
    exhale: 6,
    rest: 2,
  }

  const phaseMessages = {
    inhale: "Breathe in slowly...",
    hold: "Hold your breath...",
    exhale: "Breathe out gently...",
    rest: "Rest...",
  }

  const phaseColors = {
    inhale: "from-cyan-400 to-blue-500",
    hold: "from-blue-500 to-purple-500",
    exhale: "from-purple-500 to-pink-500",
    rest: "from-pink-500 to-rose-400",
  }

  const soundModeIcons = {
    rain: Cloud,
    nature: Waves,
    tones: Music,
  }

  const soundModeLabels = {
    rain: "Rain",
    nature: "Nature",
    tones: "Tones",
  }

  const minSwipeDistance = 50

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe || isRightSwipe) {
      const modes: SoundMode[] = ["rain", "nature", "tones"]
      const currentIndex = modes.indexOf(soundMode)
      let nextIndex = currentIndex

      if (isLeftSwipe) {
        nextIndex = (currentIndex + 1) % modes.length
      } else if (isRightSwipe) {
        nextIndex = (currentIndex - 1 + modes.length) % modes.length
      }

      setSoundMode(modes[nextIndex])
    }
  }

  useEffect(() => {
    if (typeof window !== "undefined") {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    }

    return () => {
      stopAllSounds()
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [])

  const createRainSound = () => {
    if (!audioContextRef.current) return

    const ctx = audioContextRef.current
    const bufferSize = ctx.sampleRate * 2
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const output = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1
    }

    rainFilterRef.current = ctx.createBiquadFilter()
    rainFilterRef.current.type = "lowpass"
    rainFilterRef.current.frequency.value = 2000
    rainFilterRef.current.Q.value = 0.5

    rainNoiseRef.current = ctx.createBufferSource()
    rainNoiseRef.current.buffer = buffer
    rainNoiseRef.current.loop = true

    rainGainRef.current = ctx.createGain()
    rainGainRef.current.gain.setValueAtTime(0, ctx.currentTime)

    rainNoiseRef.current.connect(rainFilterRef.current)
    rainFilterRef.current.connect(rainGainRef.current)
    rainGainRef.current.connect(ctx.destination)
    rainNoiseRef.current.start(0)
  }

  const createNatureSounds = () => {
    if (!audioContextRef.current) return

    const ctx = audioContextRef.current

    natureOscillatorsRef.current = []
    natureGainsRef.current = []

    const birdFreqs = [1200, 1400, 1600, 1800]
    birdFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const lfo = ctx.createOscillator()
      const lfoGain = ctx.createGain()

      osc.type = "sine"
      osc.frequency.value = freq

      lfo.frequency.value = 4 + Math.random() * 2
      lfoGain.gain.value = 10

      lfo.connect(lfoGain)
      lfoGain.connect(osc.frequency)

      gain.gain.setValueAtTime(0, ctx.currentTime)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(0)
      lfo.start(0)

      natureOscillatorsRef.current.push(osc)
      natureGainsRef.current.push(gain)
    })

    const windFreqs = [80, 120, 180]
    windFreqs.forEach((freq) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = "sine"
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0, ctx.currentTime)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(0)

      natureOscillatorsRef.current.push(osc)
      natureGainsRef.current.push(gain)
    })
  }

  const stopAllSounds = () => {
    if (rainNoiseRef.current) {
      rainNoiseRef.current.stop()
      rainNoiseRef.current.disconnect()
      rainNoiseRef.current = null
    }

    natureOscillatorsRef.current.forEach((osc) => {
      osc.stop()
      osc.disconnect()
    })
    natureOscillatorsRef.current = []
    natureGainsRef.current = []

    if (oscillatorRef.current) {
      oscillatorRef.current.stop()
      oscillatorRef.current.disconnect()
      oscillatorRef.current = null
    }
  }

  const modulateRainForPhase = (currentPhase: MeditationPhase) => {
    if (!audioContextRef.current || !rainGainRef.current || !rainFilterRef.current) return

    const ctx = audioContextRef.current
    const now = ctx.currentTime
    const duration = phaseDurations[currentPhase]

    if (currentPhase === "inhale") {
      rainGainRef.current.gain.cancelScheduledValues(now)
      rainGainRef.current.gain.setValueAtTime(rainGainRef.current.gain.value, now)
      rainGainRef.current.gain.linearRampToValueAtTime(0.12, now + duration)

      rainFilterRef.current.frequency.cancelScheduledValues(now)
      rainFilterRef.current.frequency.setValueAtTime(rainFilterRef.current.frequency.value, now)
      rainFilterRef.current.frequency.linearRampToValueAtTime(3000, now + duration)
    } else if (currentPhase === "hold") {
      rainGainRef.current.gain.cancelScheduledValues(now)
      rainGainRef.current.gain.setValueAtTime(rainGainRef.current.gain.value, now)
      rainGainRef.current.gain.linearRampToValueAtTime(0.11, now + 0.5)

      rainFilterRef.current.frequency.cancelScheduledValues(now)
      rainFilterRef.current.frequency.setValueAtTime(rainFilterRef.current.frequency.value, now)
      rainFilterRef.current.frequency.linearRampToValueAtTime(2500, now + 0.5)
    } else if (currentPhase === "exhale") {
      rainGainRef.current.gain.cancelScheduledValues(now)
      rainGainRef.current.gain.setValueAtTime(rainGainRef.current.gain.value, now)
      rainGainRef.current.gain.linearRampToValueAtTime(0.06, now + duration)

      rainFilterRef.current.frequency.cancelScheduledValues(now)
      rainFilterRef.current.frequency.setValueAtTime(rainFilterRef.current.frequency.value, now)
      rainFilterRef.current.frequency.linearRampToValueAtTime(1500, now + duration)
    } else {
      rainGainRef.current.gain.cancelScheduledValues(now)
      rainGainRef.current.gain.setValueAtTime(rainGainRef.current.gain.value, now)
      rainGainRef.current.gain.linearRampToValueAtTime(0.05, now + duration)

      rainFilterRef.current.frequency.cancelScheduledValues(now)
      rainFilterRef.current.frequency.setValueAtTime(rainFilterRef.current.frequency.value, now)
      rainFilterRef.current.frequency.linearRampToValueAtTime(1200, now + duration)
    }
  }

  const modulateNatureForPhase = (currentPhase: MeditationPhase) => {
    if (!audioContextRef.current || natureGainsRef.current.length === 0) return

    const ctx = audioContextRef.current
    const now = ctx.currentTime
    const duration = phaseDurations[currentPhase]

    natureGainsRef.current.forEach((gain, idx) => {
      const isBird = idx < 4

      if (currentPhase === "inhale") {
        const targetGain = isBird ? 0.025 : 0.035
        gain.gain.cancelScheduledValues(now)
        gain.gain.setValueAtTime(gain.gain.value, now)
        gain.gain.linearRampToValueAtTime(targetGain, now + duration)
      } else if (currentPhase === "hold") {
        const targetGain = isBird ? 0.02 : 0.03
        gain.gain.cancelScheduledValues(now)
        gain.gain.setValueAtTime(gain.gain.value, now)
        gain.gain.linearRampToValueAtTime(targetGain, now + 0.5)
      } else if (currentPhase === "exhale") {
        const targetGain = isBird ? 0.012 : 0.02
        gain.gain.cancelScheduledValues(now)
        gain.gain.setValueAtTime(gain.gain.value, now)
        gain.gain.linearRampToValueAtTime(targetGain, now + duration)
      } else {
        const targetGain = isBird ? 0.008 : 0.015
        gain.gain.cancelScheduledValues(now)
        gain.gain.setValueAtTime(gain.gain.value, now)
        gain.gain.linearRampToValueAtTime(targetGain, now + duration)
      }
    })
  }

  useEffect(() => {
    if (!isPlaying || !soundEnabled) return

    stopAllSounds()

    if (soundMode === "rain") {
      createRainSound()
      if (rainGainRef.current && audioContextRef.current) {
        const now = audioContextRef.current.currentTime
        rainGainRef.current.gain.linearRampToValueAtTime(0.08, now + 2)
      }
    } else if (soundMode === "nature") {
      createNatureSounds()
      natureGainsRef.current.forEach((gain, idx) => {
        if (audioContextRef.current) {
          const now = audioContextRef.current.currentTime
          const delay = Math.random() * 3
          gain.gain.setValueAtTime(0, now + delay)
          gain.gain.linearRampToValueAtTime(idx < 4 ? 0.015 : 0.025, now + delay + 2)
        }
      })
    }

    return () => {
      if (soundMode !== "tones") {
        stopAllSounds()
      }
    }
  }, [soundMode, isPlaying, soundEnabled])

  const playBreathSound = (currentPhase: MeditationPhase) => {
    if (!audioContextRef.current || !soundEnabled || soundMode !== "tones") return

    const ctx = audioContextRef.current
    const now = ctx.currentTime

    if (oscillatorRef.current) {
      oscillatorRef.current.stop()
      oscillatorRef.current.disconnect()
    }

    oscillatorRef.current = ctx.createOscillator()
    gainNodeRef.current = ctx.createGain()

    oscillatorRef.current.connect(gainNodeRef.current)
    gainNodeRef.current.connect(ctx.destination)

    if (currentPhase === "inhale") {
      oscillatorRef.current.type = "sine"
      oscillatorRef.current.frequency.setValueAtTime(200, now)
      oscillatorRef.current.frequency.exponentialRampToValueAtTime(300, now + phaseDurations.inhale)
      gainNodeRef.current.gain.setValueAtTime(0, now)
      gainNodeRef.current.gain.linearRampToValueAtTime(0.04, now + 0.3)
      gainNodeRef.current.gain.linearRampToValueAtTime(0, now + phaseDurations.inhale)
    } else if (currentPhase === "hold") {
      oscillatorRef.current.type = "sine"
      oscillatorRef.current.frequency.setValueAtTime(300, now)
      gainNodeRef.current.gain.setValueAtTime(0, now)
      gainNodeRef.current.gain.linearRampToValueAtTime(0.03, now + 0.3)
      gainNodeRef.current.gain.setValueAtTime(0.03, now + phaseDurations.hold - 0.3)
      gainNodeRef.current.gain.linearRampToValueAtTime(0, now + phaseDurations.hold)
    } else if (currentPhase === "exhale") {
      oscillatorRef.current.type = "sine"
      oscillatorRef.current.frequency.setValueAtTime(300, now)
      oscillatorRef.current.frequency.exponentialRampToValueAtTime(200, now + phaseDurations.exhale)
      gainNodeRef.current.gain.setValueAtTime(0, now)
      gainNodeRef.current.gain.linearRampToValueAtTime(0.05, now + 0.3)
      gainNodeRef.current.gain.linearRampToValueAtTime(0, now + phaseDurations.exhale)
    } else {
      oscillatorRef.current.type = "sine"
      oscillatorRef.current.frequency.setValueAtTime(250, now)
      gainNodeRef.current.gain.setValueAtTime(0, now)
      gainNodeRef.current.gain.linearRampToValueAtTime(0.02, now + 0.2)
      gainNodeRef.current.gain.linearRampToValueAtTime(0, now + phaseDurations.rest)
    }

    oscillatorRef.current.start(now)
    oscillatorRef.current.stop(now + phaseDurations[currentPhase])
  }

  useEffect(() => {
    if (isPlaying && soundMode === "tones") {
      playBreathSound(phase)
    } else if (isPlaying && soundMode === "rain" && rainGainRef.current) {
      modulateRainForPhase(phase)
    } else if (isPlaying && soundMode === "nature" && natureGainsRef.current.length > 0) {
      modulateNatureForPhase(phase)
    }
  }, [phase, isPlaying, soundEnabled, soundMode])

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    let phaseTimer: NodeJS.Timeout | null = null

    if (isPlaying) {
      interval = setInterval(() => {
        setTimeElapsed((prev) => prev + 1)
      }, 1000)

      const duration = phaseDurations[phase]
      phaseTimer = setTimeout(() => {
        moveToNextPhase()
      }, duration * 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
      if (phaseTimer) clearTimeout(phaseTimer)
    }
  }, [isPlaying, phase])

  const moveToNextPhase = () => {
    const phases: MeditationPhase[] = ["inhale", "hold", "exhale", "rest"]
    const currentIndex = phases.indexOf(phase)
    const nextIndex = (currentIndex + 1) % phases.length

    if (nextIndex === 0) {
      setCycleCount((prev) => prev + 1)
    }

    setPhase(phases[nextIndex])
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleReset = () => {
    setIsPlaying(false)
    setPhase("inhale")
    setCycleCount(0)
    setTimeElapsed(0)
    stopAllSounds()
  }

  const handleComplete = async () => {
    setIsPlaying(false)
    stopAllSounds()

    if (profile?.id && profile.id !== "admin") {
      const supabase = createClient()
      await supabase.from("routines").insert({
        user_id: profile.id,
        routine_type: "meditation",
        duration_minutes: Math.round(timeElapsed / 60),
        completed_at: new Date().toISOString(),
      })
    }

    onBack()
  }

  const scale = phase === "inhale" ? 1.3 : phase === "exhale" ? 0.7 : 1

  const SoundIcon = soundModeIcons[soundMode]

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-orange-600 via-amber-600 to-yellow-600 p-4 pb-24"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between text-white mb-8">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-white/20">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="text-white hover:bg-white/20"
            >
              {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </Button>
            <div className="text-right">
              <div className="text-2xl font-bold">
                {Math.floor(timeElapsed / 60)}:{(timeElapsed % 60).toString().padStart(2, "0")}
              </div>
              <div className="text-xs text-orange-200">{cycleCount} cycles</div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <Card className="bg-white/95 backdrop-blur border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <SoundIcon className="h-5 w-5 text-amber-600" />
                  <div>
                    <div className="font-semibold text-sm">Sound: {soundModeLabels[soundMode]}</div>
                    <div className="text-xs text-muted-foreground">Swipe left/right to change</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {(["rain", "nature", "tones"] as SoundMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setSoundMode(mode)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        soundMode === mode
                          ? "bg-amber-500 text-white scale-110"
                          : "bg-amber-100 text-amber-600 hover:bg-amber-200"
                      }`}
                    >
                      {React.createElement(soundModeIcons[mode], { className: "h-5 w-5" })}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="relative mb-12">
          <div className="w-80 h-80 mx-auto relative">
            <div
              className={`absolute inset-0 rounded-full bg-gradient-to-br ${phaseColors[phase]} opacity-20 animate-pulse`}
            />
            <div
              className={`absolute inset-4 rounded-full bg-gradient-to-br ${phaseColors[phase]} opacity-30 animate-pulse`}
              style={{ animationDelay: "0.5s" }}
            />

            <div
              className={`absolute inset-8 rounded-full bg-gradient-to-br ${phaseColors[phase]} shadow-2xl transition-transform duration-[4000ms] ease-in-out flex items-center justify-center`}
              style={{ transform: `scale(${scale})` }}
            >
              <div className="text-center text-white">
                <div className="text-xl font-semibold mb-2">{phaseMessages[phase]}</div>
                <div className="text-5xl font-bold">{phaseDurations[phase]}</div>
              </div>
            </div>
          </div>
        </div>

        <Card className="bg-white/95 backdrop-blur border-0 shadow-2xl mb-6">
          <CardContent className="p-6 text-center">
            <h3 className="font-semibold text-lg mb-2">Box Breathing (4-4-6-2)</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This technique helps reduce stress, improve focus, and calm the nervous system. Follow the breathing
              circle and enjoy the calming {soundModeLabels[soundMode].toLowerCase()} sounds.
            </p>
          </CardContent>
        </Card>

        <div className="flex gap-3 justify-center">
          <Button
            onClick={handlePlayPause}
            size="lg"
            className="bg-white text-orange-600 hover:bg-white/90 font-semibold px-8"
          >
            {isPlaying ? (
              <>
                <Pause className="mr-2 h-5 w-5" />
                Pause
              </>
            ) : (
              <>
                <Play className="mr-2 h-5 w-5" />
                Start
              </>
            )}
          </Button>
          <Button
            onClick={handleReset}
            size="lg"
            variant="outline"
            className="bg-white/20 text-white border-white/30 hover:bg-white/30"
          >
            <RotateCcw className="mr-2 h-5 w-5" />
            Reset
          </Button>
          {timeElapsed >= 60 && (
            <Button onClick={handleComplete} size="lg" className="bg-emerald-500 text-white hover:bg-emerald-600">
              Complete
            </Button>
          )}
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {["inhale", "hold", "exhale", "rest"].map((p) => (
            <div
              key={p}
              className={`h-2 w-12 rounded-full transition-all ${p === phase ? "bg-white" : "bg-white/30"}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
