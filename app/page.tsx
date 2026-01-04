import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-teal-600 to-cyan-700 p-6 text-white">
      <div className="max-w-3xl text-center space-y-8">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">Turn shame to strength</h1>
        <p className="text-xl md:text-2xl text-teal-50">
          Your private companion for recovery, progress tracking, and brain rewiring
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Button asChild size="lg" className="bg-white text-teal-700 hover:bg-teal-50 text-lg px-8 py-6">
            <Link href="/auth/signup">Start Your Journey</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 bg-transparent"
          >
            <Link href="/auth/login">Login</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
