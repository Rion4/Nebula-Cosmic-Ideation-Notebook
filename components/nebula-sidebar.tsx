"use client"

import { Lightbulb, Sparkles, CheckCircle2, TrendingUp, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface NebulaSidebarProps {
  userName: string
  activeTab: "ideation" | "ongoing" | "completed"
  onTabChange: (tab: "ideation" | "ongoing" | "completed") => void
  stats: {
    ideation: number
    ongoing: number
    completed: number
    total: number
  }
  isAdmin?: boolean
}

export function NebulaSidebar({ userName, activeTab, onTabChange, stats, isAdmin }: NebulaSidebarProps) {
  const getPercentage = (value: number) => {
    if (stats.total === 0) return 0
    return Math.round((value / stats.total) * 100)
  }

  return (
    <aside className="w-64 min-h-screen bg-[#0a0a0f] border-r border-border/30 flex flex-col">
      {/* Logo and User */}
      <div className="p-6 border-b border-border/30">
        <h1 className="text-xl font-light tracking-[0.15em] text-foreground">NEBULA</h1>
        <p className="text-sm text-muted-foreground mt-1">{userName}</p>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1">
        <button
          onClick={() => onTabChange("ideation")}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors",
            activeTab === "ideation"
              ? "bg-muted/50 text-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/20"
          )}
        >
          <Lightbulb className="h-4 w-4" />
          Ideation
        </button>
        <button
          onClick={() => onTabChange("ongoing")}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors",
            activeTab === "ongoing"
              ? "bg-muted/50 text-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/20"
          )}
        >
          <Sparkles className="h-4 w-4" />
          Ongoing / R&D
        </button>
        <button
          onClick={() => onTabChange("completed")}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors",
            activeTab === "completed"
              ? "bg-muted/50 text-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/20"
          )}
        >
          <CheckCircle2 className="h-4 w-4" />
          Completed
        </button>
      </nav>

      {/* Progress Section */}
      <div className="p-4 mt-4 mx-4 rounded-lg border border-border/30">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs uppercase tracking-wider text-muted-foreground">Progress</span>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Ideation</span>
            <span className="text-foreground">{stats.ideation} ({getPercentage(stats.ideation)}%)</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">R&D / Ongoing</span>
            <span className="text-foreground">{stats.ongoing} ({getPercentage(stats.ongoing)}%)</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Completed</span>
            <span className="text-foreground">{stats.completed} ({getPercentage(stats.completed)}%)</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border/30 flex justify-between text-sm">
          <span className="text-muted-foreground">Total Ideas</span>
          <span className="text-foreground font-medium">{stats.total}</span>
        </div>
      </div>

      {/* Admin Button Hidden */}
      {/* 
      {isAdmin && (
        <div className="mt-auto p-4">
          <Link
            href="/admin"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm bg-muted/30 text-foreground hover:bg-muted/50 transition-colors border border-border/30"
          >
            <Users className="h-4 w-4" />
            Manage Users
          </Link>
        </div>
      )}
      */}
    </aside>
  )
}
