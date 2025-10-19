"use client"

interface StatCardProps {
  label: string
  value: number
  max: number
  color: "red" | "cyan" | "magenta" | "yellow"
}

const colorMap = {
  red: "text-red-500 border-red-500/50",
  cyan: "text-cyan-400 border-cyan-400/50",
  magenta: "text-magenta-500 border-magenta-500/50",
  yellow: "text-yellow-400 border-yellow-400/50",
}

const glowMap = {
  red: "shadow-red-500/20",
  cyan: "shadow-cyan-400/20",
  magenta: "shadow-magenta-500/20",
  yellow: "shadow-yellow-400/20",
}

export default function StatCard({ label, value, max, color }: StatCardProps) {
  const percentage = (value / max) * 100

  return (
    <div
      className={`border ${colorMap[color]} bg-card/50 backdrop-blur-sm p-4 ${glowMap[color]} shadow-lg transition-all hover:shadow-xl`}
    >
      <div className="text-xs font-mono text-muted-foreground mb-2">{label}</div>
      <div className={`text-3xl font-bold ${colorMap[color]} mb-3`}>{value}%</div>
      <div className="w-full bg-muted/30 border border-border h-2">
        <div
          className={`h-full transition-all duration-300`}
          style={{
            width: `${percentage}%`,
            backgroundColor:
              color === "red" ? "#ff3b3b" : color === "cyan" ? "#00ffff" : color === "magenta" ? "#ff00ff" : "#ffff00",
          }}
        />
      </div>
    </div>
  )
}
