import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Check, Share2, Calendar, Clock, Shield, ChevronRight, MessageSquare } from 'lucide-react';
import { sampleServices } from '../data/mockData';
import { useAuthStore } from '../stores/authStore';

const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

export default function ServiceDetail() {
  const { id } = useParams();
  const { user, subscription } = useAuthStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  const service = sampleServices.find(s => s.id === Number(id)) || sampleServices[0];
  const tabs = ['Overview', 'Reviews', 'About Provider', 'FAQ'];

  const handleBook = async () => {
    if (!user) return;
    if (!selectedDate || !selectedSlot) { alert('Please select a date and time slot.'); return; }
    setBookingLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setBookingLoading(false);
    alert(`Booking confirmed for ${selectedDate} at ${selectedSlot}!`);
  };

  return (
    <div className="min-h-screen pt-16" style={{ background: 'var(--bg-dark)' }}>
      {/* Hero Banner */}
      <div className="relative h-64 overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--bg-secondary), var(--bg-tertiary))' }}>
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute inset-0 flex items-end pb-8 px-6 max-w-7xl mx-auto">
          <div className="flex items-end gap-6">
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-black border-4" style={{ background: 'linear-gradient(135deg, #00D9FF, #FF00FF)', color: '#0A0E27', borderColor: 'var(--bg-dark)' }}>
              {service.provider.name[0]}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-white mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>{service.title}</h1>
              <div className="flex flex-wrap items-center gap-3">
                <span className="neon-text-cyan font-semibold">{service.provider.name}</span>
                {service.provider.verified && (
                  <span className="text-xs px-2 py-0.5 rounded flex items-center gap-1" style={{ background: 'rgba(0,255,159,0.15)', color: 'var(--neon-green)', border: '1px solid rgba(0,255,159,0.3)' }}>
                    <Check size={10} /> Verified
                  </span>
                )}
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-400" fill="currentColor" />
                  <span className="text-sm font-semibold text-white">{service.rating}</span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({service.reviews} reviews)</span>
                </div>
              </div>
            </div>
          </div>
          <div className="ml-auto hidden md:flex items-center gap-3">
            <button className="btn-secondary p-2 flex items-center gap-2 text-sm"><Share2 size={16} /> Share</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-1 mb-6 p-1 rounded-xl" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase().replace(' ', '-'))}
                  className="flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all"
                  style={{
                    background: activeTab === tab.toLowerCase().replace(' ', '-') ? 'linear-gradient(135deg, #00D9FF22, #0066FF22)' : 'transparent',
                    color: activeTab === tab.toLowerCase().replace(' ', '-') ? 'var(--neon-cyan)' : 'var(--text-muted)',
                    border: activeTab === tab.toLowerCase().replace(' ', '-') ? '1px solid rgba(0,217,255,0.3)' : '1px solid transparent',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="card p-6 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Orbitron, sans-serif' }}>About This Service</h2>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{service.description}</p>
                  <p className="mt-3" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                    This comprehensive session covers the latest threats and provides personalized strategies tailored to your specific situation. You'll leave with actionable steps you can implement immediately.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-3" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem' }}>What You'll Get</h3>
                  <ul className="space-y-2">
                    {['Personalized risk assessment', 'Step-by-step protection guide', 'Emergency response plan', 'Follow-up email support for 7 days'].map(item => (
                      <li key={item} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-primary)' }}>
                        <Check size={14} style={{ color: 'var(--neon-green)', flexShrink: 0 }} /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {[4.9, 5.0, 4.8].map((r, i) => (
                  <div key={i} className="card p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold" style={{ background: 'linear-gradient(135deg, #00D9FF, #FF00FF)', color: '#0A0E27', flexShrink: 0 }}>
                        {String.fromCharCode(65 + i)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-white text-sm">Anonymous User {i + 1}</span>
                          <div className="flex">
                            {[...Array(5)].map((_, j) => <Star key={j} size={12} className={j < Math.floor(r) ? 'text-yellow-400' : 'text-gray-600'} fill="currentColor" />)}
                          </div>
                        </div>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Excellent session! Very knowledgeable and practical advice. Highly recommend to anyone concerned about online safety.</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'about-provider' && (
              <div className="card p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-black" style={{ background: 'linear-gradient(135deg, #00D9FF, #FF00FF)', color: '#0A0E27' }}>
                    {service.provider.name[0]}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>{service.provider.name}</h2>
                    <p className="neon-text-cyan">{service.provider.specialty}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Star size={14} className="text-yellow-400" fill="currentColor" />
                      <span className="text-sm text-white">{service.provider.rating} ({service.provider.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{service.provider.bio}. With extensive experience in the field, they have helped hundreds of clients protect themselves from digital threats.</p>
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="space-y-3">
                {[
                  { q: 'How long is each session?', a: 'Sessions are 60 minutes by default, with optional 30-minute extensions available.' },
                  { q: 'Is this service available internationally?', a: 'Yes, all sessions are conducted online via video call, available worldwide.' },
                  { q: 'What if I need to reschedule?', a: 'You can reschedule up to 24 hours before your session at no charge.' },
                  { q: 'Do you offer refunds?', a: 'Yes, full refunds are available if cancelled 48 hours in advance.' },
                ].map(({ q, a }) => (
                  <details key={q} className="card p-5 cursor-pointer group">
                    <summary className="font-semibold text-white flex items-center justify-between list-none" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>
                      {q} <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} className="group-open:rotate-90 transition-transform" />
                    </summary>
                    <p className="mt-3 text-sm" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{a}</p>
                  </details>
                ))}
              </div>
            )}
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl p-6" style={{ background: 'var(--bg-secondary)', border: '1px solid rgba(0,217,255,0.3)', boxShadow: '0 0 30px rgba(0,217,255,0.1)' }}>
              <div className="text-center mb-6">
                <div className="text-3xl font-black neon-text-cyan mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  ${service.price}
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>per session (60 min)</p>
              </div>

              {!user ? (
                <div className="text-center">
                  <p className="mb-4 text-sm" style={{ color: 'var(--text-muted)' }}>Sign in to book this service</p>
                  <Link to="/login" className="btn-primary w-full block text-center mb-3">Login to Book</Link>
                  <Link to="/register" className="btn-secondary w-full block text-center">Create Account</Link>
                </div>
              ) : (
                <>
                  <div className="mb-4">
                    <label className="block text-sm font-semibold mb-2 neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.75rem', letterSpacing: '0.1em' }}>SELECT DATE</label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={e => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="input-field"
                    />
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm font-semibold mb-2 neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.75rem', letterSpacing: '0.1em' }}>SELECT TIME SLOT</label>
                    <div className="grid grid-cols-2 gap-2">
                      {timeSlots.map(slot => (
                        <button
                          key={slot}
                          onClick={() => setSelectedSlot(slot)}
                          className="py-2 px-3 rounded-lg text-xs font-semibold transition-all"
                          style={{
                            background: selectedSlot === slot ? 'linear-gradient(135deg, #00D9FF22, #0066FF22)' : 'var(--bg-tertiary)',
                            color: selectedSlot === slot ? 'var(--neon-cyan)' : 'var(--text-muted)',
                            border: selectedSlot === slot ? '1px solid rgba(0,217,255,0.4)' : '1px solid var(--border)',
                          }}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {selectedDate && selectedSlot && (
                    <div className="mb-4 p-3 rounded-lg" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)' }}>
                      <div className="text-xs mb-2" style={{ color: 'var(--text-muted)', fontFamily: 'Orbitron, sans-serif' }}>PRICE SUMMARY</div>
                      <div className="flex justify-between text-sm mb-1">
                        <span style={{ color: 'var(--text-muted)' }}>Session fee</span>
                        <span className="text-white">${service.price}</span>
                      </div>
                      <div className="flex justify-between text-sm mb-1">
                        <span style={{ color: 'var(--text-muted)' }}>Platform fee</span>
                        <span className="text-white">$4.99</span>
                      </div>
                      <div className="flex justify-between font-bold mt-2 pt-2" style={{ borderTop: '1px solid var(--border)' }}>
                        <span className="neon-text-cyan text-sm">Total</span>
                        <span className="neon-text-cyan">${(service.price + 4.99).toFixed(2)}</span>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleBook}
                    disabled={bookingLoading}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    {bookingLoading ? (
                      <><span className="animate-spin">⟳</span> Processing...</>
                    ) : (
                      <><Calendar size={16} /> Book Now</>
                    )}
                  </button>
                </>
              )}

              <div className="mt-4 flex items-center justify-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <Shield size={12} style={{ color: 'var(--neon-cyan)' }} /> Secure & protected booking
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
