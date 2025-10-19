"use client"

import { useState, useEffect } from "react"
import StatCard from "./stat-card"
import ApocalypseCountdown from "./apocalypse-countdown"
import DoomscrollFeed from "./doomscroll-feed"
import SystemStatus from "./system-status"
import EventLog from "./event-log"
import ThreatLevel from "./threat-level"
import WorldState from "./world-state"
import ControlPanel from "./control-panel"

export default function Dashboard() {
  const [stats, setStats] = useState({
    chaosLevel: 73,
    systemHealth: 23,
    realityStability: 12,
    aiSanity: 45,
  })

  useEffect(() => {
    // Simulate chaos increasing
    const interval = setInterval(() => {
      setStats((prev) => ({
        chaosLevel: Math.min(100, prev.chaosLevel + Math.random() * 5),
        systemHealth: Math.max(0, prev.systemHealth - Math.random() * 3),
        realityStability: Math.max(0, prev.realityStability - Math.random() * 2),
        aiSanity: Math.max(0, prev.aiSanity - Math.random() * 1),
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Main stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="CHAOS LEVEL" value={Math.round(stats.chaosLevel)} max={100} color="red" />
        <StatCard label="SYSTEM HEALTH" value={Math.round(stats.systemHealth)} max={100} color="cyan" />
        <StatCard label="REALITY STABILITY" value={Math.round(stats.realityStability)} max={100} color="magenta" />
        <StatCard label="AI SANITY" value={Math.round(stats.aiSanity)} max={100} color="yellow" />
      </div>

      {/* New apocalypse features */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ThreatLevel />
        <WorldState />
        <ControlPanel />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SystemStatus />
        <EventLog />
      </div>

      {/* Apocalypse countdown and feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <ApocalypseCountdown />
        </div>
        <div className="lg:col-span-2">
          <DoomscrollFeed />
        </div>
      </div>
    </div>
  )
}
