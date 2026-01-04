"use client"

import type { Profile } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Brain, Play, CheckCircle2, Lock } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface RewiringClientProps {
  profile: Profile | null
}

interface RewiringModule {
  id: string
  title: string
  description: string
  duration: string
  completed: boolean
  locked: boolean
  color: string
}

const rewiringModules: RewiringModule[] = [
  {
    id: "dopamine",
    title: "Dopamine control",
    description: "Learn to redirect unhelpful thought patterns",
    duration: "8 min",
    completed: false,
    locked: false,
    color: "orange",
  },
  {
    id: "thought-balance",
    title: "Thought balancing",
    description: "Understand how your brain creates habits",
    duration: "12 min",
    completed: false,
    locked: false,
    color: "purple",
  },
  {
    id: "path-choice",
    title: "Choose your path",
    description: "Make conscious decisions about your future",
    duration: "10 min",
    completed: false,
    locked: false,
    color: "teal",
  },
  {
    id: "brain-science",
    title: "Brain rewiring science",
    description: "The neuroscience of recovery",
    duration: "15 min",
    completed: false,
    locked: true,
    color: "blue",
  },
  {
    id: "deep-breathing",
    title: "Deep breathing",
    description: "Techniques to manage stress and urges",
    duration: "6 min",
    completed: false,
    locked: true,
    color: "indigo",
  },
  {
    id: "self-control",
    title: "Improved self-control",
    description: "Build discipline and willpower",
    duration: "10 min",
    completed: false,
    locked: true,
    color: "amber",
  },
]

export function RewiringClient({ profile }: RewiringClientProps) {
  const completedCount = rewiringModules.filter((m) => m.completed).length
  const totalCount = rewiringModules.length
  const progressPercentage = (completedCount / totalCount) * 100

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
              <h1 className="text-3xl font-bold">Rewire your brain</h1>
              <p className="text-teal-100 mt-1">Learn how to transform your mind</p>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/screenshot-2026-01-03-20-36-59-158-com.jpg"
              alt="Rewire your brain"
              fill
              className="object-cover"
            />
          </div>

          {/* Progress Card */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Your Progress</CardTitle>
              <CardDescription>
                {completedCount} of {totalCount} modules completed
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Progress value={progressPercentage} className="h-3 mb-2" />
              <div className="text-sm text-muted-foreground text-right">{Math.round(progressPercentage)}% complete</div>
            </CardContent>
          </Card>

          {/* Morning Routine Banner */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-lg">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-lg text-purple-900">Morning Routine</div>
                  <div className="text-sm text-purple-700">Start your day with positive habits</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rewiring Modules */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Rewiring Modules</CardTitle>
              <CardDescription>Educational content to help you understand and overcome addiction</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {rewiringModules.map((module) => (
                <div
                  key={module.id}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    module.locked
                      ? "bg-slate-50 border-slate-200 opacity-60"
                      : module.completed
                        ? "bg-emerald-50 border-emerald-300"
                        : "bg-white border-slate-200 hover:border-teal-300 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-16 h-16 rounded-lg flex items-center justify-center shadow-sm ${
                        module.color === "orange"
                          ? "bg-gradient-to-br from-orange-100 to-amber-100"
                          : module.color === "purple"
                            ? "bg-gradient-to-br from-purple-100 to-pink-100"
                            : module.color === "teal"
                              ? "bg-gradient-to-br from-teal-100 to-cyan-100"
                              : module.color === "blue"
                                ? "bg-gradient-to-br from-blue-100 to-indigo-100"
                                : module.color === "indigo"
                                  ? "bg-gradient-to-br from-indigo-100 to-purple-100"
                                  : "bg-gradient-to-br from-amber-100 to-orange-100"
                      }`}
                    >
                      {module.locked ? (
                        <Lock
                          className={`h-6 w-6 ${
                            module.color === "orange"
                              ? "text-orange-600"
                              : module.color === "purple"
                                ? "text-purple-600"
                                : module.color === "teal"
                                  ? "text-teal-600"
                                  : module.color === "blue"
                                    ? "text-blue-600"
                                    : module.color === "indigo"
                                      ? "text-indigo-600"
                                      : "text-amber-600"
                          }`}
                        />
                      ) : module.completed ? (
                        <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                      ) : (
                        <Play
                          className={`h-6 w-6 ${
                            module.color === "orange"
                              ? "text-orange-600"
                              : module.color === "purple"
                                ? "text-purple-600"
                                : "text-teal-600"
                          }`}
                        />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="font-semibold text-lg">{module.title}</div>
                      <div className="text-sm text-muted-foreground mb-1">{module.description}</div>
                      <div className="text-xs text-muted-foreground">{module.duration}</div>
                    </div>

                    {!module.locked && !module.completed && (
                      <Button className="bg-teal-600 hover:bg-teal-700">Start</Button>
                    )}
                  </div>

                  {module.locked && (
                    <div className="mt-3 text-sm text-muted-foreground">Complete previous modules to unlock</div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
