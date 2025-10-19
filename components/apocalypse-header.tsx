"use client"

import { useState, useEffect } from "react"

interface ApocalypseHeaderProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function ApocalypseHeader({ activeTab, setActiveTab }: ApocalypseHeaderProps) {
  const [time, setTime] = useState("00:00:00")
  const [glitchActive, setGlitchActive] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      setTime(now.toLocaleTimeString())
      // Random glitch effect
      if (Math.random() > 0.98) {
        setGlitchActive(true)
        setTimeout(() => setGlitchActive(false), 100)
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const tabs = [
    { id: "dashboard", label: "DASHBOARD" },
    { id: "console", label: "CHAOS CONSOLE" },
    { id: "chat", label: "AI CHAT" },
    { id: "gallery", label: "GLITCH GALLERY" },
    { id: "archive", label: "ERROR ARCHIVE" },
    { id: "legacy", label: "FINAL TRANSMISSIONS" },
  ]

  return (
    <header className="border-b border-secondary/30 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h1
              className={`text-3xl font-bold tracking-wider ${glitchActive ? "glitch" : ""}`}
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              404: REALITY NOT FOUND
            </h1>
          </div>
          <div className="text-right">
            <div className="text-secondary text-sm font-mono">{time}</div>
            <div className="text-muted-foreground text-xs">SYSTEM ONLINE</div>
          </div>
        </div>

        {/* Navigation tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-sm font-mono whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground border border-primary shadow-lg shadow-primary/50"
                  : "bg-muted text-muted-foreground border border-border hover:border-secondary/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
