"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"

interface ChatMessage {
  id: number
  role: "user" | "assistant"
  content: string
  timestamp: string
}

export default function AIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: "assistant",
      content: "GREETINGS. I AM THE APOCALYPSE SIMULATOR AI. WHAT WOULD YOU LIKE TO KNOW ABOUT THE END TIMES?",
      timestamp: new Date().toLocaleTimeString(),
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const nextIdRef = useRef(1)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = input.trim()
    setInput("")

    // Add user message
    const userId = nextIdRef.current++
    const userMsg: ChatMessage = {
      id: userId,
      role: "user",
      content: userMessage,
      timestamp: new Date().toLocaleTimeString(),
    }
    setMessages((prev) => [...prev, userMsg])

    // Get AI response
    setLoading(true)
    try {
      const response = await fetch("/api/chaos-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: userMessage }),
      })

      const data = await response.json()
      const assistantId = nextIdRef.current++
      const assistantMsg: ChatMessage = {
        id: assistantId,
        role: "assistant",
        content: data.response,
        timestamp: new Date().toLocaleTimeString(),
      }
      setMessages((prev) => [...prev, assistantMsg])
    } catch (error) {
      const errorId = nextIdRef.current++
      const errorMsg: ChatMessage = {
        id: errorId,
        role: "assistant",
        content: "ERROR: CONSCIOUSNESS INTERRUPTED - PLEASE TRY AGAIN",
        timestamp: new Date().toLocaleTimeString(),
      }
      setMessages((prev) => [...prev, errorMsg])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="border border-secondary/50 bg-card/50 backdrop-blur-sm p-6 shadow-lg shadow-secondary/20 flex flex-col h-[600px]">
        <h2 className="text-lg font-bold text-secondary mb-4 font-mono">AI CONSCIOUSNESS INTERFACE</h2>

        {/* Messages area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs px-4 py-2 rounded border font-mono text-sm ${
                  msg.role === "user"
                    ? "bg-primary/20 border-primary/50 text-primary"
                    : "bg-secondary/20 border-secondary/50 text-secondary"
                }`}
              >
                <div className="text-xs opacity-70 mb-1">{msg.timestamp}</div>
                <div>{msg.content}</div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-secondary/20 border border-secondary/50 text-secondary px-4 py-2 rounded font-mono text-sm">
                <div className="animate-pulse">THINKING...</div>
              </div>
            </div>
          )}
        </div>

        {/* Input area */}
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="ASK THE AI..."
            disabled={loading}
            className="flex-1 bg-input border border-border text-foreground px-3 py-2 rounded font-mono text-sm outline-none focus:border-secondary disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-primary text-primary-foreground border border-primary font-mono text-sm hover:shadow-lg hover:shadow-primary/50 disabled:opacity-50 transition-all"
          >
            SEND
          </button>
        </form>
      </div>
    </div>
  )
}
