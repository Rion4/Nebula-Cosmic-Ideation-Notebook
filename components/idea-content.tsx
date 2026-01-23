"use client"

import { useState, useEffect, useRef } from "react"
import { X, Plus, Lightbulb, MoreHorizontal, ArrowRight, LogOut, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
// import { createBrowserClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface Idea {
  id: string
  title: string
  description: string | null
  status: "ideation" | "ongoing" | "completed"
  created_at: string
}

interface IdeaContentProps {
  activeTab: "ideation" | "ongoing" | "completed"
  ideas: Idea[]
  onIdeasChange: (ideas: Idea[]) => void
}

function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const stars: { x: number; y: number; size: number; opacity: number }[] = []
    for (let i = 0; i < 100; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1 + 0.3,
        opacity: Math.random() * 0.5 + 0.1,
      })
    }

    const animate = () => {
      ctx.fillStyle = "#0d0d14"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      stars.forEach((star) => {
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`
        ctx.fill()
      })

      requestAnimationFrame(animate)
    }
    animate()

    return () => window.removeEventListener("resize", resizeCanvas)
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 -z-10" />
}

export function IdeaContent({ activeTab, ideas, onIdeasChange }: IdeaContentProps) {
  const [isCreating, setIsCreating] = useState(false)
  const [newTitle, setNewTitle] = useState("")
  const [newDescription, setNewDescription] = useState("")
  const [loading, setLoading] = useState(false)
  // const supabase = createBrowserClient()
  const router = useRouter()

  const filteredIdeas = ideas.filter((idea) => idea.status === activeTab)
  const tabLabel = activeTab === "ideation" ? "IDEATION" : activeTab === "ongoing" ? "ONGOING / R&D" : "COMPLETED"

  const handleCreate = async () => {
    if (!newTitle.trim()) return
    setLoading(true)

    const response = await fetch('/api/ideas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newTitle.trim(),
        description: newDescription.trim() || null,
        status: activeTab
      })
    })

    if (response.ok) {
      const data = await response.json()
      onIdeasChange([...ideas, data])
      setNewTitle("")
      setNewDescription("")
      setIsCreating(false)
    }
    setLoading(false)
  }

  const handleStatusChange = async (ideaId: string, newStatus: "ideation" | "ongoing" | "completed") => {
    const response = await fetch('/api/ideas', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: ideaId, status: newStatus })
    })

    if (response.ok) {
      onIdeasChange(ideas.map((i) => (i.id === ideaId ? { ...i, status: newStatus } : i)))
    }
  }

  const handleDelete = async (ideaId: string) => {
    const response = await fetch(`/api/ideas?id=${ideaId}`, {
      method: 'DELETE'
    })

    if (response.ok) {
      onIdeasChange(ideas.filter((i) => i.id !== ideaId))
    }
  }

  const handleLogout = async () => {
    // Auth bypass: just redirect to landing page
    router.push("/")
  }

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden">
      <StarField />

      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-border/30 bg-background/50 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <button className="text-muted-foreground hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
          <h2 className="text-lg font-light tracking-[0.1em]">{tabLabel}</h2>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => setIsCreating(true)}
            className="bg-muted/80 hover:bg-muted text-foreground border border-border/50"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Idea
          </Button>
          <Button variant="ghost" size="icon" onClick={handleLogout} className="text-muted-foreground hover:text-foreground">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 p-6 overflow-auto">
        <p className="text-sm text-muted-foreground mb-8">{filteredIdeas.length} ideas</p>

        {filteredIdeas.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div className="w-20 h-20 rounded-full bg-muted/30 flex items-center justify-center mb-6">
              <Lightbulb className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-light text-foreground mb-2">No ideas yet</h3>
            <p className="text-muted-foreground mb-6">Start capturing your thoughts</p>
            <Button
              variant="outline"
              onClick={() => setIsCreating(true)}
              className="border-muted-foreground/30 hover:border-muted-foreground/50"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create your first idea
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredIdeas.map((idea) => (
              <div
                key={idea.id}
                className="p-4 rounded-lg border border-border/30 bg-card/50 backdrop-blur-sm hover:border-border/50 transition-colors group"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-foreground">{idea.title}</h4>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-card border-border/50">
                      {activeTab !== "ideation" && (
                        <DropdownMenuItem onClick={() => handleStatusChange(idea.id, "ideation")}>
                          Move to Ideation
                        </DropdownMenuItem>
                      )}
                      {activeTab !== "ongoing" && (
                        <DropdownMenuItem onClick={() => handleStatusChange(idea.id, "ongoing")}>
                          Move to Ongoing
                        </DropdownMenuItem>
                      )}
                      {activeTab !== "completed" && (
                        <DropdownMenuItem onClick={() => handleStatusChange(idea.id, "completed")}>
                          Move to Completed
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => handleDelete(idea.id)} className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                {idea.description && (
                  <p className="text-sm text-muted-foreground line-clamp-3">{idea.description}</p>
                )}
                {activeTab !== "completed" && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-3 text-xs text-muted-foreground hover:text-foreground"
                    onClick={() => handleStatusChange(idea.id, activeTab === "ideation" ? "ongoing" : "completed")}
                  >
                    {activeTab === "ideation" ? "Start R&D" : "Mark Complete"}
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Dialog */}
      <Dialog open={isCreating} onOpenChange={setIsCreating}>
        <DialogContent className="bg-card border-border/50">
          <DialogHeader>
            <DialogTitle className="font-light tracking-wider">New Idea</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Idea title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="bg-muted/30 border-border/50"
            />
            <Textarea
              placeholder="Description (optional)"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              className="bg-muted/30 border-border/50 min-h-[100px]"
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setIsCreating(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreate} disabled={loading || !newTitle.trim()}>
                {loading ? "Creating..." : "Create Idea"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
