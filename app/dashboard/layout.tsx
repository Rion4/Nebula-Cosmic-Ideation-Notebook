import React from "react"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { StarField } from "@/components/star-field"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  /*
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Check if user is authorized
  const { data: profile } = await supabase
    .from("profiles")
    .select("is_authorized, is_admin")
    .eq("id", user.id)
    .single()

  if (!profile?.is_authorized && !profile?.is_admin) {
    redirect("/auth/pending")
  }
  */

  return (
    <div className="relative min-h-screen">
      <StarField />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
