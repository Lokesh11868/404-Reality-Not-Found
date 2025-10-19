"use client"

import { useState, useEffect } from "react"

export default function ThreatLevel() {
  const [threatLevel, setThreatLevel] = useState(65)
  const [trend, setTrend] = useState<"rising" | "stable" | "falling">("rising")

  useEffect(() => {
    const interval = setInterval(() => {
      setThreatLevel((prev) => {
        const change = (Math.random() - 0.4) * 10
        const newLevel = Math.max(0, Math.min(100, prev + change))
        setTrend(newLevel > prev ? "rising" : newLevel < prev ? "falling" : "stable")
        return newLevel
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const getThreatColor = (level: number) => {
    if (level > 80) return "text-red-500 border-red-500/50"
    if (level > 60) return "text-orange-500 border-orange-500/50"
    if (level > 40) return "text-yellow-400 border-yellow-400/50"
    return "text-cyan-400 border-cyan-400/50"
  }

  const getThreatLabel = (level: number) => {
    if (level > 80) return "CRITICAL"
    if (level > 60) return "HIGH"
    if (level > 40) return "MODERATE"
    return "LOW"
  }

  return (
    <div className={`border ${getThreatColor(threatLevel)} bg-card/50 backdrop-blur-sm p-6 shadow-lg`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-mono font-bold text-secondary">THREAT LEVEL</h3>
        <span
          className={`text-xs font-mono px-2 py-1 bg-muted/50 border border-border rounded ${getThreatColor(threatLevel)}`}
        >
          {getThreatLabel(threatLevel)}
        </span>
      </div>

      <div className="mb-4">
        <div className="flex items-end justify-between mb-2">
          <span className={`text-4xl font-bold ${getThreatColor(threatLevel)}`}>{Math.round(threatLevel)}%</span>
          <span className="text-xs text-muted-foreground">
            {trend === "rising" ? "↑ RISING" : trend === "falling" ? "↓ FALLING" : "→ STABLE"}
          </span>
        </div>

        <div className="w-full bg-muted/30 border border-border h-3">
          <div
            className="h-full transition-all duration-500"
            style={{
              width: `${threatLevel}%`,
              backgroundColor:
                threatLevel > 80 ? "#ff3b3b" : threatLevel > 60 ? "#ff8c00" : threatLevel > 40 ? "#ffff00" : "#00ffff",
            }}
          />
        </div>
      </div>

      <div className="text-xs text-muted-foreground font-mono">
        {threatLevel > 80 && "IMMEDIATE ACTION REQUIRED"}
        {threatLevel > 60 && threatLevel <= 80 && "HEIGHTENED ALERT STATUS"}
        {threatLevel > 40 && threatLevel <= 60 && "MONITORING SITUATION"}
        {threatLevel <= 40 && "SYSTEMS NOMINAL"}
      </div>
    </div>
  )
}
