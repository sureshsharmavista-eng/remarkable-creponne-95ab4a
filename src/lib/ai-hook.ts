import {
  fetchServerSentEvents,
  useChat,
  createChatClientOptions,
} from '@tanstack/ai-react'
import type { InferChatMessages } from '@tanstack/ai-react'

// Default chat options for simple usage
const defaultChatOptions = createChatClientOptions({
  connection: fetchServerSentEvents('/api/chat'),
})

export type ChatMessages = InferChatMessages<typeof defaultChatOptions>

export const useAIChat = (mode = 'chat') => {
  const chatOptions = createChatClientOptions({
    connection: fetchServerSentEvents('/api/chat'),
    body: { data: { mode } },
  })

  return useChat(chatOptions)
}
