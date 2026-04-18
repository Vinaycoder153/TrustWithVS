import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile, Search, MoreVertical, Check, CheckCheck } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

const mockConversations = [
  { id: 1, name: 'Alex Johnson', specialty: 'Scam Prevention', lastMsg: 'See you at the session!', time: '2h ago', unread: 2, online: true },
  { id: 2, name: 'David Chen', specialty: 'Cybersecurity', lastMsg: 'Report is ready for review.', time: '1d ago', unread: 0, online: false },
  { id: 3, name: 'Sarah Williams', specialty: 'Financial Fraud', lastMsg: 'Thanks for the session!', time: '2d ago', unread: 0, online: true },
  { id: 4, name: 'Maria Garcia', specialty: 'Fake News', lastMsg: 'Check out this resource.', time: '3d ago', unread: 1, online: false },
];

const mockMessages = {
  1: [
    { id: 1, from: 'other', text: 'Hi! Looking forward to our consultation tomorrow.', time: '10:00 AM', read: true },
    { id: 2, from: 'me', text: 'Me too! I have a few specific concerns about phishing emails I\'ve been receiving.', time: '10:05 AM', read: true },
    { id: 3, from: 'other', text: 'Perfect. Please forward any suspicious emails to the session. We can analyze them together.', time: '10:07 AM', read: true },
    { id: 4, from: 'me', text: 'Will do! See you at 10 AM.', time: '10:10 AM', read: true },
    { id: 5, from: 'other', text: 'See you at the session! 👍', time: '2h ago', read: false },
  ],
  2: [
    { id: 1, from: 'other', text: 'Your cybersecurity audit report is complete.', time: 'Yesterday', read: true },
    { id: 2, from: 'other', text: 'Report is ready for review.', time: 'Yesterday', read: true },
  ],
};

export default function Messages() {
  const { user } = useAuthStore();
  const [activeConv, setActiveConv] = useState(mockConversations[0]);
  const [messages, setMessages] = useState(mockMessages[1] || []);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const selectConversation = (conv) => {
    setActiveConv(conv);
    setMessages(mockMessages[conv.id] || []);
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    const msg = { id: Date.now(), from: 'me', text: newMessage, time: 'Just now', read: false };
    setMessages(prev => [...prev, msg]);
    setNewMessage('');
    // Simulate reply
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, from: 'other', text: 'Thanks for your message! I\'ll get back to you shortly.', time: 'Just now', read: false }]);
    }, 2000);
  };

  const filteredConvs = mockConversations.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen pt-16 flex" style={{ background: 'var(--bg-dark)' }}>
      {/* Sidebar */}
      <div className="w-full md:w-80 flex flex-col flex-shrink-0" style={{ background: 'var(--bg-secondary)', borderRight: '1px solid var(--border)' }}>
        <div className="p-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <h2 className="font-bold text-white mb-3" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem' }}>Messages</h2>
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="input-field pl-9 py-2 text-sm"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredConvs.map(conv => (
            <button
              key={conv.id}
              onClick={() => selectConversation(conv)}
              className="w-full flex items-center gap-3 p-4 text-left transition-all"
              style={{
                background: activeConv.id === conv.id ? 'var(--bg-tertiary)' : 'transparent',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <div className="relative flex-shrink-0">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: 'linear-gradient(135deg, #00D9FF, #FF00FF)', color: '#0A0E27' }}>
                  {conv.name[0]}
                </div>
                {conv.online && <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2" style={{ background: 'var(--neon-green)', borderColor: 'var(--bg-secondary)' }} />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-sm font-semibold text-white truncate">{conv.name}</span>
                  <span className="text-xs ml-2 flex-shrink-0" style={{ color: 'var(--text-muted)' }}>{conv.time}</span>
                </div>
                <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{conv.lastMsg}</div>
              </div>
              {conv.unread > 0 && (
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: 'var(--neon-cyan)', color: '#0A0E27' }}>
                  {conv.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Panel */}
      <div className="hidden md:flex flex-1 flex-col">
        {/* Chat Header */}
        <div className="flex items-center justify-between px-6 py-4" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold" style={{ background: 'linear-gradient(135deg, #00D9FF, #FF00FF)', color: '#0A0E27' }}>
                {activeConv.name[0]}
              </div>
              {activeConv.online && <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2" style={{ background: 'var(--neon-green)', borderColor: 'var(--bg-secondary)' }} />}
            </div>
            <div>
              <div className="font-bold text-white text-sm" style={{ fontFamily: 'Orbitron, sans-serif' }}>{activeConv.name}</div>
              <div className="text-xs" style={{ color: activeConv.online ? 'var(--neon-green)' : 'var(--text-muted)' }}>
                {activeConv.online ? '● Online' : 'Offline'} · {activeConv.specialty}
              </div>
            </div>
          </div>
          <button className="text-gray-400 hover:text-white transition-colors"><MoreVertical size={20} /></button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
              {msg.from !== 'me' && (
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs mr-2 flex-shrink-0 self-end" style={{ background: 'linear-gradient(135deg, #00D9FF, #FF00FF)', color: '#0A0E27' }}>
                  {activeConv.name[0]}
                </div>
              )}
              <div className="max-w-[70%]">
                <div
                  className="px-4 py-3 rounded-2xl text-sm"
                  style={{
                    background: msg.from === 'me' ? 'linear-gradient(135deg, #00D9FF, #0066FF)' : 'var(--bg-tertiary)',
                    color: msg.from === 'me' ? '#0A0E27' : 'var(--text-primary)',
                    border: msg.from !== 'me' ? '1px solid var(--border)' : 'none',
                    fontWeight: msg.from === 'me' ? 500 : 400,
                  }}
                >
                  {msg.text}
                </div>
                <div className={`flex items-center gap-1 mt-1 ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{msg.time}</span>
                  {msg.from === 'me' && (msg.read ? <CheckCheck size={12} style={{ color: 'var(--neon-cyan)' }} /> : <Check size={12} style={{ color: 'var(--text-muted)' }} />)}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3 rounded-xl px-4 py-3" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)' }}>
            <button className="text-gray-400 hover:text-cyan-400 transition-colors flex-shrink-0"><Paperclip size={18} /></button>
            <input
              type="text"
              value={newMessage}
              onChange={e => setNewMessage(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: 'var(--text-primary)' }}
            />
            <button className="text-gray-400 hover:text-cyan-400 transition-colors flex-shrink-0"><Smile size={18} /></button>
            <button
              onClick={sendMessage}
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all hover:scale-110"
              style={{ background: 'linear-gradient(135deg, #00D9FF, #0066FF)' }}
            >
              <Send size={14} color="#0A0E27" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile: show only conversation list */}
      <div className="flex md:hidden flex-1 items-center justify-center text-center px-6">
        <div>
          <div className="text-4xl mb-3">💬</div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Select a conversation to start chatting</p>
        </div>
      </div>
    </div>
  );
}
