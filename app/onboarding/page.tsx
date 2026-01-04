"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Progress } from "@/components/ui/progress"

const TOTAL_STEPS = 6

export default function OnboardingPage() {
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    relationshipStatus: "",
    addictionDuration: "",
    motivation: "",
    biggestChallenge: "",
    streakGoal: "30",
  })

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) throw new Error("No user found")

      const { error: profileError } = await supabase.from("profiles").upsert({
        id: user.id,
        email: user.email,
        full_name: formData.fullName,
        age: Number.parseInt(formData.age),
        relationship_status: formData.relationshipStatus,
        addiction_duration: formData.addictionDuration,
        motivation: formData.motivation,
        biggest_challenge: formData.biggestChallenge,
        streak_goal: Number.parseInt(formData.streakGoal),
      })

      if (profileError) throw profileError

      // Create initial routines
      const defaultRoutines = [
        {
          user_id: user.id,
          title: "Brain training",
          description: "Learn to redirect unhelpful thought patterns",
          icon: "brain",
          color: "pink",
        },
        {
          user_id: user.id,
          title: "Meditation",
          description: "Practice mindfulness and self-awareness",
          icon: "meditation",
          color: "orange",
        },
      ]

      await supabase.from("routines").insert(defaultRoutines)

      router.push("/dashboard")
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const progress = (step / TOTAL_STEPS) * 100

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-teal-600 to-cyan-700 p-6">
      <div className="w-full max-w-lg">
        <Card className="border-0 shadow-2xl">
          <CardHeader>
            <div className="mb-4">
              <Progress value={progress} className="h-2" />
              <p className="text-sm text-muted-foreground mt-2">
                Step {step} of {TOTAL_STEPS}
              </p>
            </div>
            <CardTitle className="text-2xl">
              {step === 1 && "Let's get to know you"}
              {step === 2 && "Tell us about yourself"}
              {step === 3 && "Your situation"}
              {step === 4 && "What motivates you?"}
              {step === 5 && "What's your biggest challenge?"}
              {step === 6 && "Set your goal"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "This information helps us personalize your journey"}
              {step === 2 && "Help us understand your background"}
              {step === 3 && "Understanding your context helps us support you better"}
              {step === 4 && "Your why is important for staying committed"}
              {step === 5 && "Identifying challenges helps us provide better support"}
              {step === 6 && "Setting a target gives you something to work towards"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="fullName">What should we call you?</Label>
                    <Input
                      id="fullName"
                      placeholder="Your name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="age">How old are you?</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="Age"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <Label>What's your relationship status?</Label>
                  <RadioGroup
                    value={formData.relationshipStatus}
                    onValueChange={(value) => setFormData({ ...formData, relationshipStatus: value })}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="single" id="single" />
                      <Label htmlFor="single">Single</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="dating" id="dating" />
                      <Label htmlFor="dating">Dating</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="relationship" id="relationship" />
                      <Label htmlFor="relationship">In a relationship</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="married" id="married" />
                      <Label htmlFor="married">Married</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="prefer-not" id="prefer-not" />
                      <Label htmlFor="prefer-not">Prefer not to say</Label>
                    </div>
                  </RadioGroup>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <Label>How long have you been struggling?</Label>
                  <RadioGroup
                    value={formData.addictionDuration}
                    onValueChange={(value) => setFormData({ ...formData, addictionDuration: value })}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="less-1" id="less-1" />
                      <Label htmlFor="less-1">Less than a year</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1-3" id="1-3" />
                      <Label htmlFor="1-3">1-3 years</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="3-5" id="3-5" />
                      <Label htmlFor="3-5">3-5 years</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="5-10" id="5-10" />
                      <Label htmlFor="5-10">5-10 years</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="10+" id="10+" />
                      <Label htmlFor="10+">More than 10 years</Label>
                    </div>
                  </RadioGroup>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <Label htmlFor="motivation">What motivates you to change?</Label>
                  <Textarea
                    id="motivation"
                    placeholder="Share your reason for starting this journey..."
                    rows={6}
                    value={formData.motivation}
                    onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                  />
                  <p className="text-sm text-muted-foreground">
                    This will help remind you why you started when things get tough
                  </p>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-4">
                  <Label htmlFor="challenge">What's your biggest challenge in recovery?</Label>
                  <Textarea
                    id="challenge"
                    placeholder="Describe what makes it difficult for you..."
                    rows={6}
                    value={formData.biggestChallenge}
                    onChange={(e) => setFormData({ ...formData, biggestChallenge: e.target.value })}
                  />
                  <p className="text-sm text-muted-foreground">
                    Understanding your challenges helps us provide better support
                  </p>
                </div>
              )}

              {step === 6 && (
                <div className="space-y-4">
                  <Label>What's your initial streak goal?</Label>
                  <RadioGroup
                    value={formData.streakGoal}
                    onValueChange={(value) => setFormData({ ...formData, streakGoal: value })}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="7" id="7-days" />
                      <Label htmlFor="7-days">7 days</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="14" id="14-days" />
                      <Label htmlFor="14-days">14 days</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="30" id="30-days" />
                      <Label htmlFor="30-days">30 days</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="90" id="90-days" />
                      <Label htmlFor="90-days">90 days (recommended)</Label>
                    </div>
                  </RadioGroup>
                  <p className="text-sm text-muted-foreground">You can adjust this later in your settings</p>
                </div>
              )}

              {error && <p className="text-sm text-red-500 bg-red-50 p-2 rounded">{error}</p>}

              <div className="flex gap-4 pt-4">
                {step > 1 && (
                  <Button variant="outline" onClick={handleBack} className="flex-1 bg-transparent">
                    Back
                  </Button>
                )}
                {step < TOTAL_STEPS ? (
                  <Button onClick={handleNext} className="flex-1 bg-teal-600 hover:bg-teal-700">
                    Next
                  </Button>
                ) : (
                  <Button onClick={handleSubmit} className="flex-1 bg-teal-600 hover:bg-teal-700" disabled={isLoading}>
                    {isLoading ? "Creating your profile..." : "Complete Setup"}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
