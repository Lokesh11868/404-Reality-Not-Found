"use client"

import { useState, useEffect } from "react"

interface SystemStatus {
  cpu: number
  memory: number
  network: number
  storage: number
}

export default function SystemStatus() {
  const [status, setStatus] = useState<SystemStatus>({
    cpu: 65,
    memory: 78,
    network: 42,
    storage: 89,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus({
        cpu: Math.max(20, Math.min(100, 65 + (Math.random() - 0.5) * 30)),
        memory: Math.max(20, Math.min(100, 78 + (Math.random() - 0.5) * 20)),
        network: Math.max(10, Math.min(100, 42 + (Math.random() - 0.5) * 40)),
        storage: Math.max(50, Math.min(100, 89 + (Math.random() - 0.5) * 10)),
      })
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (value: number) => {
    if (value > 80) return "text-red-500 border-red-500/50"
    if (value > 60) return "text-yellow-400 border-yellow-400/50"
    return "text-cyan-400 border-cyan-400/50"
  }

  return (
    <div className="border border-secondary/50 bg-card/50 backdrop-blur-sm p-6 shadow-lg shadow-secondary/20">
      <h2 className="text-lg font-mono font-bold text-secondary mb-4">SYSTEM STATUS</h2>
      <div className="space-y-4">
        {[
          { label: "CPU USAGE", value: status.cpu },
          { label: "MEMORY", value: status.memory },
          { label: "NETWORK", value: status.network },
          { label: "STORAGE", value: status.storage },
        ].map((item) => (
          <div key={item.label}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-mono text-muted-foreground">{item.label}</span>
              <span className={`text-sm font-bold ${getStatusColor(item.value)}`}>{Math.round(item.value)}%</span>
            </div>
            <div className="w-full bg-muted/30 border border-border h-1.5">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${item.value}%`,
                  backgroundColor: item.value > 80 ? "#ff3b3b" : item.value > 60 ? "#ffff00" : "#00ffff",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
