"use client"

import { useState, useEffect } from "react"

export default function ApocalypseCountdown() {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      const apocalypseDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7)

      const diff = apocalypseDate.getTime() - now.getTime()
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
      const minutes = Math.floor((diff / 1000 / 60) % 60)
      const seconds = Math.floor((diff / 1000) % 60)

      setCountdown({ days, hours, minutes, seconds })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="border border-secondary/50 bg-card/50 backdrop-blur-sm p-6 shadow-lg shadow-secondary/20">
      <h2 className="text-lg font-mono font-bold text-secondary mb-4">APOCALYPSE COUNTDOWN</h2>
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: "DAYS", value: countdown.days },
          { label: "HRS", value: countdown.hours },
          { label: "MIN", value: countdown.minutes },
          { label: "SEC", value: countdown.seconds },
        ].map((item) => (
          <div key={item.label} className="text-center">
            <div className="text-2xl font-bold text-secondary mb-1">{String(item.value).padStart(2, "0")}</div>
            <div className="text-xs text-muted-foreground">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
