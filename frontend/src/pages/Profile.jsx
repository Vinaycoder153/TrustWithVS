import { useState, useRef } from 'react';
import { Camera, Edit2, Save, X, Star, Users, BookOpen, CheckCircle, Trash2, AlertTriangle, AtSign, Briefcase, Code2, Globe } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import toast from 'react-hot-toast';

const tabs = ['Info', 'Social', 'Settings', 'Danger Zone'];

export default function Profile() {
  const { user, subscription } = useAuthStore();
  const [activeTab, setActiveTab] = useState('Info');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || 'Demo User',
    bio: 'Passionate about online safety and digital literacy.',
    phone: '+91 9876543210',
    location: 'Mumbai, India',
    website: '',
    twitter: '',
    linkedin: '',
    github: '',
  });
  const [notifications, setNotifications] = useState({ email: true, push: true, sms: false, marketing: false });
  const fileInputRef = useRef(null);

  const handleSave = () => {
    setEditing(false);
    toast.success('Profile updated!');
  };

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  return (
    <div className="min-h-screen pt-20 pb-20" style={{ background: 'var(--bg-dark)' }}>
      <div className="max-w-4xl mx-auto px-4">
        {/* Profile Header */}
        <div className="card p-8 mb-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-black" style={{ background: 'linear-gradient(135deg, #00D9FF, #FF00FF)', color: '#0A0E27' }}>
                {form.name[0]}
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ background: 'var(--neon-cyan)', color: '#0A0E27' }}
              >
                <Camera size={14} />
              </button>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={() => toast.success('Photo upload requires backend integration')} />
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 mb-2">
                {editing ? (
                  <input
                    type="text"
                    value={form.name}
                    onChange={set('name')}
                    className="input-field text-xl font-bold max-w-xs"
                    style={{ fontFamily: 'Orbitron, sans-serif' }}
                  />
                ) : (
                  <h1 className="text-2xl font-black text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>{form.name}</h1>
                )}
                {subscription === 'premium' && (
                  <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: 'linear-gradient(135deg, #00D9FF, #0066FF)', color: '#0A0E27', fontFamily: 'Orbitron, sans-serif' }}>PREMIUM</span>
                )}
              </div>
              <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
                Member since {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </p>
              {/* Stats */}
              <div className="flex flex-wrap justify-center sm:justify-start gap-6">
                {[
                  { icon: Users, label: 'Connections', value: '38' },
                  { icon: Star, label: 'Rating', value: '4.8' },
                  { icon: BookOpen, label: 'Reviews', value: '24' },
                  { icon: CheckCircle, label: 'Completed', value: '12' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="text-center">
                    <div className="text-lg font-black text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>{value}</div>
                    <div className="text-xs flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                      <Icon size={11} /> {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Edit button */}
            <div className="flex-shrink-0">
              {editing ? (
                <div className="flex gap-2">
                  <button onClick={handleSave} className="btn-primary py-2 px-4 text-sm flex items-center gap-2"><Save size={14} /> Save</button>
                  <button onClick={() => setEditing(false)} className="btn-secondary py-2 px-4 text-sm flex items-center gap-2"><X size={14} /> Cancel</button>
                </div>
              ) : (
                <button onClick={() => setEditing(true)} className="btn-secondary py-2 px-4 text-sm flex items-center gap-2">
                  <Edit2 size={14} /> Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl mb-6" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all"
              style={{
                background: activeTab === tab ? 'linear-gradient(135deg, #00D9FF22, #0066FF22)' : 'transparent',
                color: activeTab === tab ? (tab === 'Danger Zone' ? 'var(--neon-pink)' : 'var(--neon-cyan)') : 'var(--text-muted)',
                border: activeTab === tab ? `1px solid ${tab === 'Danger Zone' ? 'rgba(255,0,110,0.3)' : 'rgba(0,217,255,0.3)'}` : '1px solid transparent',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'Info' && (
          <div className="card p-6 space-y-5">
            <h2 className="font-bold text-white mb-1" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem' }}>Personal Information</h2>
            {[
              { label: 'BIO', field: 'bio', type: 'textarea' },
              { label: 'PHONE', field: 'phone', type: 'text' },
              { label: 'LOCATION', field: 'location', type: 'text' },
              { label: 'WEBSITE', field: 'website', type: 'url' },
            ].map(({ label, field, type }) => (
              <div key={field}>
                <label className="block text-xs font-bold mb-2 neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif', letterSpacing: '0.1em' }}>{label}</label>
                {type === 'textarea' ? (
                  <textarea
                    value={form[field]}
                    onChange={set(field)}
                    disabled={!editing}
                    rows={3}
                    className="input-field resize-none"
                    style={{ opacity: editing ? 1 : 0.7 }}
                  />
                ) : (
                  <input
                    type={type}
                    value={form[field]}
                    onChange={set(field)}
                    disabled={!editing}
                    className="input-field"
                    style={{ opacity: editing ? 1 : 0.7 }}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Social' && (
          <div className="card p-6 space-y-5">
            <h2 className="font-bold text-white mb-1" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem' }}>Social Profiles</h2>
            {[
              { label: 'TWITTER / X', field: 'twitter', icon: AtSign, placeholder: '@username' },
              { label: 'LINKEDIN', field: 'linkedin', icon: Briefcase, placeholder: 'linkedin.com/in/yourname' },
              { label: 'GITHUB', field: 'github', icon: Code2, placeholder: 'github.com/username' },
              { label: 'WEBSITE', field: 'website', icon: Globe, placeholder: 'https://yoursite.com' },
            ].map(({ label, field, icon: Icon, placeholder }) => (
              <div key={field}>
                <label className="block text-xs font-bold mb-2 neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif', letterSpacing: '0.1em' }}>{label}</label>
                <div className="relative">
                  <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="url"
                    value={form[field]}
                    onChange={set(field)}
                    disabled={!editing}
                    placeholder={placeholder}
                    className="input-field pl-10"
                    style={{ opacity: editing ? 1 : 0.7 }}
                  />
                </div>
              </div>
            ))}
            {editing && <button onClick={handleSave} className="btn-primary text-sm px-6 py-2">Save Social Links</button>}
          </div>
        )}

        {activeTab === 'Settings' && (
          <div className="card p-6">
            <h2 className="font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem' }}>Notification Preferences</h2>
            <div className="space-y-4">
              {[
                { key: 'email', label: 'Email Notifications', desc: 'Receive booking confirmations and updates' },
                { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications' },
                { key: 'sms', label: 'SMS Notifications', desc: 'Text message reminders' },
                { key: 'marketing', label: 'Marketing Emails', desc: 'Promotions and new feature announcements' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between py-3" style={{ borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <div className="text-sm font-semibold text-white">{label}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{desc}</div>
                  </div>
                  <button
                    onClick={() => setNotifications(prev => ({ ...prev, [key]: !prev[key] }))}
                    className="w-12 h-6 rounded-full transition-all relative flex-shrink-0"
                    style={{ background: notifications[key] ? 'var(--neon-cyan)' : 'var(--bg-tertiary)', border: '1px solid var(--border)' }}
                  >
                    <div className="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all" style={{ left: notifications[key] ? 'calc(100% - 22px)' : '1px' }} />
                  </button>
                </div>
              ))}
            </div>
            <button onClick={() => toast.success('Settings saved!')} className="btn-primary mt-6 text-sm px-6 py-2">Save Settings</button>
          </div>
        )}

        {activeTab === 'Danger Zone' && (
          <div className="card p-6" style={{ border: '1px solid rgba(255,0,110,0.3)' }}>
            <h2 className="font-bold mb-6 flex items-center gap-2" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem', color: 'var(--neon-pink)' }}>
              <AlertTriangle size={18} /> Danger Zone
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3" style={{ background: 'rgba(255,0,110,0.05)', border: '1px solid rgba(255,0,110,0.2)' }}>
                <div>
                  <div className="text-sm font-bold text-white">Delete Account</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Permanently delete your account and all data. This cannot be undone.</div>
                </div>
                <button onClick={() => toast.error('Account deletion requires backend. Contact support.')} className="btn-secondary text-sm py-2 px-4 flex items-center gap-2" style={{ color: 'var(--neon-pink)', borderColor: 'var(--neon-pink)', flexShrink: 0 }}>
                  <Trash2 size={14} /> Delete Account
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
