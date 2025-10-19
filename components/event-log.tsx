"use client"

import { useState, useEffect } from "react"

interface LogEvent {
  id: number
  message: string
  timestamp: string
  type: "error" | "warning" | "info" | "success"
}

const typeColors = {
  error: "text-red-500",
  warning: "text-yellow-400",
  info: "text-cyan-400",
  success: "text-green-400",
}

const typeIcons = {
  error: "✗",
  warning: "⚠",
  info: "ℹ",
  success: "✓",
}

export default function EventLog() {
  const [events, setEvents] = useState<LogEvent[]>([
    { id: 1, message: "SYSTEM INITIALIZED", timestamp: "00:00:01", type: "success" },
    { id: 2, message: "CHAOS ENGINE LOADED", timestamp: "00:00:02", type: "info" },
    { id: 3, message: "REALITY ANCHOR UNSTABLE", timestamp: "00:00:03", type: "warning" },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      const messages = ["ANOMALY DETECTED", "BUFFER OVERFLOW", "SIGNAL LOST", "RECONNECTING...", "CACHE CLEARED"]
      const types: Array<"error" | "warning" | "info" | "success"> = ["error", "warning", "info", "success"]

      const newEvent: LogEvent = {
        id: Date.now(),
        message: messages[Math.floor(Math.random() * messages.length)],
        timestamp: new Date().toLocaleTimeString(),
        type: types[Math.floor(Math.random() * types.length)],
      }

      setEvents((prev) => [newEvent, ...prev.slice(0, 9)])
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="border border-secondary/50 bg-card/50 backdrop-blur-sm p-6 shadow-lg shadow-secondary/20">
      <h2 className="text-lg font-mono font-bold text-secondary mb-4">EVENT LOG</h2>
      <div className="space-y-2 max-h-64 overflow-y-auto font-mono text-sm">
        {events.map((event) => (
          <div key={event.id} className="flex gap-2 items-start">
            <span className={`${typeColors[event.type]} flex-shrink-0`}>{typeIcons[event.type]}</span>
            <span className="text-muted-foreground text-xs flex-shrink-0">[{event.timestamp}]</span>
            <span className={`${typeColors[event.type]} flex-1`}>{event.message}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
