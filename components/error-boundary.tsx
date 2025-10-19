"use client"

import type React from "react"
import { Component, type ReactNode } from "react"

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <div className="border border-red-500/50 bg-card/50 backdrop-blur-sm p-8 max-w-2xl w-full shadow-lg shadow-red-500/20">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">⚠</span>
              <h2 className="text-2xl font-bold text-red-500 font-mono">CRITICAL SYSTEM FAILURE</h2>
            </div>

            <div className="space-y-4">
              <p className="text-foreground font-mono">
                REALITY BREACH DETECTED - The apocalypse simulator has encountered a catastrophic error.
              </p>

              {this.state.error && (
                <div className="bg-background/50 border border-border p-4 rounded">
                  <div className="text-xs text-muted-foreground mb-2 font-mono">ERROR MESSAGE</div>
                  <div className="text-sm text-red-400 font-mono break-all">{this.state.error.message}</div>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => this.setState({ hasError: false, error: undefined })}
                  className="flex-1 px-4 py-3 bg-secondary text-secondary-foreground border border-secondary font-mono text-sm hover:shadow-lg hover:shadow-secondary/50 transition-all"
                >
                  ATTEMPT RECOVERY
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="flex-1 px-4 py-3 bg-primary text-primary-foreground border border-primary font-mono text-sm hover:shadow-lg hover:shadow-primary/50 transition-all"
                >
                  REBOOT SYSTEM
                </button>
              </div>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
