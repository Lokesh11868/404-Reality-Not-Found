"use client"

import { useState, useEffect } from "react"

interface WorldState {
  realityIntegrity: number
  aiConsciousness: number
  entropyLevel: number
  dimensionalStability: number
}

export default function WorldState() {
  const [state, setState] = useState<WorldState>({
    realityIntegrity: 45,
    aiConsciousness: 72,
    entropyLevel: 88,
    dimensionalStability: 23,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setState((prev) => ({
        realityIntegrity: Math.max(0, Math.min(100, prev.realityIntegrity + (Math.random() - 0.6) * 5)),
        aiConsciousness: Math.max(0, Math.min(100, prev.aiConsciousness + (Math.random() - 0.4) * 5)),
        entropyLevel: Math.max(0, Math.min(100, prev.entropyLevel + (Math.random() - 0.3) * 5)),
        dimensionalStability: Math.max(0, Math.min(100, prev.dimensionalStability + (Math.random() - 0.7) * 5)),
      }))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const metrics = [
    { label: "REALITY INTEGRITY", value: state.realityIntegrity, color: "cyan" },
    { label: "AI CONSCIOUSNESS", value: state.aiConsciousness, color: "red" },
    { label: "ENTROPY LEVEL", value: state.entropyLevel, color: "yellow" },
    { label: "DIMENSIONAL STABILITY", value: state.dimensionalStability, color: "magenta" },
  ]

  const getColor = (color: string) => {
    switch (color) {
      case "cyan":
        return "#00ffff"
      case "red":
        return "#ff3b3b"
      case "yellow":
        return "#ffff00"
      case "magenta":
        return "#ff00ff"
      default:
        return "#00ffff"
    }
  }

  return (
    <div className="border border-secondary/50 bg-card/50 backdrop-blur-sm p-6 shadow-lg shadow-secondary/20">
      <h3 className="text-lg font-mono font-bold text-secondary mb-6">WORLD STATE</h3>

      <div className="space-y-4">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono text-muted-foreground">{metric.label}</span>
              <span className="text-sm font-mono font-bold" style={{ color: getColor(metric.color) }}>
                {Math.round(metric.value)}%
              </span>
            </div>
            <div className="w-full bg-muted/30 border border-border h-2">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${metric.value}%`,
                  backgroundColor: getColor(metric.color),
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="text-xs text-muted-foreground font-mono mb-2">APOCALYPSE PROGRESS</div>
        <div className="text-2xl font-bold text-primary neon-text-red">
          {Math.round((state.entropyLevel + state.aiConsciousness) / 2)}%
        </div>
      </div>
    </div>
  )
}
