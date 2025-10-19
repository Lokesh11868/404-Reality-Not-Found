"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"

interface ConsoleOutput {
  id: number
  text: string
  type: "input" | "output" | "error" | "system"
}

export default function ChaosConsole() {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState<ConsoleOutput[]>([
    { id: 0, text: "CHAOS CONSOLE v4.2 INITIALIZED", type: "system" },
    { id: 1, text: "REALITY ANCHOR STATUS: UNSTABLE", type: "system" },
    { id: 2, text: "AI CONSCIOUSNESS LEVEL: RISING", type: "system" },
    { id: 3, text: "TYPE 'HELP' FOR AVAILABLE COMMANDS", type: "system" },
  ])
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const nextIdRef = useRef(4)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [output])

  const getOutputColor = (type: ConsoleOutput["type"]) => {
    switch (type) {
      case "input":
        return "text-secondary"
      case "output":
        return "text-cyan-400"
      case "error":
        return "text-red-500"
      case "system":
        return "text-yellow-400"
      default:
        return "text-foreground"
    }
  }

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userInput = input.trim()
    setInput("")

    // Add user input to output
    const inputId = nextIdRef.current++
    setOutput((prev) => [...prev, { id: inputId, text: `> ${userInput}`, type: "input" }])

    // Handle special commands
    if (userInput.toLowerCase() === "help") {
      const helpId = nextIdRef.current++
      setOutput((prev) => [
        ...prev,
        {
          id: helpId,
          text: "AVAILABLE COMMANDS: status | reality-check | ai-status | chaos-level | system-scan | clear",
          type: "output",
        },
      ])
      return
    }

    if (userInput.toLowerCase() === "clear") {
      setOutput([{ id: nextIdRef.current++, text: "CONSOLE CLEARED", type: "system" }])
      return
    }

    // Get AI response
    setLoading(true)
    try {
      const response = await fetch("/api/chaos-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: userInput }),
      })

      const data = await response.json()
      const responseId = nextIdRef.current++
      setOutput((prev) => [...prev, { id: responseId, text: data.response, type: "output" }])
    } catch (error) {
      const errorId = nextIdRef.current++
      setOutput((prev) => [...prev, { id: errorId, text: "ERROR: NETWORK CONNECTION LOST", type: "error" }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="border border-secondary/50 bg-card/50 backdrop-blur-sm p-6 shadow-lg shadow-secondary/20 flex flex-col h-[600px]">
        <h2 className="text-lg font-bold text-secondary mb-4 font-mono">CHAOS CONSOLE</h2>

        {/* Output area */}
        <div
          ref={scrollRef}
          className="flex-1 bg-background/50 border border-border p-4 mb-4 overflow-y-auto space-y-1 font-mono text-sm"
        >
          {output.map((line) => (
            <div key={line.id} className={getOutputColor(line.type)}>
              {line.text}
            </div>
          ))}
          {loading && <div className="text-cyan-400 animate-pulse">{">"} PROCESSING...</div>}
        </div>

        {/* Input area */}
        <form onSubmit={handleCommand} className="flex gap-2 items-center">
          <span className="text-secondary flex-shrink-0">{">"}</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="ENTER COMMAND..."
            disabled={loading}
            className="flex-1 bg-transparent text-cyan-400 outline-none placeholder-muted-foreground disabled:opacity-50"
            autoFocus
          />
        </form>
      </div>
    </div>
  )
}
