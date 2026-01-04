"use client"

import type { Profile, ProgressEntry, Achievement, Routine } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Brain, Flower2, ArrowRight, Trophy, Target, CheckCircle2, Wind, BookOpen } from "lucide-react"
import { calculateStreak, getDaysRemaining } from "@/lib/streak-utils"
import Image from "next/image"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"
import { BreathingExercise } from "@/components/breathing-exercise"

interface HomeTabProps {
  profile: Profile | null
  progressEntries: ProgressEntry[]
  achievements: Achievement[]
  routines: Routine[]
}

export function HomeTab({ profile, progressEntries, achievements, routines }: HomeTabProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [showBreathingExercise, setShowBreathingExercise] = useState(false)
  const [selectedMood, setSelectedMood] = useState<string | null>(null)

  const currentStreak = calculateStreak(progressEntries)
  const streakGoal = profile?.streak_goal || 30
  const daysRemaining = getDaysRemaining(currentStreak, streakGoal)
  const progressPercentage = Math.min((currentStreak / streakGoal) * 100, 100)

  const handleCheckIn = async () => {
    if (profile?.id === "admin") {
      alert("Demo mode: Check-in disabled for admin user")
      return
    }

    setIsLoading(true)
    const supabase = createClient()

    try {
      const today = new Date().toISOString().split("T")[0]
      const { error } = await supabase.from("progress_entries").upsert({
        user_id: profile?.id,
        entry_date: today,
        status: "success",
      })

      if (error) throw error

      const milestones = [1, 7, 14, 30, 60, 90, 180, 365]
      if (milestones.includes(currentStreak + 1)) {
        await supabase.from("achievements").insert({
          user_id: profile?.id,
          achievement_type: "streak",
          achievement_name: `${currentStreak + 1} Day Streak`,
          milestone_days: currentStreak + 1,
        })
      }

      router.refresh()
    } catch (error) {
      console.error("Error checking in:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleMoodSelect = async (mood: string) => {
    setSelectedMood(mood)
    if (profile?.id && profile?.id !== "admin") {
      const supabase = createClient()
      await supabase.from("progress_entries").insert({
        user_id: profile.id,
        entry_date: new Date().toISOString().split("T")[0],
        mood,
      })
    }
  }

  const todayCheckedIn = progressEntries.some(
    (entry) => entry.entry_date === new Date().toISOString().split("T")[0] && entry.status === "success",
  )

  if (showBreathingExercise) {
    return <BreathingExercise onClose={() => setShowBreathingExercise(false)} profile={profile} />
  }

  return (
    <div className="space-y-6 relative pb-6">
      <button
        onClick={() => setShowBreathingExercise(true)}
        className="fixed top-4 right-4 z-10 w-14 h-14 rounded-full bg-gradient-to-br from-red-500 to-orange-500 shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform active:scale-95"
        aria-label="Start breathing exercise"
      >
        <Wind className="h-7 w-7" />
      </button>

      {/* Header */}
      <div className="text-white">
        <h1 className="text-3xl font-bold">Reboot your brain</h1>
        <p className="text-teal-100 mt-1">Welcome back, {profile?.full_name || "Friend"}</p>
      </div>

      {/* Streak Card */}
      <Card className="bg-gradient-to-br from-slate-700 to-slate-800 border-0 shadow-xl text-white overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <Badge className="bg-orange-500 text-white border-0">
              {currentStreak} {currentStreak === 1 ? "day" : "days"}
            </Badge>
            <Badge className="bg-teal-500 text-white border-0">Goal: {streakGoal} days</Badge>
          </div>

          <div className="relative w-48 h-48 mx-auto my-6">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="96" cy="96" r="88" stroke="rgba(255,255,255,0.2)" strokeWidth="12" fill="none" />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="#10b981"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${(progressPercentage / 100) * 552.92} 552.92`}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl font-bold">{currentStreak}</div>
                <div className="text-sm text-teal-200 mt-1">{currentStreak === 1 ? "Victory" : "Victories"}</div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xl font-semibold mb-1">Goal - {streakGoal} days</p>
            <p className="text-teal-200 text-sm">{daysRemaining} days remaining</p>
          </div>

          {!todayCheckedIn ? (
            <Button
              onClick={handleCheckIn}
              disabled={isLoading}
              className="w-full mt-6 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold py-6 text-lg"
            >
              {isLoading ? "Checking in..." : "Check in for today"}
            </Button>
          ) : (
            <div className="mt-6 bg-emerald-500/20 border border-emerald-500 rounded-lg p-4 flex items-center justify-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Checked in for today</span>
            </div>
          )}
        </CardContent>
      </Card>

      <Card
        className="border-0 shadow-lg hover:shadow-xl transition-all cursor-pointer transform hover:scale-[1.01] rounded-2xl overflow-hidden"
        onClick={() => setShowBreathingExercise(true)}
      >
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-lg animate-pulse">
              <Wind className="h-8 w-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-1">Breathing Exercise</h3>
              <p className="text-muted-foreground">Calm your mind in 2 minutes</p>
            </div>
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-full px-8 shadow-md hover:shadow-lg transition-all"
            >
              Start
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Daily Check-In</CardTitle>
          <CardDescription>How are you feeling today?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-around gap-3">
            {[
              { emoji: "😊", label: "Great", value: "great" },
              { emoji: "😐", label: "Okay", value: "okay" },
              { emoji: "😔", label: "Struggling", value: "struggling" },
            ].map(({ emoji, label, value }) => (
              <button
                key={value}
                onClick={() => handleMoodSelect(value)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${
                  selectedMood === value ? "bg-teal-100 scale-110 shadow-lg" : "hover:bg-slate-50 hover:scale-105"
                }`}
              >
                <span className="text-5xl">{emoji}</span>
                <span className="text-sm font-medium text-muted-foreground">{label}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg rounded-2xl overflow-hidden bg-gradient-to-br from-purple-50 to-pink-50">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-lg">
              <BookOpen className="h-7 w-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold mb-1">Today's Lesson</h3>
              <p className="text-sm text-muted-foreground">Understanding triggers • 5-10 mins</p>
            </div>
            <Button
              variant="outline"
              className="rounded-full px-6 border-purple-300 text-purple-700 hover:bg-purple-100 bg-transparent"
            >
              Continue
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 border-teal-400 shadow-xl rounded-2xl overflow-hidden bg-gradient-to-br from-teal-50 to-cyan-50">
        <CardHeader className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white pb-4">
          <CardTitle className="text-xl flex items-center gap-2">
            <span className="text-2xl">🌅</span>
            Morning Routine
          </CardTitle>
          <CardDescription className="text-teal-100">Start Your Day Right</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 pt-4">
          <Button
            asChild
            className="w-full justify-between p-4 h-auto bg-white hover:bg-teal-50 text-left rounded-xl shadow-sm"
          >
            <Link href="/dashboard/morning-routine">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-pink-400 to-rose-500 shadow-md">
                  <Brain className="text-white h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">Brain training</div>
                  <div className="text-sm text-slate-600">Redirect unhelpful patterns</div>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400" />
            </Link>
          </Button>

          <Button
            asChild
            className="w-full justify-between p-4 h-auto bg-white hover:bg-teal-50 text-left rounded-xl shadow-sm"
          >
            <Link href="/dashboard/morning-routine">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-orange-400 to-amber-500 shadow-md">
                  <Flower2 className="text-white h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">Meditation</div>
                  <div className="text-sm text-slate-600">Practice mindfulness</div>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Achievements Preview */}
      <Card className="border-0 shadow-lg rounded-2xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-500" />
              Recent Achievements
            </CardTitle>
            <Button asChild variant="ghost" size="sm" className="text-teal-600">
              <Link href="/dashboard/achievements">View All</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {achievements.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Target className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>Complete your first day to unlock achievements</p>
            </div>
          ) : (
            <div className="space-y-3">
              {achievements.slice(0, 3).map((achievement) => (
                <div key={achievement.id} className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                    <Trophy className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="font-semibold">{achievement.achievement_name}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(achievement.earned_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Links */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          asChild
          className="h-auto p-4 flex-col items-start bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 text-purple-900 border border-purple-200 rounded-2xl shadow-md"
        >
          <Link href="/dashboard/transform">
            <Image
              src="/images/screenshot-2026-01-03-20-36-56-277-com.jpg"
              alt="Transform"
              width={80}
              height={80}
              className="rounded-lg mb-2"
            />
            <span className="font-semibold">Transform</span>
          </Link>
        </Button>

        <Button
          asChild
          className="h-auto p-4 flex-col items-start bg-gradient-to-br from-teal-50 to-cyan-50 hover:from-teal-100 hover:to-cyan-100 text-teal-900 border border-teal-200 rounded-2xl shadow-md"
        >
          <Link href="/dashboard/filters">
            <Image
              src="/images/screenshot-2026-01-03-20-37-01-507-com.jpg"
              alt="Filters"
              width={80}
              height={80}
              className="rounded-lg mb-2"
            />
            <span className="font-semibold">Block Content</span>
          </Link>
        </Button>
      </div>
    </div>
  )
}
