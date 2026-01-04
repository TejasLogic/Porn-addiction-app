import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { TransformClient } from "@/components/transform-client"

export default async function TransformPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const { data: progressEntries } = await supabase
    .from("progress_entries")
    .select("*")
    .eq("user_id", user.id)
    .order("entry_date", { ascending: false })

  return <TransformClient profile={profile} progressEntries={progressEntries || []} />
}
