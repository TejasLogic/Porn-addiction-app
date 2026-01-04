import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { MorningRoutineClient } from "@/components/morning-routine-client"

export default async function MorningRoutinePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle()

  return <MorningRoutineClient profile={profile} />
}
