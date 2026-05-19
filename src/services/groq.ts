import type { Message } from '../types'

export async function sendGroq(messages: Message[], apiKey: string): Promise<string> {
  const payload = {
    model: 'llama3-8b-8192',
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
  }

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message ?? `Groq error ${res.status}`)
  }

  const data = await res.json()
  return data.choices?.[0]?.message?.content ?? '(sem resposta)'
}
