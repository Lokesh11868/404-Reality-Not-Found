"use client"

import { useState } from "react"

export default function ControlPanel() {
  const [controls, setControls] = useState({
    soundEnabled: true,
    glitchIntensity: 50,
    animationSpeed: 100,
    threatAlerts: true,
  })

  const handleToggle = (key: keyof typeof controls) => {
    setControls((prev) => ({
      ...prev,
      [key]: typeof prev[key] === "boolean" ? !prev[key] : prev[key],
    }))
  }

  const handleSlider = (key: keyof typeof controls, value: number) => {
    setControls((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  return (
    <div className="border border-secondary/50 bg-card/50 backdrop-blur-sm p-6 shadow-lg shadow-secondary/20">
      <h3 className="text-lg font-mono font-bold text-secondary mb-6">CONTROL PANEL</h3>

      <div className="space-y-4">
        {/* Toggle controls */}
        <div className="space-y-3">
          {[
            { key: "soundEnabled", label: "SOUND EFFECTS" },
            { key: "threatAlerts", label: "THREAT ALERTS" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => handleToggle(item.key as keyof typeof controls)}
              className={`w-full flex items-center justify-between px-3 py-2 border font-mono text-sm transition-all ${
                controls[item.key as keyof typeof controls]
                  ? "bg-primary/20 border-primary/50 text-primary"
                  : "bg-muted/20 border-muted/50 text-muted-foreground"
              }`}
            >
              <span>{item.label}</span>
              <span className="text-lg">{controls[item.key as keyof typeof controls] ? "ON" : "OFF"}</span>
            </button>
          ))}
        </div>

        {/* Slider controls */}
        <div className="space-y-3 pt-3 border-t border-border">
          {[
            { key: "glitchIntensity", label: "GLITCH INTENSITY" },
            { key: "animationSpeed", label: "ANIMATION SPEED" },
          ].map((item) => (
            <div key={item.key}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-muted-foreground">{item.label}</span>
                <span className="text-sm font-mono text-secondary">{controls[item.key as keyof typeof controls]}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={controls[item.key as keyof typeof controls]}
                onChange={(e) => handleSlider(item.key as keyof typeof controls, Number.parseInt(e.target.value))}
                className="w-full h-2 bg-muted/30 border border-border cursor-pointer accent-secondary"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
