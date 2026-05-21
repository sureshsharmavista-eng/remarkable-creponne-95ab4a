import { useEffect, useMemo, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  Code2,
  Image,
  MessageSquareText,
  Music2,
  Send,
  Sparkles,
  Square,
  Video,
} from 'lucide-react'
import { Streamdown } from 'streamdown'

import { useAIChat } from '@/lib/ai-hook'
import type { ChatMessages } from '@/lib/ai-hook'

const modes = [
  {
    id: 'chat',
    label: 'Chat',
    icon: MessageSquareText,
    prompt: 'Ask AadvikDeepMind anything',
  },
  {
    id: 'code',
    label: 'Codex Blocks',
    icon: Code2,
    prompt: 'Describe the app, fix, or code block to generate',
  },
  {
    id: 'image',
    label: 'Images',
    icon: Image,
    prompt: 'Describe the image prompt or visual system',
  },
  {
    id: 'music',
    label: 'Music',
    icon: Music2,
    prompt: 'Describe the song, beat, lyrics, or sound',
  },
  {
    id: 'video',
    label: 'Video',
    icon: Video,
    prompt: 'Describe the script, shots, or video concept',
  },
] as const

function Messages({ messages }: { messages: ChatMessages }) {
  const messagesContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight
    }
  }, [messages])

  if (!messages.length) {
    return null
  }

  return (
    <div ref={messagesContainerRef} className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto grid w-full max-w-5xl gap-5 px-4 py-6">
        {messages.map((message) => (
          <article
            key={message.id}
            className={`message ${message.role === 'assistant' ? 'assistant' : 'user'}`}
          >
            <div className="message-badge">
              {message.role === 'assistant' ? 'AD' : 'You'}
            </div>
            <div className="message-body">
              {message.parts.map((part, index) => {
                if (part.type === 'text' && part.content) {
                  return (
                    <div className="prose prose-invert max-w-none" key={index}>
                      <Streamdown>{part.content}</Streamdown>
                    </div>
                  )
                }
                return null
              })}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

function Home() {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState<(typeof modes)[number]['id']>('chat')
  const { messages, sendMessage, isLoading, stop } = useAIChat(mode)

  const activeMode = useMemo(
    () => modes.find((item) => item.id === mode) || modes[0],
    [mode],
  )

  return (
    <main className="min-h-screen bg-[var(--page)] text-[var(--ink)]">
      <div className="texture" />
      <section className="relative grid min-h-screen grid-rows-[auto_1fr_auto]">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5">
          <div className="brand">
            <span className="brand-mark">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="eyebrow">Gemini via Netlify AI Gateway</p>
              <h1>AadvikDeepMind</h1>
            </div>
          </div>
          <div className="status-pill">No user API key needed</div>
        </header>

        <div className="mx-auto flex w-full max-w-6xl flex-col px-4">
          {messages.length === 0 ? (
            <div className="hero-grid">
              <div className="hero-copy">
                <p className="eyebrow">Creator console</p>
                <h2>Generate answers, code, and production prompts in clean blocks.</h2>
                <p>
                  AadvikDeepMind uses Gemini from server-side Netlify compute, so
                  visitors can create without bringing their own Gemini key.
                </p>
              </div>
              <div className="capability-panel" aria-label="Creation modes">
                {modes.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMode(item.id)}
                      className={mode === item.id ? 'mode active' : 'mode'}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <Messages messages={messages} />
          )}
        </div>

        <footer className="sticky bottom-0 z-10 border-t border-white/10 bg-[rgba(16,18,17,0.82)] px-4 py-4 backdrop-blur-xl">
          <div className="mx-auto w-full max-w-5xl">
            {isLoading && (
              <div className="mb-3 flex justify-center">
                <button onClick={stop} className="stop-button" type="button">
                  <Square className="h-4 w-4 fill-current" />
                  Stop
                </button>
              </div>
            )}
            <form
              onSubmit={(event) => {
                event.preventDefault()
                if (input.trim()) {
                  sendMessage(input)
                  setInput('')
                }
              }}
              className="composer"
            >
              <div className="mode-strip">
                {modes.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMode(item.id)}
                      className={mode === item.id ? 'chip active' : 'chip'}
                      title={item.label}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>
              <div className="input-row">
                <input
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder={activeMode.prompt}
                  disabled={isLoading}
                />
                <button type="submit" disabled={!input.trim() || isLoading}>
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </form>
          </div>
        </footer>
      </section>
    </main>
  )
}

export const Route = createFileRoute('/')({
  component: Home,
})
