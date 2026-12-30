import { useState, useRef, useEffect, useCallback } from 'react'
import { Sparkles, Send, X, Bot, User, Loader2 } from 'lucide-react'
import { queryAI } from '../../services/codebaseService'

const SUGGESTED_PROMPTS = [
  'Explain this codebase',
  'Show the main dependencies',
  'Find highly connected modules',
  'Check for circular dependencies',
  'Explain the selected component',
]

export default function AIAssistant({ isOpen, onClose, selectedNode }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Hello! I can help you understand this codebase. Ask me anything about the project structure, dependencies, or select a node and ask me to explain it.\n\n*Demo mode — responses are generated from sample data.*',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSend = useCallback(async (text) => {
    const prompt = text || input
    if (!prompt.trim() || loading) return

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: prompt.trim(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const response = await queryAI(prompt, selectedNode)
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content: response,
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          content: 'Sorry, something went wrong. Please try again.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }, [input, loading, selectedNode])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!isOpen) return null

  return (
    <div className="sc-assistant-overlay" onClick={onClose}>
      <div className="sc-assistant" onClick={(e) => e.stopPropagation()}>
        <div className="sc-assistant__header">
          <div className="sc-assistant__title">
            <Sparkles size={16} />
            <span>AI Assistant</span>
            <span className="sc-assistant__demo-badge">Demo</span>
          </div>
          <button className="sc-assistant__close" onClick={onClose} title="Close" aria-label="Close assistant">
            <X size={16} />
          </button>
        </div>

        {selectedNode && (
          <div className="sc-assistant__context">
            <span>Context:</span>
            <strong>{selectedNode.data?.title}</strong>
            <span className="sc-assistant__context-badge">{selectedNode.data?.category}</span>
          </div>
        )}

        <div className="sc-assistant__messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`sc-assistant__msg sc-assistant__msg--${msg.role}`}>
              <div className="sc-assistant__msg-avatar">
                {msg.role === 'assistant' ? <Bot size={14} /> : <User size={14} />}
              </div>
              <div className="sc-assistant__msg-content">
                {msg.content.split('\n').map((line, i) => (
                  <p key={i}>{line || '\u00A0'}</p>
                ))}
              </div>
            </div>
          ))}
          {loading && (
            <div className="sc-assistant__msg sc-assistant__msg--assistant">
              <div className="sc-assistant__msg-avatar"><Bot size={14} /></div>
              <div className="sc-assistant__msg-loading">
                <Loader2 size={14} className="sc-spin" />
                <span>Analyzing...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="sc-assistant__prompts">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              className="sc-assistant__prompt-btn"
              onClick={() => handleSend(prompt)}
              disabled={loading}
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="sc-assistant__input-row">
          <input
            ref={inputRef}
            type="text"
            placeholder="Ask about this codebase..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <button
            className="sc-assistant__send"
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            title="Send"
            aria-label="Send message"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}

