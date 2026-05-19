import type { Message } from '../types'

export async function sendClaude(messages: Message[], apiKey: string): Promise<string> {
  const payload = {
    model: 'claude-sonnet-4-5',
    max_tokens: 1024,
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
  }

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      // Required to allow direct browser calls (CORS bypass for local use)
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message ?? `Claude error ${res.status}`)
  }

  const data = await res.json()
  return data.content?.[0]?.text ?? '(sem resposta)'
}
