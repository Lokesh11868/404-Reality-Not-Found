"use client"

import { useState, useEffect } from "react"
import Dashboard from "@/components/dashboard"
import ChaosConsole from "@/components/chaos-console"
import GlitchGallery from "@/components/glitch-gallery"
import ErrorArchive from "@/components/error-archive"
import AIChat from "@/components/ai-chat"
import LegacyArchive from "@/components/legacy-archive"
import ApocalypseHeader from "@/components/apocalypse-header"
import AnimatedBackground from "@/components/animated-background"

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <AnimatedBackground />

      {/* Background glitch effect */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background opacity-50" />
      </div>

      <ApocalypseHeader activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="relative z-10">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "console" && <ChaosConsole />}
        {activeTab === "chat" && <AIChat />}
        {activeTab === "gallery" && <GlitchGallery />}
        {activeTab === "archive" && <ErrorArchive />}
        {activeTab === "legacy" && <LegacyArchive />}
      </main>
    </div>
  )
}
