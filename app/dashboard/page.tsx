import { DashboardContent } from "@/components/dashboard-content"
import clientPromise from "@/lib/mongodb"
// import { createClient } from "@/lib/supabase/server"

export default async function DashboardPage() {
  // Mock user for local development bypass
  const user = { id: "00000000-0000-0000-0000-000000000000", email: "guest@nebula.com" }
  const profile = { full_name: "Guest Explorer", is_admin: false }

  /*
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single()
  */

  /*
  const supabase = await createClient()
  const { data: ideas } = await supabase
    .from("ideas")
    .select("*")
    // .eq("user_id", user.id) // Removing user filter to show all/any data
    .order("created_at", { ascending: false })
  */

  const client = await clientPromise
  const db = client.db("nebula")
  const ideasRaw = await db
    .collection("ideas")
    .find({})
    .sort({ created_at: -1 })
    .toArray()

  // Map Mongo _id to id for component compatibility and ensure Idea interface compliance
  const ideas = ideasRaw.map((doc: any) => ({
    id: doc._id.toString(),
    title: doc.title || "Untitled Idea",
    description: doc.description || null,
    status: (doc.status as "ideation" | "ongoing" | "completed") || "ideation",
    created_at: doc.created_at || new Date().toISOString(),
  }))

  const userName = profile?.full_name || user.email?.split("@")[0] || "User"

  return (
    <DashboardContent
      initialIdeas={ideas || []}
      userName={userName}
      isAdmin={profile?.is_admin || false}
    />
  )
}
