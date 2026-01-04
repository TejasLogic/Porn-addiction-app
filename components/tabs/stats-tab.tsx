"use client"

import type { Profile, ProgressEntry, Achievement } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Calendar, TrendingUp, Award } from "lucide-react"
import { calculateStreak, getMonthlyStats } from "@/lib/streak-utils"
import Image from "next/image"

interface StatsTabProps {
  profile: Profile | null
  progressEntries: ProgressEntry[]
  achievements: Achievement[]
}

export function StatsTab({ profile, progressEntries, achievements }: StatsTabProps) {
  const currentStreak = calculateStreak(progressEntries)
  const longestStreak = Math.max(...progressEntries.map((_, index) => calculateStreak(progressEntries.slice(index))), 0)
  const totalSuccessDays = progressEntries.filter((entry) => entry.status === "success").length
  const monthlyStats = getMonthlyStats(progressEntries)
  const brainRewiredPercent = Math.min(Math.round((currentStreak / 90) * 100), 100)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-white">
        <h1 className="text-3xl font-bold">Track your growth</h1>
        <p className="text-teal-100 mt-1">See how far you've come</p>
      </div>

      {/* Hero Image */}
      <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-xl">
        <Image
          src="/images/screenshot-2026-01-03-20-37-06-070-com.jpg"
          alt="Track your growth"
          fill
          className="object-cover"
        />
      </div>

      {/* Brain Progress */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Progress</CardTitle>
          <CardDescription>Your brain is {brainRewiredPercent}% rewired</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Day {currentStreak} of 90</span>
              <span className="font-semibold">{brainRewiredPercent}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full transition-all duration-500"
                style={{ width: `${brainRewiredPercent}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="calendar">Calendar</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-teal-50 rounded-lg">
                  <div className="flex items-center gap-2 text-teal-600 mb-1">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-xs font-medium">Current Streak</span>
                  </div>
                  <div className="text-2xl font-bold">{currentStreak}</div>
                  <div className="text-xs text-muted-foreground">days</div>
                </div>

                <div className="p-4 bg-amber-50 rounded-lg">
                  <div className="flex items-center gap-2 text-amber-600 mb-1">
                    <Award className="h-4 w-4" />
                    <span className="text-xs font-medium">Longest Streak</span>
                  </div>
                  <div className="text-2xl font-bold">{longestStreak}</div>
                  <div className="text-xs text-muted-foreground">days</div>
                </div>

                <div className="p-4 bg-emerald-50 rounded-lg col-span-2">
                  <div className="flex items-center gap-2 text-emerald-600 mb-1">
                    <BarChart3 className="h-4 w-4" />
                    <span className="text-xs font-medium">Total Success Days</span>
                  </div>
                  <div className="text-2xl font-bold">{totalSuccessDays}</div>
                  <div className="text-xs text-muted-foreground">clean days</div>
                </div>
              </div>

              {/* Monthly Chart */}
              <div className="pt-4">
                <h4 className="font-semibold mb-3">Monthly Progress - 2026</h4>
                <div className="flex items-end justify-between gap-2 h-32">
                  {monthlyStats.map((stat, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full bg-teal-500 rounded-t hover:bg-teal-600 transition-colors"
                        style={{ height: `${stat}%` }}
                      />
                      <span className="text-xs text-muted-foreground">{index + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="calendar" className="mt-4">
              <VictoryCalendar progressEntries={progressEntries} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-500" />
            All Achievements
          </CardTitle>
          <CardDescription>Milestones you've reached</CardDescription>
        </CardHeader>
        <CardContent>
          {achievements.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>Complete days to earn achievements</p>
            </div>
          ) : (
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-center gap-3 p-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{achievement.achievement_name}</div>
                    <div className="text-xs text-muted-foreground">
                      Earned {new Date(achievement.earned_at).toLocaleDateString()}
                    </div>
                  </div>
                  <Badge className="bg-amber-500 text-white">
                    {achievement.milestone_days} {achievement.milestone_days === 1 ? "day" : "days"}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function VictoryCalendar({ progressEntries }: { progressEntries: ProgressEntry[] }) {
  const today = new Date()
  const currentMonth = today.getMonth()
  const currentYear = today.getFullYear()

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()

  const successDates = new Set(
    progressEntries
      .filter((entry) => entry.status === "success")
      .map((entry) => new Date(entry.entry_date).toDateString()),
  )

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  return (
    <div>
      <h4 className="font-semibold mb-3 text-center">{monthNames[currentMonth]}</h4>
      <div className="grid grid-cols-7 gap-2">
        {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
          <div key={i} className="text-center text-xs font-medium text-muted-foreground">
            {day}
          </div>
        ))}
        {Array.from({ length: firstDayOfMonth }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1
          const date = new Date(currentYear, currentMonth, day)
          const isSuccess = successDates.has(date.toDateString())
          const isToday = date.toDateString() === today.toDateString()

          return (
            <div
              key={day}
              className={`aspect-square flex items-center justify-center text-sm font-medium rounded-lg ${
                isSuccess
                  ? "bg-teal-500 text-white"
                  : isToday
                    ? "bg-teal-100 text-teal-700 border-2 border-teal-500"
                    : "bg-slate-100 text-slate-400"
              }`}
            >
              {day}
            </div>
          )
        })}
      </div>
    </div>
  )
}
