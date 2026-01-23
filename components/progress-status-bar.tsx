"use client"

import { Progress } from "@/components/ui/progress"

interface ProgressStatusBarProps {
  completed: number
  total: number
  label?: string
}

export function ProgressStatusBar({ completed, total, label }: ProgressStatusBarProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label || "Progress"}</span>
        <span className="font-medium text-foreground">
          {completed} / {total} tasks ({percentage}%)
        </span>
      </div>
      <div className="relative">
        <Progress value={percentage} className="h-3 bg-muted" />
        <div 
          className="absolute inset-0 h-3 rounded-full opacity-30"
          style={{
            background: `linear-gradient(90deg, transparent ${percentage - 5}%, rgba(100, 180, 255, 0.5) ${percentage}%, transparent ${percentage + 5}%)`,
            animation: "pulse 2s ease-in-out infinite",
          }}
        />
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Mission Start</span>
        <span>Mission Complete</span>
      </div>
    </div>
  )
}
