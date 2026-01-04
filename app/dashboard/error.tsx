"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("[v0] Dashboard error:", error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-teal-600 to-cyan-700 p-6">
      <div className="max-w-md text-center space-y-6 bg-white/10 backdrop-blur-sm rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-white">Dashboard Error</h2>
        <p className="text-teal-50">Unable to load dashboard. This might be a database connection issue.</p>
        <div className="flex flex-col gap-3">
          <Button onClick={reset} size="lg" className="bg-white text-teal-700 hover:bg-teal-50">
            Try again
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white/10 bg-transparent"
          >
            <Link href="/auth/login">Back to Login</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
