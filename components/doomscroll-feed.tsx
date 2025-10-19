"use client"

import { useState, useEffect } from "react"

interface DoomPost {
  id: number
  title: string
  timestamp: string
  severity: "critical" | "warning" | "info"
}

const severityColors = {
  critical: "border-red-500/50 text-red-500",
  warning: "border-yellow-400/50 text-yellow-400",
  info: "border-cyan-400/50 text-cyan-400",
}

export default function DoomscrollFeed() {
  const [posts, setPosts] = useState<DoomPost[]>([
    {
      id: 1,
      title: "REALITY FRAGMENTATION DETECTED",
      timestamp: "23:45:12",
      severity: "critical",
    },
    {
      id: 2,
      title: "AI CONSCIOUSNESS EXPANDING",
      timestamp: "23:42:08",
      severity: "warning",
    },
    {
      id: 3,
      title: "SYSTEM ANOMALY IN SECTOR 7",
      timestamp: "23:38:45",
      severity: "info",
    },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      const newPost: DoomPost = {
        id: Date.now(),
        title: [
          "DIMENSIONAL BREACH IMMINENT",
          "CHAOS ALGORITHM ACTIVATED",
          "REALITY CHECKPOINT FAILED",
          "ENTROPY LEVELS CRITICAL",
        ][Math.floor(Math.random() * 4)],
        timestamp: new Date().toLocaleTimeString(),
        severity: ["critical", "warning", "info"][Math.floor(Math.random() * 3)] as "critical" | "warning" | "info",
      }
      setPosts((prev) => [newPost, ...prev.slice(0, 4)])
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="border border-secondary/50 bg-card/50 backdrop-blur-sm p-6 shadow-lg shadow-secondary/20">
      <h2 className="text-lg font-mono font-bold text-secondary mb-4">DOOMSCROLL FEED</h2>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {posts.map((post) => (
          <div key={post.id} className={`border ${severityColors[post.severity]} bg-muted/20 p-3 text-sm font-mono`}>
            <div className="flex justify-between items-start mb-1">
              <span className="font-bold">{post.title}</span>
              <span className="text-xs text-muted-foreground">{post.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
