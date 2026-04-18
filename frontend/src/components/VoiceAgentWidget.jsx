import { useState, useRef, useEffect } from 'react';
import { Mic, X, Send, MessageSquare, ChevronDown } from 'lucide-react';

const quickActions = ['Report a scam', 'Find an expert', 'Check my security', 'Upgrade to Premium'];

export default function VoiceAgentWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I\'m your Trust & Safety AI assistant. How can I help you stay safe today?' }
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);
  const apiKey = import.meta.env.VITE_VAPI_API_KEY;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text }]);
    setInputText('');
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: `I understand you're asking about "${text}". Our experts can help! ${apiKey ? 'Connecting you with VAPI...' : 'Please configure VAPI to enable full AI responses.'}`
      }]);
    }, 800);
  };

  const toggleListening = () => {
    setIsListening(prev => !prev);
    if (!isListening) {
      setTimeout(() => setIsListening(false), 5000);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          className="glassmorphism rounded-2xl overflow-hidden flex flex-col animate-fade-in-up"
          style={{ width: 380, height: 500, border: '1px solid rgba(0,217,255,0.3)', boxShadow: '0 0 40px rgba(0,217,255,0.15)' }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between p-4"
            style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-tertiary)' }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="font-semibold text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>
                AI Safety Assistant
              </span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
              <ChevronDown size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className="max-w-[80%] px-3 py-2 rounded-xl text-sm"
                  style={{
                    background: msg.role === 'user'
                      ? 'linear-gradient(135deg, #00D9FF, #0066FF)'
                      : 'var(--bg-tertiary)',
                    color: msg.role === 'user' ? '#0A0E27' : 'var(--text-primary)',
                    border: msg.role === 'assistant' ? '1px solid var(--border)' : 'none',
                    fontWeight: msg.role === 'user' ? 600 : 400,
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick actions */}
          <div className="px-4 pb-2 flex flex-wrap gap-2">
            {quickActions.map((action) => (
              <button
                key={action}
                onClick={() => sendMessage(action)}
                className="text-xs px-3 py-1 rounded-full transition-all hover:scale-105"
                style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)', color: 'var(--neon-cyan)' }}
              >
                {action}
              </button>
            ))}
          </div>

          {/* Input */}
          <div
            className="flex items-center gap-2 p-4"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <input
              type="text"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage(inputText)}
              placeholder="Ask anything..."
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: 'var(--text-primary)' }}
            />
            <button
              onClick={() => sendMessage(inputText)}
              className="text-cyan-400 hover:text-white transition-colors"
            >
              <Send size={18} />
            </button>
            <button
              onClick={toggleListening}
              className={`transition-colors ${isListening ? 'text-red-400 animate-pulse' : 'text-gray-400 hover:text-cyan-400'}`}
            >
              <Mic size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-110 animate-glow-pulse"
        style={{
          background: 'linear-gradient(135deg, #00D9FF, #0066FF)',
          boxShadow: '0 0 20px rgba(0,217,255,0.4)',
        }}
      >
        {isOpen
          ? <X size={24} color="#0A0E27" />
          : isListening
          ? <Mic size={24} color="#0A0E27" className="animate-pulse" />
          : <MessageSquare size={24} color="#0A0E27" />
        }
      </button>
    </div>
  );
}
