import { useState } from 'react';
import { Users, BookOpen, Star, Shield, TrendingUp, Search, Check, X, Eye, MoreVertical, AlertTriangle } from 'lucide-react';
import { sampleProviders } from '../data/mockData';

const adminStats = [
  { icon: Users, label: 'Total Users', value: '52,847', change: '+1,234 this month', color: 'var(--neon-cyan)' },
  { icon: BookOpen, label: 'Active Services', value: '1,284', change: '+45 this week', color: 'var(--neon-purple)' },
  { icon: Star, label: 'Avg Rating', value: '4.82', change: 'Up 0.03 from last month', color: 'yellow' },
  { icon: Shield, label: 'Scams Reported', value: '10,547', change: '+327 this week', color: 'var(--neon-green)' },
];

const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'client', status: 'active', joined: '2025-01-15' },
  { id: 2, name: 'Alex Johnson', email: 'alex@example.com', role: 'provider', status: 'active', joined: '2024-11-20' },
  { id: 3, name: 'Spam User', email: 'spam@bad.com', role: 'client', status: 'suspended', joined: '2025-06-01' },
  { id: 4, name: 'Maria Garcia', email: 'maria@example.com', role: 'provider', status: 'active', joined: '2024-10-05' },
  { id: 5, name: 'New User', email: 'new@example.com', role: 'client', status: 'pending', joined: '2025-07-10' },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState('overview');
  const [userSearch, setUserSearch] = useState('');

  const filtered = mockUsers.filter(u =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const statusColors = {
    active: { bg: 'rgba(0,255,159,0.1)', color: 'var(--neon-green)', border: 'rgba(0,255,159,0.3)' },
    suspended: { bg: 'rgba(255,0,110,0.1)', color: 'var(--neon-pink)', border: 'rgba(255,0,110,0.3)' },
    pending: { bg: 'rgba(0,217,255,0.1)', color: 'var(--neon-cyan)', border: 'rgba(0,217,255,0.3)' },
  };

  return (
    <div className="min-h-screen pt-20 pb-20" style={{ background: 'var(--bg-dark)' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,0,255,0.15)', border: '1px solid rgba(255,0,255,0.3)' }}>
            <Shield size={20} style={{ color: 'var(--neon-purple)' }} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>Admin Panel</h1>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Platform management & oversight</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {['overview', 'users', 'services', 'metrics'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-5 py-2 rounded-lg text-sm font-semibold capitalize whitespace-nowrap transition-all"
              style={{
                background: activeTab === tab ? 'linear-gradient(135deg, #FF00FF22, #0066FF22)' : 'var(--bg-secondary)',
                color: activeTab === tab ? 'var(--neon-purple)' : 'var(--text-muted)',
                border: `1px solid ${activeTab === tab ? 'rgba(255,0,255,0.3)' : 'var(--border)'}`,
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {adminStats.map(({ icon: Icon, label, value, change, color }) => (
                <div key={label} className="card p-5">
                  <Icon size={20} style={{ color }} className="mb-3" />
                  <div className="text-2xl font-black text-white mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>{value}</div>
                  <div className="text-xs font-semibold text-white mb-0.5">{label}</div>
                  <div className="text-xs flex items-center gap-1" style={{ color: 'var(--neon-green)' }}>
                    <TrendingUp size={10} /> {change}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card p-6">
                <h3 className="font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>Recent Alerts</h3>
                {[
                  { type: 'warning', text: '3 new reports of phishing services pending review' },
                  { type: 'info', text: 'New expert verification requests: 12 pending' },
                  { type: 'error', text: 'Suspicious activity detected from IP 192.168.1.x' },
                ].map((alert, i) => (
                  <div key={i} className="flex items-start gap-3 py-3" style={{ borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
                    <AlertTriangle size={16} style={{ color: alert.type === 'error' ? 'var(--neon-pink)' : alert.type === 'warning' ? 'orange' : 'var(--neon-cyan)', flexShrink: 0, marginTop: 2 }} />
                    <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{alert.text}</span>
                  </div>
                ))}
              </div>
              <div className="card p-6">
                <h3 className="font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>System Metrics</h3>
                {[
                  { label: 'Server Load', value: 42, color: 'var(--neon-cyan)' },
                  { label: 'Database Usage', value: 67, color: 'var(--neon-purple)' },
                  { label: 'API Uptime', value: 99.9, color: 'var(--neon-green)', suffix: '%' },
                ].map(({ label, value, color, suffix }) => (
                  <div key={label} className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
                      <span style={{ color }}>{value}{suffix || '%'}</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-tertiary)' }}>
                      <div className="h-full rounded-full" style={{ width: `${suffix ? value : value}%`, background: `linear-gradient(90deg, ${color}, transparent)` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'users' && (
          <div className="card overflow-hidden">
            <div className="p-5" style={{ borderBottom: '1px solid var(--border)' }}>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <h3 className="font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem' }}>User Management</h3>
                <div className="relative w-full sm:w-64">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input type="text" value={userSearch} onChange={e => setUserSearch(e.target.value)} placeholder="Search users..." className="input-field pl-9 py-2 text-sm w-full" />
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ background: 'var(--bg-tertiary)' }}>
                    {['User', 'Email', 'Role', 'Status', 'Joined', 'Actions'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-bold" style={{ color: 'var(--text-muted)', fontFamily: 'Orbitron, sans-serif' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((u, i) => {
                    const sc = statusColors[u.status] || statusColors.active;
                    return (
                      <tr key={u.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none' }}>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'linear-gradient(135deg, #00D9FF, #FF00FF)', color: '#0A0E27' }}>{u.name[0]}</div>
                            <span className="text-sm font-semibold text-white">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-sm" style={{ color: 'var(--text-muted)' }}>{u.email}</td>
                        <td className="px-5 py-3">
                          <span className="text-xs px-2 py-0.5 rounded capitalize" style={{ background: u.role === 'provider' ? 'rgba(0,217,255,0.1)' : 'rgba(255,0,255,0.1)', color: u.role === 'provider' ? 'var(--neon-cyan)' : 'var(--neon-purple)' }}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <span className="text-xs px-2 py-0.5 rounded-full capitalize" style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>
                            {u.status}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-xs" style={{ color: 'var(--text-muted)' }}>{u.joined}</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <button className="text-gray-400 hover:text-cyan-400 transition-colors"><Eye size={15} /></button>
                            <button className="text-gray-400 hover:text-green-400 transition-colors"><Check size={15} /></button>
                            <button className="text-gray-400 hover:text-red-400 transition-colors"><X size={15} /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="card overflow-hidden">
            <div className="p-5" style={{ borderBottom: '1px solid var(--border)' }}>
              <h3 className="font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem' }}>Service Moderation</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ background: 'var(--bg-tertiary)' }}>
                    {['Service', 'Provider', 'Category', 'Price', 'Rating', 'Actions'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-bold" style={{ color: 'var(--text-muted)', fontFamily: 'Orbitron, sans-serif' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sampleProviders.map((p, i) => (
                    <tr key={p.id} style={{ borderBottom: i < sampleProviders.length - 1 ? '1px solid var(--border)' : 'none' }}>
                      <td className="px-5 py-3 text-sm font-semibold text-white">{p.specialty} Consultation</td>
                      <td className="px-5 py-3 text-sm" style={{ color: 'var(--text-muted)' }}>{p.name}</td>
                      <td className="px-5 py-3"><span className="text-xs px-2 py-0.5 rounded neon-text-cyan" style={{ background: 'rgba(0,217,255,0.1)' }}>{p.specialty.split(' ')[0]}</span></td>
                      <td className="px-5 py-3 text-sm neon-text-cyan font-bold">${p.price}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-1">
                          <Star size={12} className="text-yellow-400" fill="currentColor" />
                          <span className="text-sm text-white">{p.rating}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <button className="text-gray-400 hover:text-cyan-400 transition-colors"><Eye size={15} /></button>
                          <button className="text-gray-400 hover:text-green-400 transition-colors"><Check size={15} /></button>
                          <button className="text-gray-400 hover:text-red-400 transition-colors"><X size={15} /></button>
                          <button className="text-gray-400 hover:text-white transition-colors"><MoreVertical size={15} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'metrics' && (
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'User Growth', data: [30, 45, 60, 75, 68, 90, 100], color: 'var(--neon-cyan)' },
              { title: 'Revenue (USD)', data: [5000, 7500, 9000, 8500, 11000, 13500, 15000], color: 'var(--neon-purple)' },
            ].map(({ title, data, color }) => (
              <div key={title} className="card p-6">
                <h3 className="font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>{title}</h3>
                <div className="flex items-end gap-2 h-32">
                  {data.map((val, i) => {
                    const max = Math.max(...data);
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full rounded-t transition-all hover:opacity-80"
                          style={{ height: `${(val / max) * 100}%`, background: `linear-gradient(180deg, ${color}, transparent)`, minHeight: 4 }}
                          title={val.toLocaleString()}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-between mt-2">
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map(m => (
                    <span key={m} className="text-xs" style={{ color: 'var(--text-muted)' }}>{m}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
