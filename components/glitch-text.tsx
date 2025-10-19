"use client"

interface GlitchTextProps {
  text: string
  intensity?: "low" | "medium" | "high"
  className?: string
}

export default function GlitchText({ text, intensity = "medium", className = "" }: GlitchTextProps) {
  const animationClass = {
    low: "glitch",
    medium: "glitch",
    high: "glitch-severe",
  }[intensity]

  return (
    <div className={`relative inline-block ${className}`}>
      <span className={animationClass}>{text}</span>
      <span className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity" style={{ color: "#ff3b3b" }}>
        {text}
      </span>
    </div>
  )
}
