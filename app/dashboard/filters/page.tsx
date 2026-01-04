import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { FiltersClient } from "@/components/filters-client"

export default async function FiltersPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: blockedWebsites } = await supabase
    .from("blocked_websites")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  const { data: blockedKeywords } = await supabase
    .from("blocked_keywords")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  return <FiltersClient blockedWebsites={blockedWebsites || []} blockedKeywords={blockedKeywords || []} />
}
