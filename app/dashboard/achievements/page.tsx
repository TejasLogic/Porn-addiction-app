import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { AchievementsClient } from "@/components/achievements-client"

export default async function AchievementsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const { data: achievements } = await supabase
    .from("achievements")
    .select("*")
    .eq("user_id", user.id)
    .order("earned_at", { ascending: false })

  const { data: progressEntries } = await supabase
    .from("progress_entries")
    .select("*")
    .eq("user_id", user.id)
    .order("entry_date", { ascending: false })

  return (
    <AchievementsClient profile={profile} achievements={achievements || []} progressEntries={progressEntries || []} />
  )
}
