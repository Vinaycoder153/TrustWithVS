import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Timer, Zap, TrendingUp, Tag } from 'lucide-react';
import { sampleOffers } from '../data/mockData';

function CountdownTimer({ expiresIn }) {
  const [time, setTime] = useState({ h: 23, m: 45, s: 30 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return { h: 23, m: 59, s: 59 };
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');
  return (
    <div className="flex items-center gap-1 text-xs font-mono">
      <Timer size={12} style={{ color: 'var(--neon-pink)' }} />
      <span style={{ color: 'var(--neon-pink)' }}>{pad(time.h)}:{pad(time.m)}:{pad(time.s)}</span>
    </div>
  );
}

const categories = ['All', 'Fraud', 'Cyber', 'Bundle', 'Premium', 'New-User'];

export default function Offers() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? sampleOffers
    : sampleOffers.filter(o => o.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="min-h-screen pt-16" style={{ background: 'var(--bg-dark)' }}>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden grid-bg">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-6" style={{ background: 'rgba(255,0,110,0.1)', border: '1px solid rgba(255,0,110,0.3)', color: 'var(--neon-pink)' }}>
            <Zap size={14} /> Limited Time Deals
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Exclusive <span className="gradient-text">Offers</span>
          </h1>
          <p className="text-lg mb-8" style={{ color: 'var(--text-muted)' }}>
            Don't miss these limited-time deals on Trust & Safety services
          </p>
          {/* Stats Row */}
          <div className="flex flex-wrap justify-center gap-8 text-center">
            {[
              { label: 'Active Deals', value: sampleOffers.length },
              { label: 'Max Discount', value: '70%' },
              { label: 'Happy Users', value: '2K+' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="text-2xl font-black neon-text-pink" style={{ fontFamily: 'Orbitron, sans-serif' }}>{stat.value}</div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
              style={{
                background: activeCategory === cat ? 'linear-gradient(135deg, #FF006E, #FF00FF)' : 'var(--bg-tertiary)',
                color: activeCategory === cat ? '#fff' : 'var(--text-muted)',
                border: activeCategory === cat ? 'none' : '1px solid var(--border)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Banner */}
        <div className="rounded-2xl p-8 mb-10 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(255,0,110,0.15), rgba(255,0,255,0.15))', border: '1px solid rgba(255,0,110,0.3)' }}>
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #FF006E, transparent)', transform: 'translate(30%, -30%)' }} />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-xs font-bold mb-2 neon-text-pink" style={{ fontFamily: 'Orbitron, sans-serif', letterSpacing: '0.2em' }}>⚡ FEATURED DEAL</div>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                New User Special: <span style={{ color: 'var(--neon-pink)' }}>70% OFF</span>
              </h2>
              <p style={{ color: 'var(--text-muted)' }}>Your first Trust & Safety consultation for just $14.99</p>
            </div>
            <div className="text-center flex-shrink-0">
              <CountdownTimer />
              <Link to="/register" className="btn-primary mt-3 block whitespace-nowrap" style={{ background: 'linear-gradient(135deg, #FF006E, #FF00FF)' }}>
                Claim Offer
              </Link>
            </div>
          </div>
        </div>

        {/* Offer Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(offer => {
            const discounted = (offer.originalPrice * (1 - offer.discount / 100)).toFixed(2);
            const progress = (offer.claims / offer.maxClaims) * 100;
            return (
              <div key={offer.id} className="card p-6 relative overflow-hidden group">
                {/* Discount badge */}
                <div className="absolute top-4 right-4 w-14 h-14 rounded-full flex items-center justify-center text-sm font-black" style={{ background: 'linear-gradient(135deg, #FF006E, #FF00FF)', color: '#fff', fontFamily: 'Orbitron, sans-serif' }}>
                  -{offer.discount}%
                </div>
                <div className="mb-4">
                  <Tag size={20} style={{ color: 'var(--neon-pink)' }} className="mb-3" />
                  <h3 className="text-base font-bold text-white pr-16 leading-tight" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    {offer.title}
                  </h3>
                </div>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-2xl font-black neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    {offer.discount === 100 ? 'FREE' : `$${discounted}`}
                  </span>
                  <span className="text-sm line-through" style={{ color: 'var(--text-muted)' }}>${offer.originalPrice}</span>
                </div>
                {/* Countdown */}
                <div className="mb-4">
                  <CountdownTimer expiresIn={offer.expiresIn} />
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Expires in ~{offer.expiresIn}</p>
                </div>
                {/* Progress bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
                    <span className="flex items-center gap-1"><TrendingUp size={10} /> {offer.claims} claimed</span>
                    <span>{offer.maxClaims} max</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-tertiary)' }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${progress}%`,
                        background: progress > 80 ? 'linear-gradient(90deg, #FF006E, #FF00FF)' : 'linear-gradient(90deg, #00D9FF, #0066FF)',
                      }}
                    />
                  </div>
                </div>
                <button className="btn-primary w-full text-sm py-2" style={{ background: 'linear-gradient(135deg, #FF006E, #FF00FF)' }}>
                  Claim Now
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
