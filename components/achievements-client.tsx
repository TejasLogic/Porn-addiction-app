"use client"

import type { Profile, Achievement, ProgressEntry } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Trophy, Target, Heart, Sparkles, Lock } from "lucide-react"
import Link from "next/link"
import { calculateStreak } from "@/lib/streak-utils"
import Image from "next/image"

interface AchievementsClientProps {
  profile: Profile | null
  achievements: Achievement[]
  progressEntries: ProgressEntry[]
}

interface AchievementTemplate {
  id: string
  name: string
  description: string
  icon: string
  color: string
  milestone_days: number
  category: "streak" | "energy" | "control" | "relationships"
}

const achievementTemplates: AchievementTemplate[] = [
  // Streak Achievements
  {
    id: "day-1",
    name: "First Victory",
    description: "Completed your first day",
    icon: "trophy",
    color: "blue",
    milestone_days: 1,
    category: "streak",
  },
  {
    id: "week-1",
    name: "Week Warrior",
    description: "7 days of consistency",
    icon: "trophy",
    color: "teal",
    milestone_days: 7,
    category: "streak",
  },
  {
    id: "week-2",
    name: "Two Weeks Strong",
    description: "14 days of progress",
    icon: "trophy",
    color: "cyan",
    milestone_days: 14,
    category: "streak",
  },
  {
    id: "month-1",
    name: "Month Master",
    description: "30 days clean",
    icon: "trophy",
    color: "purple",
    milestone_days: 30,
    category: "streak",
  },
  {
    id: "month-2",
    name: "Two Month Champion",
    description: "60 days of freedom",
    icon: "trophy",
    color: "indigo",
    milestone_days: 60,
    category: "streak",
  },
  {
    id: "reboot",
    name: "Brain Reboot Complete",
    description: "90 days of rewiring",
    icon: "sparkles",
    color: "emerald",
    milestone_days: 90,
    category: "streak",
  },
  {
    id: "half-year",
    name: "Half Year Hero",
    description: "180 days of transformation",
    icon: "sparkles",
    color: "orange",
    milestone_days: 180,
    category: "streak",
  },
  {
    id: "year",
    name: "Year of Victory",
    description: "365 days of strength",
    icon: "sparkles",
    color: "amber",
    milestone_days: 365,
    category: "streak",
  },

  // Self Control Achievements
  {
    id: "control-master",
    name: "Master self-control",
    description: "Overcome 10 urges",
    icon: "target",
    color: "teal",
    milestone_days: 0,
    category: "control",
  },
  {
    id: "no-guilt",
    name: "No more shame or guilt",
    description: "Complete 30 days",
    icon: "heart",
    color: "purple",
    milestone_days: 30,
    category: "relationships",
  },

  // Energy Achievements
  {
    id: "energy-boost",
    name: "More energy and motivation",
    description: "Report high energy for 7 days",
    icon: "sparkles",
    color: "orange",
    milestone_days: 7,
    category: "energy",
  },

  // Relationship Achievements
  {
    id: "relationships",
    name: "Improved sex and relationships",
    description: "Complete 60 days",
    icon: "heart",
    color: "rose",
    milestone_days: 60,
    category: "relationships",
  },
]

export function AchievementsClient({ profile, achievements, progressEntries }: AchievementsClientProps) {
  const currentStreak = calculateStreak(progressEntries)
  const earnedAchievementIds = new Set(achievements.map((a) => a.achievement_name))

  const categorizedAchievements = {
    streak: achievementTemplates.filter((a) => a.category === "streak"),
    control: achievementTemplates.filter((a) => a.category === "control"),
    energy: achievementTemplates.filter((a) => a.category === "energy"),
    relationships: achievementTemplates.filter((a) => a.category === "relationships"),
  }

  const isAchievementEarned = (template: AchievementTemplate) => {
    return earnedAchievementIds.has(template.name) || currentStreak >= template.milestone_days
  }

  const getIconComponent = (icon: string) => {
    switch (icon) {
      case "trophy":
        return Trophy
      case "target":
        return Target
      case "heart":
        return Heart
      case "sparkles":
        return Sparkles
      default:
        return Trophy
    }
  }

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
              <h1 className="text-3xl font-bold">Turn shame to strength</h1>
              <p className="text-teal-100 mt-1">Your journey milestones</p>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/screenshot-2026-01-03-20-37-10-741-com.jpg"
              alt="Achievements"
              fill
              className="object-cover"
            />
          </div>

          {/* Progress Summary */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-50 to-orange-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-4xl font-bold text-amber-900">{achievements.length}</div>
                  <div className="text-amber-700">Achievements Earned</div>
                </div>
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                  <Trophy className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Streak Achievements */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-teal-600" />
                Streak Milestones
              </CardTitle>
              <CardDescription>Achievements for consistency</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {categorizedAchievements.streak.map((template) => {
                  const earned = isAchievementEarned(template)
                  const Icon = getIconComponent(template.icon)

                  return (
                    <div
                      key={template.id}
                      className={`relative p-4 rounded-lg border-2 transition-all ${
                        earned
                          ? "bg-gradient-to-r from-teal-50 to-emerald-50 border-teal-300"
                          : "bg-slate-50 border-slate-200 opacity-60"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-md ${
                            earned ? "bg-gradient-to-br from-teal-400 to-emerald-500" : "bg-slate-300"
                          }`}
                        >
                          {earned ? (
                            <Icon className="h-7 w-7 text-white" />
                          ) : (
                            <Lock className="h-7 w-7 text-slate-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-lg">{template.name}</div>
                          <div className="text-sm text-muted-foreground mb-2">{template.description}</div>
                          {template.milestone_days > 0 && (
                            <Badge className={earned ? "bg-teal-500 text-white" : "bg-slate-400 text-white"}>
                              {template.milestone_days} {template.milestone_days === 1 ? "day" : "days"}
                            </Badge>
                          )}
                        </div>
                        {!earned && currentStreak < template.milestone_days && (
                          <div className="text-sm text-muted-foreground">
                            {template.milestone_days - currentStreak} days to go
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Self-Control Achievements */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-teal-600" />
                Master self-control
              </CardTitle>
              <CardDescription>Build discipline and willpower</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {categorizedAchievements.control.map((template) => {
                  const earned = isAchievementEarned(template)
                  const Icon = getIconComponent(template.icon)

                  return (
                    <div
                      key={template.id}
                      className={`p-4 rounded-lg border-2 ${
                        earned
                          ? "bg-gradient-to-r from-teal-50 to-cyan-50 border-teal-300"
                          : "bg-slate-50 border-slate-200 opacity-60"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            earned ? "bg-gradient-to-br from-teal-400 to-cyan-500" : "bg-slate-300"
                          }`}
                        >
                          {earned ? (
                            <Icon className="h-6 w-6 text-white" />
                          ) : (
                            <Lock className="h-6 w-6 text-slate-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold">{template.name}</div>
                          <div className="text-sm text-muted-foreground">{template.description}</div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Energy & Motivation */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-orange-600" />
                More energy and motivation
              </CardTitle>
              <CardDescription>Feel the positive changes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {categorizedAchievements.energy.map((template) => {
                  const earned = isAchievementEarned(template)
                  const Icon = getIconComponent(template.icon)

                  return (
                    <div
                      key={template.id}
                      className={`p-4 rounded-lg border-2 ${
                        earned
                          ? "bg-gradient-to-r from-orange-50 to-amber-50 border-orange-300"
                          : "bg-slate-50 border-slate-200 opacity-60"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            earned ? "bg-gradient-to-br from-orange-400 to-amber-500" : "bg-slate-300"
                          }`}
                        >
                          {earned ? (
                            <Icon className="h-6 w-6 text-white" />
                          ) : (
                            <Lock className="h-6 w-6 text-slate-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold">{template.name}</div>
                          <div className="text-sm text-muted-foreground">{template.description}</div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Relationships */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-rose-600" />
                Improved sex and relationships
              </CardTitle>
              <CardDescription>Build healthier connections</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {categorizedAchievements.relationships.map((template) => {
                  const earned = isAchievementEarned(template)
                  const Icon = getIconComponent(template.icon)

                  return (
                    <div
                      key={template.id}
                      className={`p-4 rounded-lg border-2 ${
                        earned
                          ? "bg-gradient-to-r from-rose-50 to-pink-50 border-rose-300"
                          : "bg-slate-50 border-slate-200 opacity-60"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            earned ? "bg-gradient-to-br from-rose-400 to-pink-500" : "bg-slate-300"
                          }`}
                        >
                          {earned ? (
                            <Icon className="h-6 w-6 text-white" />
                          ) : (
                            <Lock className="h-6 w-6 text-slate-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold">{template.name}</div>
                          <div className="text-sm text-muted-foreground">{template.description}</div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
