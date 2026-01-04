"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Sparkles } from "lucide-react"
import Link from "next/link"
import { BrainTraining } from "@/components/brain-training"
import { BreathingExercise } from "@/components/breathing-exercise"
import type { Profile } from "@/lib/types"

interface MorningRoutineClientProps {
  profile: Profile | null
}

type Activity = "wake-up" | "menu" | "brain-training" | "breathing"

export function MorningRoutineClient({ profile }: MorningRoutineClientProps) {
  const [currentActivity, setCurrentActivity] = useState<Activity>("wake-up")
  const [sunPosition, setSunPosition] = useState(0)

  useEffect(() => {
    if (currentActivity === "wake-up") {
      let progress = 0
      const interval = setInterval(() => {
        progress += 2
        setSunPosition(progress)
        if (progress >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setCurrentActivity("menu")
          }, 1000)
        }
      }, 50)
      return () => clearInterval(interval)
    }
  }, [currentActivity])

  if (currentActivity === "wake-up") {
    return (
      <div className="fixed inset-0 bg-gradient-to-b from-orange-300 via-blue-300 to-blue-500 flex flex-col items-center justify-center z-50 transition-all duration-1000">
        <div
          className="text-9xl mb-12 transition-all duration-1000 ease-out"
          style={{
            transform: `translateY(${100 - sunPosition}px)`,
            opacity: sunPosition / 100,
          }}
        >
          🌤️
        </div>
        <p className="text-2xl text-white font-medium text-center px-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          Take a deep breath. You're here.
        </p>
      </div>
    )
  }

  if (currentActivity === "brain-training") {
    return <BrainTraining onBack={() => setCurrentActivity("menu")} profile={profile} />
  }

  if (currentActivity === "breathing") {
    return <BreathingExercise onClose={() => setCurrentActivity("menu")} profile={profile} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 via-cyan-600 to-blue-600 p-4 pb-24">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4 text-white mb-8">
          <Button asChild variant="ghost" size="icon" className="text-white hover:bg-white/20">
            <Link href="/dashboard">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-balance">Morning Routine</h1>
            <p className="text-teal-100">Start your day with intention</p>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur rounded-3xl p-8 text-center shadow-2xl">
          <Sparkles className="h-12 w-12 text-amber-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Good morning, {profile?.full_name || "Friend"}!</h2>
          <p className="text-muted-foreground">Choose an activity to strengthen your mind.</p>
        </div>

        <div
          onClick={() => setCurrentActivity("brain-training")}
          className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-6 border-2 border-pink-200 hover:border-pink-400 cursor-pointer shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02]"
        >
          <div className="flex items-center gap-4 mb-4">
            <div
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center shadow-lg animate-pulse"
              style={{ animationDuration: "3s" }}
            >
              <span className="text-4xl">🧠</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-1">Brain Training</h3>
              <p className="text-muted-foreground">Strengthen focus and control</p>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-medium">Memory Game</span>
            <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-medium">5-10 min</span>
          </div>
        </div>

        <div
          onClick={() => setCurrentActivity("breathing")}
          className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-6 border-2 border-slate-200 hover:border-slate-400 cursor-pointer shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02]"
        >
          <div className="flex items-center gap-4 mb-4">
            <div
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-600 to-blue-700 flex items-center justify-center shadow-lg animate-pulse"
              style={{ animationDuration: "4s" }}
            >
              <span className="text-4xl">🫁</span>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-1">Breathing Exercise</h3>
              <p className="text-muted-foreground">Calm your nervous system</p>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <span className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
              Crisis Support
            </span>
            <span className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">2 min</span>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur rounded-2xl p-6 shadow-lg">
          <h3 className="font-semibold mb-2">Why Morning Routines Matter</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Starting your day with intentional activities helps rewire neural pathways and creates positive momentum.
          </p>
        </div>
      </div>
    </div>
  )
}
