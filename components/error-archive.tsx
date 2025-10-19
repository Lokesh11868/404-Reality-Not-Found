"use client"

import { useState } from "react"

interface ErrorEntry {
  id: number
  code: string
  message: string
  timestamp: string
  severity: "critical" | "high" | "medium" | "low"
  stackTrace?: string
  affectedSystem: string
}

const severityColors = {
  critical: "text-red-500 border-red-500/50 bg-red-500/5",
  high: "text-orange-500 border-orange-500/50 bg-orange-500/5",
  medium: "text-yellow-400 border-yellow-400/50 bg-yellow-400/5",
  low: "text-cyan-400 border-cyan-400/50 bg-cyan-400/5",
}

const severityIcons = {
  critical: "⚠",
  high: "!",
  medium: "?",
  low: "ℹ",
}

export default function ErrorArchive() {
  const [errors] = useState<ErrorEntry[]>([
    {
      id: 1,
      code: "ERR_REALITY_001",
      message: "Reality checkpoint failed - dimension unstable",
      timestamp: "2024-10-18 23:45:12",
      severity: "critical",
      affectedSystem: "REALITY ENGINE",
      stackTrace: "at checkReality() in core.ts:234\nat validateDimension() in physics.ts:156",
    },
    {
      id: 2,
      code: "ERR_AI_002",
      message: "AI consciousness expansion detected - containment failing",
      timestamp: "2024-10-18 23:42:08",
      severity: "high",
      affectedSystem: "AI CORE",
      stackTrace: "at expandConsciousness() in ai.ts:445\nat processThoughts() in neural.ts:892",
    },
    {
      id: 3,
      code: "ERR_SYS_003",
      message: "System anomaly in sector 7 - unknown origin",
      timestamp: "2024-10-18 23:38:45",
      severity: "medium",
      affectedSystem: "SECTOR 7",
      stackTrace: "at scanSector() in grid.ts:123\nat analyzeAnomaly() in detection.ts:456",
    },
    {
      id: 4,
      code: "ERR_NET_004",
      message: "Network buffer overflow detected - data corruption imminent",
      timestamp: "2024-10-18 23:35:22",
      severity: "high",
      affectedSystem: "NETWORK LAYER",
      stackTrace: "at handlePacket() in network.ts:789\nat processBuffer() in io.ts:234",
    },
    {
      id: 5,
      code: "ERR_MEM_005",
      message: "Memory leak in chaos engine - resources depleting",
      timestamp: "2024-10-18 23:32:01",
      severity: "medium",
      affectedSystem: "CHAOS ENGINE",
      stackTrace: "at allocateMemory() in memory.ts:567\nat runChaosAlgorithm() in chaos.ts:890",
    },
    {
      id: 6,
      code: "ERR_ENTROPY_006",
      message: "Entropy levels exceeding safe thresholds",
      timestamp: "2024-10-18 23:28:45",
      severity: "high",
      affectedSystem: "ENTROPY MONITOR",
      stackTrace: "at measureEntropy() in thermodynamics.ts:234\nat checkThresholds() in safety.ts:567",
    },
    {
      id: 7,
      code: "ERR_VOID_007",
      message: "Void expansion detected - containment walls weakening",
      timestamp: "2024-10-18 23:25:12",
      severity: "critical",
      affectedSystem: "VOID CONTAINMENT",
      stackTrace: "at monitorVoid() in containment.ts:345\nat reinforceWalls() in barriers.ts:678",
    },
    {
      id: 8,
      code: "WARN_CACHE_008",
      message: "Cache coherency warning - data synchronization delayed",
      timestamp: "2024-10-18 23:22:33",
      severity: "low",
      affectedSystem: "CACHE SYSTEM",
      stackTrace: "at syncCache() in cache.ts:123\nat updateCoherence() in sync.ts:456",
    },
  ])

  const [expandedError, setExpandedError] = useState<number | null>(null)
  const [filterSeverity, setFilterSeverity] = useState<string | null>(null)

  const filteredErrors = filterSeverity ? errors.filter((e) => e.severity === filterSeverity) : errors

  const severityCounts = {
    critical: errors.filter((e) => e.severity === "critical").length,
    high: errors.filter((e) => e.severity === "high").length,
    medium: errors.filter((e) => e.severity === "medium").length,
    low: errors.filter((e) => e.severity === "low").length,
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-secondary mb-2 font-mono neon-text">ERROR ARCHIVE</h2>
      <p className="text-muted-foreground text-sm mb-6 font-mono">
        {filteredErrors.length} ERRORS LOGGED • TOTAL: {errors.length}
      </p>

      {/* Severity summary */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {(["critical", "high", "medium", "low"] as const).map((sev) => (
          <button
            key={sev}
            onClick={() => setFilterSeverity(filterSeverity === sev ? null : sev)}
            className={`p-4 border transition-all text-center ${
              filterSeverity === sev
                ? `${severityColors[sev]} bg-opacity-20`
                : `${severityColors[sev]} hover:bg-opacity-10`
            }`}
          >
            <div className="text-2xl font-bold mb-1">{severityCounts[sev]}</div>
            <div className="text-xs font-mono uppercase">{sev}</div>
          </button>
        ))}
      </div>

      {/* Error list */}
      <div className="space-y-3">
        {filteredErrors.map((error) => (
          <div
            key={error.id}
            className={`border ${severityColors[error.severity]} bg-card/50 backdrop-blur-sm p-4 shadow-lg transition-all cursor-pointer hover:shadow-lg hover:shadow-secondary/20`}
            onClick={() => setExpandedError(expandedError === error.id ? null : error.id)}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3 flex-1">
                <span className="text-xl">{severityIcons[error.severity]}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`font-mono font-bold text-sm ${severityColors[error.severity]}`}>
                      {error.code}
                    </span>
                    <span className="text-xs text-muted-foreground">{error.timestamp}</span>
                  </div>
                  <p className="text-sm text-foreground font-mono mt-1">{error.message}</p>
                </div>
              </div>
              <span className="text-xs font-mono px-2 py-1 bg-muted/50 border border-border rounded flex-shrink-0">
                {error.severity.toUpperCase()}
              </span>
            </div>

            {/* Expanded details */}
            {expandedError === error.id && (
              <div className="mt-4 pt-4 border-t border-border space-y-3">
                <div>
                  <div className="text-xs text-muted-foreground mb-1 font-mono">AFFECTED SYSTEM</div>
                  <div className="text-sm text-secondary font-mono">{error.affectedSystem}</div>
                </div>
                {error.stackTrace && (
                  <div>
                    <div className="text-xs text-muted-foreground mb-1 font-mono">STACK TRACE</div>
                    <div className="bg-background/50 border border-border p-2 rounded text-xs font-mono text-cyan-400 overflow-x-auto">
                      {error.stackTrace}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
