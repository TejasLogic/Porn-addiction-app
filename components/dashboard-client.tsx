"use client"

import type { Profile, ProgressEntry, Achievement, Routine } from "@/lib/types"
import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HomeTab } from "@/components/tabs/home-tab"
import { StatsTab } from "@/components/tabs/stats-tab"
import { CommunityTab } from "@/components/tabs/community-tab"
import { SettingsTab } from "@/components/tabs/settings-tab"
import { Home, BarChart3, Users, Settings } from "lucide-react"

interface DashboardClientProps {
  profile: Profile | null
  progressEntries: ProgressEntry[]
  achievements: Achievement[]
  routines: Routine[]
}

export function DashboardClient({ profile, progressEntries, achievements, routines }: DashboardClientProps) {
  const [activeTab, setActiveTab] = useState("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 to-cyan-700">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="container mx-auto px-4 py-6 pb-24 max-w-2xl">
          <TabsContent value="home" className="mt-0">
            <HomeTab
              profile={profile}
              progressEntries={progressEntries}
              achievements={achievements}
              routines={routines}
            />
          </TabsContent>

          <TabsContent value="stats" className="mt-0">
            <StatsTab profile={profile} progressEntries={progressEntries} achievements={achievements} />
          </TabsContent>

          <TabsContent value="community" className="mt-0">
            <CommunityTab profile={profile} />
          </TabsContent>

          <TabsContent value="settings" className="mt-0">
            <SettingsTab profile={profile} />
          </TabsContent>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
          <div className="container mx-auto max-w-2xl">
            <TabsList className="grid w-full grid-cols-4 h-16 bg-transparent">
              <TabsTrigger
                value="home"
                className="flex flex-col items-center gap-1 data-[state=active]:text-teal-600 data-[state=active]:bg-teal-50"
              >
                <Home className="h-5 w-5" />
                <span className="text-xs">Home</span>
              </TabsTrigger>
              <TabsTrigger
                value="stats"
                className="flex flex-col items-center gap-1 data-[state=active]:text-teal-600 data-[state=active]:bg-teal-50"
              >
                <BarChart3 className="h-5 w-5" />
                <span className="text-xs">Stats</span>
              </TabsTrigger>
              <TabsTrigger
                value="community"
                className="flex flex-col items-center gap-1 data-[state=active]:text-teal-600 data-[state=active]:bg-teal-50"
              >
                <Users className="h-5 w-5" />
                <span className="text-xs">Community</span>
              </TabsTrigger>
              <TabsTrigger
                value="settings"
                className="flex flex-col items-center gap-1 data-[state=active]:text-teal-600 data-[state=active]:bg-teal-50"
              >
                <Settings className="h-5 w-5" />
                <span className="text-xs">Settings</span>
              </TabsTrigger>
            </TabsList>
          </div>
        </div>
      </Tabs>
    </div>
  )
}
