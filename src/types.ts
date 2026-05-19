export type ModelId = 'gemini' | 'groq' | 'claude'

export interface Model {
  id: ModelId
  label: string
  description: string
  free: boolean
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface ApiKeys {
  gemini: string
  groq: string
  claude: string
}

export const MODELS: Model[] = [
  { id: 'gemini', label: 'Gemini Flash 1.5', description: 'Google — Gratuito', free: true },
  { id: 'groq',   label: 'Groq (Llama 3)',  description: 'Meta via Groq — Gratuito', free: true },
  { id: 'claude', label: 'Claude Sonnet 4', description: 'Anthropic — Pago', free: false },
]
