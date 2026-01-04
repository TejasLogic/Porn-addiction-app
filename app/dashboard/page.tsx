import { createClient } from "@/lib/supabase/server"
import { DashboardClient } from "@/components/dashboard-client"

export default async function DashboardPage() {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      const mockProfile = {
        id: "admin",
        email: "admin@example.com",
        full_name: "Admin User",
        age_range: "25-34",
        streak_goal: 30,
        motivation: "Personal growth",
        support_preference: "private",
        onboarding_completed: true,
        created_at: new Date().toISOString(),
      }

      return <DashboardClient profile={mockProfile} progressEntries={[]} achievements={[]} routines={[]} />
    }

    const { data: profiles } = await supabase.from("profiles").select("*").eq("id", user.id)

    const profile = profiles && profiles.length > 0 ? profiles[0] : null

    if (!profile) {
      const newProfile = {
        id: user.id,
        email: user.email || "",
        full_name: user.user_metadata?.full_name || "User",
        age_range: "25-34",
        streak_goal: 30,
        motivation: "Personal growth",
        support_preference: "private",
        onboarding_completed: false,
        created_at: new Date().toISOString(),
      }

      const { error: insertError } = await supabase.from("profiles").insert([
        {
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || "User",
          age_range: "25-34",
          streak_goal: 30,
          motivation: "Personal growth",
          support_preference: "private",
        },
      ])

      if (insertError) {
        console.error("[v0] Profile creation error:", insertError)
      }

      return <DashboardClient profile={newProfile} progressEntries={[]} achievements={[]} routines={[]} />
    }

    const { data: progressEntries } = await supabase
      .from("progress_entries")
      .select("*")
      .eq("user_id", user.id)
      .order("entry_date", { ascending: false })
      .limit(90)

    const { data: achievements } = await supabase
      .from("achievements")
      .select("*")
      .eq("user_id", user.id)
      .order("earned_at", { ascending: false })

    const { data: routines } = await supabase.from("routines").select("*").eq("user_id", user.id)

    return (
      <DashboardClient
        profile={profile}
        progressEntries={progressEntries || []}
        achievements={achievements || []}
        routines={routines || []}
      />
    )
  } catch (error) {
    console.error("[v0] Dashboard page error:", error)
    throw error
  }
}
