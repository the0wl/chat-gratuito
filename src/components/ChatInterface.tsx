import { useState } from 'react'
import { Settings, Trash2 } from 'lucide-react'
import { MessageList } from './MessageList'
import { MessageInput } from './MessageInput'
import { ModelSelector } from './ModelSelector'
import { SettingsModal } from './SettingsModal'
import { ThemeToggle } from './ThemeToggle'
import { sendGemini } from '../services/gemini'
import { sendGroq } from '../services/groq'
import { sendClaude } from '../services/claude'
import type { Message, ModelId, ApiKeys } from '../types'

interface Props {
  dark: boolean
  onToggleTheme: () => void
}

const STORAGE_KEY = 'chat_api_keys'

function loadKeys(): ApiKeys {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return { gemini: '', groq: '', claude: '' }
}

function saveKeys(keys: ApiKeys) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(keys))
}

export function ChatInterface({ dark, onToggleTheme }: Props) {
  const [model, setModel] = useState<ModelId>('gemini')
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  const [apiKeys, setApiKeys] = useState<ApiKeys>(loadKeys)

  async function handleSend(text: string) {
    const key = apiKeys[model]
    if (!key.trim()) {
      setError(`Configure a chave de API para ${model === 'gemini' ? 'Gemini' : model === 'groq' ? 'Groq' : 'Claude'} nas configurações (⚙️).`)
      return
    }

    setError(null)
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    }
    const updated = [...messages, userMsg]
    setMessages(updated)
    setLoading(true)

    try {
      let reply: string
      if (model === 'gemini') reply = await sendGemini(updated, key)
      else if (model === 'groq') reply = await sendGroq(updated, key)
      else reply = await sendClaude(updated, key)

      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: 'assistant', content: reply, timestamp: new Date() },
      ])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro desconhecido ao contatar a API.')
    } finally {
      setLoading(false)
    }
  }

  function handleSaveKeys(keys: ApiKeys) {
    setApiKeys(keys)
    saveKeys(keys)
  }

  function clearChat() {
    setMessages([])
    setError(null)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
            AI
          </div>
          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">Chat IA</span>
        </div>

        <ModelSelector selected={model} onChange={setModel} />

        <div className="flex items-center gap-1">
          {messages.length > 0 && (
            <button
              onClick={clearChat}
              title="Limpar conversa"
              className="p-2 rounded-lg text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <Trash2 size={18} />
            </button>
          )}
          <ThemeToggle dark={dark} onToggle={onToggleTheme} />
          <button
            onClick={() => setShowSettings(true)}
            title="Configurações de API"
            className="p-2 rounded-lg text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <Settings size={18} />
          </button>
        </div>
      </header>

      {/* Error banner */}
      {error && (
        <div className="mx-4 mt-3 px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-sm text-red-700 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Messages */}
      <MessageList messages={messages} loading={loading} />

      {/* Input */}
      <MessageInput onSend={handleSend} disabled={loading} />

      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal
          keys={apiKeys}
          onSave={handleSaveKeys}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  )
}
