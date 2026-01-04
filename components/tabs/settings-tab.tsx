"use client"

import type { Profile } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Bell, Lock, HelpCircle, LogOut, Filter } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"

interface SettingsTabProps {
  profile: Profile | null
}

export function SettingsTab({ profile }: SettingsTabProps) {
  const router = useRouter()

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <div className="space-y-6">
      <div className="text-white">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-teal-100 mt-1">Manage your account and preferences</p>
      </div>

      {/* Hero Image */}
      <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-xl">
        <Image
          src="/images/screenshot-2026-01-03-20-37-01-507-com.jpg"
          alt="Content filtering"
          fill
          className="object-cover"
        />
      </div>

      {/* Profile Info */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Your personal information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between py-2">
            <span className="text-muted-foreground">Name</span>
            <span className="font-medium">{profile?.full_name || "Not set"}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-muted-foreground">Email</span>
            <span className="font-medium">{profile?.email || "Not set"}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-muted-foreground">Streak Goal</span>
            <span className="font-medium">{profile?.streak_goal || 30} days</span>
          </div>
        </CardContent>
      </Card>

      {/* Content Filtering */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-teal-600" />
            Content Filtering
          </CardTitle>
          <CardDescription>Block websites and keywords</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-full bg-teal-600 hover:bg-teal-700">
            <Link href="/dashboard/filters">Manage Filters</Link>
          </Button>
        </CardContent>
      </Card>

      {/* Settings Options */}
      <Card className="border-0 shadow-lg">
        <CardContent className="pt-6 space-y-2">
          <button className="w-full flex items-center gap-3 p-4 rounded-lg hover:bg-slate-50 transition-colors text-left">
            <Shield className="h-5 w-5 text-teal-600" />
            <div>
              <div className="font-semibold">Privacy & Security</div>
              <div className="text-sm text-muted-foreground">Manage your data and security settings</div>
            </div>
          </button>

          <button className="w-full flex items-center gap-3 p-4 rounded-lg hover:bg-slate-50 transition-colors text-left">
            <Bell className="h-5 w-5 text-teal-600" />
            <div>
              <div className="font-semibold">Notifications</div>
              <div className="text-sm text-muted-foreground">Daily reminders and encouragement</div>
            </div>
          </button>

          <button className="w-full flex items-center gap-3 p-4 rounded-lg hover:bg-slate-50 transition-colors text-left">
            <Lock className="h-5 w-5 text-teal-600" />
            <div>
              <div className="font-semibold">PIN Protection</div>
              <div className="text-sm text-muted-foreground">Add extra security to your app</div>
            </div>
          </button>

          <button className="w-full flex items-center gap-3 p-4 rounded-lg hover:bg-slate-50 transition-colors text-left">
            <HelpCircle className="h-5 w-5 text-teal-600" />
            <div>
              <div className="font-semibold">Help & Support</div>
              <div className="text-sm text-muted-foreground">Get help when you need it</div>
            </div>
          </button>
        </CardContent>
      </Card>

      {/* Sign Out */}
      <Button onClick={handleSignOut} variant="destructive" className="w-full" size="lg">
        <LogOut className="h-4 w-4 mr-2" />
        Sign Out
      </Button>
    </div>
  )
}
