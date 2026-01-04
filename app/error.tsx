"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("[v0] Application error:", error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-teal-600 to-cyan-700 p-6">
      <div className="max-w-md text-center space-y-6 bg-white/10 backdrop-blur-sm rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-white">Something went wrong</h2>
        <p className="text-teal-50">{error.message || "An unexpected error occurred. Please try again."}</p>
        <Button onClick={reset} size="lg" className="bg-white text-teal-700 hover:bg-teal-50">
          Try again
        </Button>
      </div>
    </div>
  )
}
