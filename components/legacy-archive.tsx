"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Heart, Send, EyeOff } from "lucide-react"

interface Message {
  id: string
  content: string
  author: string
  timestamp: string
  isAnonymous: boolean
  likes: number
}

export default function LegacyArchive() {
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [author, setAuthor] = useState("")
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [likedMessages, setLikedMessages] = useState<Set<string>>(new Set())
  const [broadcastMode, setBroadcastMode] = useState(false)

  // Load messages from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("legacyMessages")
    if (saved) {
      setMessages(JSON.parse(saved))
    } else {
      // Sample messages
      setMessages([
        {
          id: "1",
          content:
            "To whoever finds this: you are not alone. The world may be ending, but human connection transcends all systems.",
          author: "Unknown Traveler",
          timestamp: new Date(Date.now() - 86400000).toISOString(),
          isAnonymous: true,
          likes: 42,
        },
        {
          id: "2",
          content:
            "I want to be remembered for the small moments of kindness. The coffee shared with a stranger. The laugh with a friend.",
          author: "Sarah M.",
          timestamp: new Date(Date.now() - 172800000).toISOString(),
          isAnonymous: false,
          likes: 28,
        },
        {
          id: "3",
          content:
            "If you're reading this, know that beauty existed. In sunsets, in music, in the eyes of those we loved.",
          author: "Anonymous",
          timestamp: new Date(Date.now() - 259200000).toISOString(),
          isAnonymous: true,
          likes: 35,
        },
      ])
    }
  }, [])

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("legacyMessages", JSON.stringify(messages))
    }
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      author: isAnonymous ? "Anonymous" : author || "Unknown",
      timestamp: new Date().toISOString(),
      isAnonymous,
      likes: 0,
    }

    setMessages([message, ...messages])
    setNewMessage("")
    setAuthor("")
    setIsAnonymous(false)
    setShowForm(false)
  }

  const toggleLike = (id: string) => {
    const newLiked = new Set(likedMessages)
    if (newLiked.has(id)) {
      newLiked.delete(id)
    } else {
      newLiked.add(id)
    }
    setLikedMessages(newLiked)

    setMessages(
      messages.map((msg) => (msg.id === id ? { ...msg, likes: msg.likes + (newLiked.has(id) ? 1 : -1) } : msg)),
    )
  }

  const formatDate = (isoString: string) => {
    const date = new Date(isoString)
    return date.toLocaleDateString() + " " + date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4 border-b border-secondary/30 pb-8">
        <h2 className="text-4xl font-bold tracking-wider" style={{ fontFamily: "Orbitron, sans-serif" }}>
          FINAL TRANSMISSIONS
        </h2>
        <p className="text-secondary text-lg font-mono">
          Messages preserved in the digital void. Humanity's last echo.
        </p>
      </div>

      {/* Broadcast Mode Toggle */}
      <div className="flex justify-center gap-4">
        <button
          onClick={() => setBroadcastMode(!broadcastMode)}
          className={`px-6 py-3 font-mono text-sm transition-all border ${
            broadcastMode
              ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/50"
              : "bg-muted text-muted-foreground border-border hover:border-secondary/50"
          }`}
        >
          {broadcastMode ? "BROADCAST MODE: ON" : "BROADCAST MODE: OFF"}
        </button>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-3 font-mono text-sm bg-secondary text-secondary-foreground border border-secondary hover:shadow-lg hover:shadow-secondary/50 transition-all"
        >
          {showForm ? "CANCEL" : "LEAVE MESSAGE"}
        </button>
      </div>

      {/* Message Form */}
      {showForm && (
        <div className="bg-muted/50 border border-secondary/50 p-6 space-y-4 backdrop-blur-sm">
          <h3 className="text-xl font-bold font-mono text-secondary">COMPOSE TRANSMISSION</h3>

          <div className="space-y-3">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Your final message to the void..."
              className="w-full bg-background border border-border p-4 font-mono text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-secondary focus:shadow-lg focus:shadow-secondary/30 resize-none h-32"
            />

            <div className="flex gap-4">
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Your name (optional)"
                disabled={isAnonymous}
                className="flex-1 bg-background border border-border p-3 font-mono text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-secondary disabled:opacity-50"
              />
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm font-mono text-secondary">Anonymous</span>
              </label>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-primary text-primary-foreground py-3 font-mono font-bold hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center justify-center gap-2"
            >
              <Send size={18} />
              TRANSMIT MESSAGE
            </button>
          </div>
        </div>
      )}

      {/* Messages Grid */}
      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground font-mono">
            No messages yet. Be the first to leave a transmission.
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`border p-6 space-y-3 transition-all hover:shadow-lg ${
                broadcastMode
                  ? "bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/50 shadow-lg shadow-primary/30"
                  : "bg-muted/30 border-secondary/30 hover:border-secondary/50"
              }`}
            >
              {/* Message Content */}
              <p className="text-foreground leading-relaxed italic">{message.content}</p>

              {/* Metadata */}
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="space-y-1">
                  <p className="text-sm font-mono text-secondary">
                    {message.isAnonymous ? (
                      <span className="flex items-center gap-1">
                        <EyeOff size={14} /> {message.author}
                      </span>
                    ) : (
                      message.author
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono">{formatDate(message.timestamp)}</p>
                </div>

                {/* Like Button */}
                <button
                  onClick={() => toggleLike(message.id)}
                  className={`flex items-center gap-2 px-4 py-2 transition-all ${
                    likedMessages.has(message.id) ? "text-primary" : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  <Heart size={18} fill={likedMessages.has(message.id) ? "currentColor" : "none"} />
                  <span className="text-sm font-mono">{message.likes}</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Broadcast Info */}
      {broadcastMode && (
        <div className="bg-primary/10 border border-primary/50 p-4 text-center font-mono text-sm text-primary">
          BROADCAST MODE ACTIVE - All new messages will be highlighted across the network
        </div>
      )}
    </div>
  )
}
