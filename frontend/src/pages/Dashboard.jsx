import { Link } from 'react-router-dom';
import { Bell, Calendar, MessageSquare, Star, Users, Zap, TrendingUp, ArrowRight, Clock } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { sampleServices } from '../data/mockData';

const mockBookings = [
  { id: 1, service: 'Scam Prevention Consultation', provider: 'Alex Johnson', date: '2025-07-20', time: '10:00 AM', status: 'upcoming', price: 49.99 },
  { id: 2, service: 'Cybersecurity Audit', provider: 'David Chen', date: '2025-07-15', time: '02:00 PM', status: 'completed', price: 79.99 },
  { id: 3, service: 'Financial Fraud Protection', provider: 'Sarah Williams', date: '2025-07-25', time: '11:00 AM', status: 'upcoming', price: 59.99 },
];

const statusColors = {
  upcoming: { bg: 'rgba(0,217,255,0.1)', color: 'var(--neon-cyan)', border: 'rgba(0,217,255,0.3)' },
  completed: { bg: 'rgba(0,255,159,0.1)', color: 'var(--neon-green)', border: 'rgba(0,255,159,0.3)' },
  cancelled: { bg: 'rgba(255,0,110,0.1)', color: 'var(--neon-pink)', border: 'rgba(255,0,110,0.3)' },
};

export default function Dashboard() {
  const { user, subscription } = useAuthStore();
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const stats = [
    { icon: Calendar, label: 'Total Bookings', value: '12', change: '+3 this month', color: 'var(--neon-cyan)' },
    { icon: MessageSquare, label: 'Messages', value: '5', change: '2 unread', color: 'var(--neon-purple)' },
    { icon: Star, label: 'My Rating', value: '4.8', change: 'Based on 24 reviews', color: 'yellow' },
    { icon: Users, label: 'Connections', value: '38', change: '+5 this week', color: 'var(--neon-green)' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-20" style={{ background: 'var(--bg-dark)' }}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Welcome back, <span className="gradient-text">{user?.name || user?.email?.split('@')[0] || 'User'}</span>!
            </h1>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>{today}</p>
          </div>
          <div className="flex items-center gap-3">
            {subscription === 'premium' ? (
              <span className="px-4 py-1.5 rounded-full text-xs font-bold" style={{ background: 'linear-gradient(135deg, #00D9FF, #0066FF)', color: '#0A0E27', fontFamily: 'Orbitron, sans-serif' }}>
                ⭐ PREMIUM
              </span>
            ) : null}
            <button className="relative p-2 rounded-lg transition-all hover:scale-110" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
              <Bell size={20} style={{ color: 'var(--text-muted)' }} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full" />
            </button>
          </div>
        </div>

        {/* Upgrade Banner for Free Users */}
        {subscription === 'free' && (
          <div className="rounded-xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ background: 'linear-gradient(135deg, rgba(0,217,255,0.08), rgba(255,0,255,0.08))', border: '1px solid rgba(0,217,255,0.2)' }}>
            <div className="flex items-center gap-3">
              <Zap size={24} style={{ color: 'var(--neon-cyan)', flexShrink: 0 }} />
              <div>
                <div className="font-bold text-white text-sm" style={{ fontFamily: 'Orbitron, sans-serif' }}>Upgrade to Premium</div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Get unlimited bookings, direct messaging & AI Safety Assistant</div>
              </div>
            </div>
            <Link to="/subscription" className="btn-primary whitespace-nowrap flex items-center gap-2 text-sm py-2 px-5">
              <Zap size={14} /> Upgrade Now
            </Link>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(({ icon: Icon, label, value, change, color }) => (
            <div key={label} className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <Icon size={20} style={{ color }} />
                <TrendingUp size={14} style={{ color: 'var(--neon-green)', opacity: 0.7 }} />
              </div>
              <div className="text-2xl font-black text-white mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>{value}</div>
              <div className="text-xs font-semibold text-white mb-0.5">{label}</div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{change}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Upcoming Bookings */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem' }}>Upcoming Bookings</h2>
              <Link to="/services" className="text-sm neon-text-cyan hover:underline flex items-center gap-1">
                Browse more <ArrowRight size={14} />
              </Link>
            </div>
            <div className="space-y-3">
              {mockBookings.map(booking => {
                const statusStyle = statusColors[booking.status] || statusColors.upcoming;
                return (
                  <div key={booking.id} className="card p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--bg-tertiary)' }}>
                        <Calendar size={18} style={{ color: 'var(--neon-cyan)' }} />
                      </div>
                      <div>
                        <div className="font-semibold text-white text-sm">{booking.service}</div>
                        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>with {booking.provider}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock size={11} style={{ color: 'var(--text-muted)' }} />
                          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{booking.date} · {booking.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="font-bold text-sm neon-text-cyan">${booking.price}</span>
                      <span className="text-xs px-2.5 py-1 rounded-full font-semibold capitalize" style={{ background: statusStyle.bg, color: statusStyle.color, border: `1px solid ${statusStyle.border}` }}>
                        {booking.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Panel */}
          <div className="space-y-5">
            {/* Quick Actions */}
            <div className="card p-5">
              <h3 className="font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>Quick Actions</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Book Expert', icon: Calendar, to: '/services' },
                  { label: 'Messages', icon: MessageSquare, to: '/messages' },
                  { label: 'Profile', icon: Users, to: '/profile' },
                  { label: 'Upgrade', icon: Zap, to: '/subscription' },
                ].map(({ label, icon: Icon, to }) => (
                  <Link key={label} to={to} className="flex flex-col items-center gap-2 p-3 rounded-xl text-xs font-semibold transition-all hover:scale-105" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,217,255,0.3)'; e.currentTarget.style.color = 'var(--neon-cyan)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
                  >
                    <Icon size={18} />
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Messages Preview */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>Messages</h3>
                <Link to="/messages" className="text-xs neon-text-cyan">View all</Link>
              </div>
              {[
                { name: 'Alex Johnson', msg: 'See you at our next session!', time: '2h ago', unread: true },
                { name: 'David Chen', msg: 'Report is ready for review.', time: '1d ago', unread: false },
              ].map((msg, i) => (
                <div key={i} className="flex items-center gap-3 py-2.5" style={{ borderBottom: i === 0 ? '1px solid var(--border)' : 'none' }}>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0" style={{ background: 'linear-gradient(135deg, #00D9FF, #FF00FF)', color: '#0A0E27' }}>
                    {msg.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{msg.name}</div>
                    <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{msg.msg}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{msg.time}</div>
                    {msg.unread && <div className="w-2 h-2 rounded-full ml-auto mt-1" style={{ background: 'var(--neon-cyan)' }} />}
                  </div>
                </div>
              ))}
            </div>

            {/* Recommended */}
            <div className="card p-5">
              <h3 className="font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>Recommended</h3>
              {sampleServices.slice(0, 2).map(s => (
                <Link key={s.id} to={`/services/${s.id}`} className="flex items-center gap-3 py-2.5 group" style={{ borderBottom: '1px solid var(--border)' }}>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0" style={{ background: 'linear-gradient(135deg, #00D9FF, #0066FF)', color: '#0A0E27' }}>
                    {s.provider.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-white truncate group-hover:neon-text-cyan">{s.title}</div>
                    <div className="text-xs neon-text-cyan">${s.price}</div>
                  </div>
                  <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
