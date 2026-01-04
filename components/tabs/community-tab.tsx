"use client"

import type { Profile } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, MessageCircle, Heart } from "lucide-react"

interface CommunityTabProps {
  profile: Profile | null
}

export function CommunityTab({ profile }: CommunityTabProps) {
  return (
    <div className="space-y-6">
      <div className="text-white">
        <h1 className="text-3xl font-bold">Community</h1>
        <p className="text-teal-100 mt-1">Connect with others on the same journey</p>
      </div>

      <Card className="border-0 shadow-lg">
        <CardContent className="pt-6">
          <div className="text-center py-12">
            <Users className="h-16 w-16 mx-auto mb-4 text-teal-600 opacity-50" />
            <h3 className="text-xl font-semibold mb-2">Community Coming Soon</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              We're building a safe space for you to share your journey, get support, and encourage others.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg bg-gradient-to-br from-teal-50 to-cyan-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-rose-500" />
            Stay Connected
          </CardTitle>
          <CardDescription>Coming features</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
            <MessageCircle className="h-5 w-5 text-teal-600 mt-0.5" />
            <div>
              <div className="font-semibold">Anonymous Forum</div>
              <div className="text-sm text-muted-foreground">Share experiences without revealing your identity</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
            <Users className="h-5 w-5 text-teal-600 mt-0.5" />
            <div>
              <div className="font-semibold">Accountability Partners</div>
              <div className="text-sm text-muted-foreground">Find someone to check in with daily</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
            <Heart className="h-5 w-5 text-teal-600 mt-0.5" />
            <div>
              <div className="font-semibold">Success Stories</div>
              <div className="text-sm text-muted-foreground">Get inspired by others who've made it</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
