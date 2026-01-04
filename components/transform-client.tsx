"use client"

import type { Profile, ProgressEntry } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, TrendingUp, Target, Sparkles } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { calculateStreak } from "@/lib/streak-utils"

interface TransformClientProps {
  profile: Profile | null
  progressEntries: ProgressEntry[]
}

export function TransformClient({ profile, progressEntries }: TransformClientProps) {
  const currentStreak = calculateStreak(progressEntries)
  const streakGoal = profile?.streak_goal || 90
  const weeksCompleted = Math.floor(currentStreak / 7)
  const totalWeeks = Math.ceil(streakGoal / 7)

  const rewiringPlan = [
    {
      week: 1,
      title: "Foundation Week",
      description: "Build awareness and identify triggers",
      status: currentStreak >= 7 ? "complete" : currentStreak >= 1 ? "active" : "upcoming",
    },
    {
      week: 2,
      title: "Momentum Building",
      description: "Establish healthy routines",
      status: currentStreak >= 14 ? "complete" : currentStreak >= 8 ? "active" : "upcoming",
    },
    {
      week: 3,
      title: "Challenge Week",
      description: "Face and overcome difficult moments",
      status: currentStreak >= 21 ? "complete" : currentStreak >= 15 ? "active" : "upcoming",
    },
    {
      week: 4,
      title: "Habit Formation",
      description: "New patterns become natural",
      status: currentStreak >= 28 ? "complete" : currentStreak >= 22 ? "active" : "upcoming",
    },
    {
      week: 6,
      title: "Deep Healing",
      description: "Emotional and mental recovery",
      status: currentStreak >= 42 ? "complete" : currentStreak >= 29 ? "active" : "upcoming",
    },
    {
      week: 12,
      title: "Full Rewiring",
      description: "Complete brain transformation",
      status: currentStreak >= 90 ? "complete" : currentStreak >= 43 ? "active" : "upcoming",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 to-cyan-700">
      <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4 text-white">
            <Button asChild variant="ghost" size="icon" className="text-white hover:bg-white/10">
              <Link href="/dashboard">
                <ArrowLeft className="h-6 w-6" />
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Transform your life</h1>
              <p className="text-teal-100 mt-1">Your 12-week rewiring journey</p>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/screenshot-2026-01-03-20-36-56-277-com.jpg"
              alt="Transform your life"
              fill
              className="object-cover"
            />
          </div>

          {/* Progress Overview */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold text-purple-900">
                    Week {weeksCompleted} of {totalWeeks}
                  </div>
                  <div className="text-purple-700">Your rewiring plan</div>
                </div>
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-lg">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                <TrendingUp className="h-5 w-5 text-purple-600" />
                <div className="flex-1">
                  <div className="text-sm font-medium">Current Streak</div>
                  <div className="text-xs text-muted-foreground">{currentStreak} days clean</div>
                </div>
                <Badge className="bg-purple-500 text-white">{Math.round((currentStreak / streakGoal) * 100)}%</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Rewiring Timeline */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-teal-600" />
                Rewiring Plan
              </CardTitle>
              <CardDescription>15 Jan - 22 Apr</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {rewiringPlan.map((phase, index) => (
                <div key={phase.week} className="relative">
                  {index < rewiringPlan.length - 1 && (
                    <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gradient-to-b from-teal-300 to-emerald-300" />
                  )}

                  <div className="flex gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md z-10 ${
                        phase.status === "complete"
                          ? "bg-gradient-to-br from-emerald-400 to-teal-500"
                          : phase.status === "active"
                            ? "bg-gradient-to-br from-cyan-400 to-blue-500"
                            : "bg-slate-300"
                      }`}
                    >
                      <span className="text-white font-bold text-sm">{phase.week}</span>
                    </div>

                    <div className="flex-1 pb-4">
                      <div className="font-semibold text-lg">{phase.title}</div>
                      <div className="text-sm text-muted-foreground mb-2">{phase.description}</div>
                      {phase.status === "complete" && <Badge className="bg-emerald-500 text-white">Complete</Badge>}
                      {phase.status === "active" && <Badge className="bg-cyan-500 text-white">In Progress</Badge>}
                      {phase.status === "upcoming" && <Badge className="bg-slate-400 text-white">Upcoming</Badge>}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Modules Preview */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-indigo-600" />
                Learning Modules
              </CardTitle>
              <CardDescription>Continue your education</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                asChild
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
              >
                <Link href="/dashboard/rewiring">View All Modules</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
