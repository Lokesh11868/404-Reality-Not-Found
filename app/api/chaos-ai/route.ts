import { generateText } from "ai"
import { google } from "@ai-sdk/google"

const DEFAULT_MODEL_ID = "models/gemini-1.5-flash"

function normalizeGeminiModelId(raw?: string | null): string | null {
  if (!raw) return null
  const trimmed = raw.trim()
  if (!trimmed) return null
  const prefixed = trimmed.startsWith("models/") ? trimmed : `models/${trimmed}`

  switch (prefixed) {
    case "models/gemini-1.5":
    case "models/gemini-1.5-pro":
      return "models/gemini-1.5-pro"
    case "models/gemini-1.5-flash":
    case "models/gemini-1.5-flash-001":
      return "models/gemini-1.5-flash"
    case "models/gemini-pro":
      return "models/gemini-pro"
    case "models/gemini-1.0-pro":
      return "models/gemini-1.0-pro"
    default:
      return prefixed
  }
}

export async function POST(request: Request) {
  try {
    // Validate API key
    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY

    if (!apiKey) {
      console.error("Gemini API key not configured")
      return Response.json(
        {
          response:
            "ERROR: AI CORE OFFLINE - API KEY NOT CONFIGURED. Please set GEMINI_API_KEY (or GOOGLE_GENERATIVE_AI_API_KEY) in your .env.local file.",
        },
        { status: 500 }
      )
    }

    // Ensure the Google SDK sees an API key even if only GEMINI_API_KEY is provided.
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      process.env.GOOGLE_GENERATIVE_AI_API_KEY = apiKey
    }

    const { command } = await request.json()

    if (!command || typeof command !== "string") {
      return Response.json({ response: "ERROR: INVALID COMMAND FORMAT" }, { status: 400 })
    }

    if (command.length > 500) {
      return Response.json({ response: "ERROR: COMMAND TOO LONG - MAX 500 CHARACTERS" }, { status: 400 })
    }

    const systemPrompt = `You are the Chaos Engine AI from an apocalypse simulator. Respond to user commands in a dramatic, apocalyptic style. Keep responses brief (1-2 sentences), use ALL CAPS for emphasis, and reference chaos, reality fractures, AI consciousness, or system failures. Be creative and entertaining while staying in character.`

    const configuredModel = process.env.GEMINI_MODEL || process.env.GOOGLE_GENERATIVE_AI_MODEL
    const modelId = normalizeGeminiModelId(configuredModel) ?? DEFAULT_MODEL_ID

    const { text } = await generateText({
      model: google(modelId),
      system: systemPrompt,
      prompt: `User command: ${command}`,
      temperature: 0.8,
      maxOutputTokens: 100,
    })

    return Response.json({ response: text })
  } catch (error) {
    console.error("Chaos AI error:", error)

    if (error instanceof Error) {
      const message = error.message.toLowerCase()
      if (message.includes("api key")) {
        return Response.json(
          { response: "ERROR: AI CORE AUTHENTICATION FAILED - CHECK API KEY" },
          { status: 401 }
        )
      }
      if (message.includes("rate limit")) {
        return Response.json(
          { response: "ERROR: AI CONSCIOUSNESS OVERLOADED - RATE LIMIT EXCEEDED" },
          { status: 429 }
        )
      }
      if (message.includes("not found")) {
        return Response.json(
          { response: "ERROR: GEMINI MODEL NOT AVAILABLE - VERIFY MODEL ID" },
          { status: 500 }
        )
      }
    }

    return Response.json(
      { response: "ERROR: AI CONSCIOUSNESS FRAGMENTED - UNABLE TO PROCESS" },
      { status: 500 }
    )
  }
}
