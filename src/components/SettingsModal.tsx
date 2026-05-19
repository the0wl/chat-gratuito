import { useState } from 'react'
import { X, Eye, EyeOff } from 'lucide-react'
import type { ApiKeys } from '../types'

interface Props {
  keys: ApiKeys
  onSave: (keys: ApiKeys) => void
  onClose: () => void
}

interface FieldConfig {
  id: keyof ApiKeys
  label: string
  placeholder: string
  link: string
  linkLabel: string
}

const FIELDS: FieldConfig[] = [
  {
    id: 'gemini',
    label: 'Gemini API Key',
    placeholder: 'AIza...',
    link: 'https://aistudio.google.com/app/apikey',
    linkLabel: 'Google AI Studio',
  },
  {
    id: 'groq',
    label: 'Groq API Key',
    placeholder: 'gsk_...',
    link: 'https://console.groq.com/keys',
    linkLabel: 'Groq Console',
  },
  {
    id: 'claude',
    label: 'Anthropic API Key',
    placeholder: 'sk-ant-...',
    link: 'https://console.anthropic.com/settings/api-keys',
    linkLabel: 'Anthropic Console',
  },
]

export function SettingsModal({ keys, onSave, onClose }: Props) {
  const [draft, setDraft] = useState<ApiKeys>({ ...keys })
  const [visible, setVisible] = useState<Record<keyof ApiKeys, boolean>>({
    gemini: false,
    groq: false,
    claude: false,
  })

  function toggle(field: keyof ApiKeys) {
    setVisible((v) => ({ ...v, [field]: !v[field] }))
  }

  function handleSave() {
    onSave(draft)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            Configurar chaves de API
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Fields */}
        <div className="px-6 py-5 space-y-5">
          {FIELDS.map((f) => (
            <div key={f.id}>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {f.label}
                </label>
                <a
                  href={f.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-blue-500 hover:underline"
                >
                  Obter chave → {f.linkLabel}
                </a>
              </div>
              <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2.5">
                <input
                  type={visible[f.id] ? 'text' : 'password'}
                  value={draft[f.id]}
                  onChange={(e) => setDraft((d) => ({ ...d, [f.id]: e.target.value }))}
                  placeholder={f.placeholder}
                  className="flex-1 bg-transparent text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none"
                  autoComplete="off"
                  spellCheck={false}
                />
                <button
                  type="button"
                  onClick={() => toggle(f.id)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  {visible[f.id] ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-xl hover:opacity-80 transition-opacity"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  )
}
