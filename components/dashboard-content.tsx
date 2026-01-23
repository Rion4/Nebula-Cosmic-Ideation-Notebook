"use client"

import { useState, useEffect } from "react"
import { NebulaSidebar } from "@/components/nebula-sidebar"
import { IdeaContent } from "@/components/idea-content"
// import { createBrowserClient } from "@/lib/supabase/client"

interface Idea {
  id: string
  title: string
  description: string | null
  status: "ideation" | "ongoing" | "completed"
  created_at: string
}

interface DashboardContentProps {
  initialIdeas: Idea[]
  userName: string
  isAdmin: boolean
}

export function DashboardContent({ initialIdeas, userName, isAdmin }: DashboardContentProps) {
  const [activeTab, setActiveTab] = useState<"ideation" | "ongoing" | "completed">("ideation")
  const [ideas, setIdeas] = useState<Idea[]>(initialIdeas)

  useEffect(() => {
    // Supabase real-time removed for MongoDB migration. 
    // In a full implementation, we could use MongoDB Change Streams or simple polling.
    // For now, we will rely on client-side state updates after API calls.
  }, [])

  const stats = {
    ideation: ideas.filter((i) => i.status === "ideation").length,
    ongoing: ideas.filter((i) => i.status === "ongoing").length,
    completed: ideas.filter((i) => i.status === "completed").length,
    total: ideas.length,
  }

  return (
    <div className="flex min-h-screen bg-[#0d0d14]">
      <NebulaSidebar
        userName={userName}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        stats={stats}
        isAdmin={isAdmin}
      />
      <IdeaContent
        activeTab={activeTab}
        ideas={ideas}
        onIdeasChange={setIdeas}
      />
    </div>
  )
}
