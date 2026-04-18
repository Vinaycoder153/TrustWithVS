import { Link } from 'react-router-dom';
import { Shield, AtSign, Code2, Briefcase, Camera } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield size={28} className="text-cyan-400" style={{ filter: 'drop-shadow(0 0 6px #00D9FF)' }} />
              <span className="font-orbitron text-lg font-bold gradient-text" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                TrustWithVs
              </span>
            </div>
            <p className="text-sm mb-6" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
              The world's first Trust & Safety community marketplace. Connecting you with experts to stay safe online.
            </p>
            <div className="flex gap-3">
              {[
                { icon: AtSign, href: '#' },
                { icon: Code2, href: '#' },
                { icon: Briefcase, href: '#' },
                { icon: Camera, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                  style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#00D9FF'; e.currentTarget.style.color = '#00D9FF'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Platform links */}
          <div>
            <h3 className="font-semibold text-white mb-4 tracking-wide" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>
              PLATFORM
            </h3>
            <ul className="space-y-3">
              {[
                { to: '/services', label: 'Browse Services' },
                { to: '/offers', label: 'Special Offers' },
                { to: '/subscription', label: 'Premium Plans' },
                { to: '/dashboard', label: 'Dashboard' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm transition-colors hover:text-cyan-400"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h3 className="font-semibold text-white mb-4 tracking-wide" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>
              SUPPORT
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Help Center', href: '#' },
                { label: 'Report a Scam', href: '#' },
                { label: 'Community Forum', href: '#' },
                { label: 'Contact Us', href: '#' },
                { label: 'Become an Expert', href: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm transition-colors hover:text-cyan-400"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h3 className="font-semibold text-white mb-4 tracking-wide" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>
              LEGAL
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Privacy Policy', href: '#' },
                { label: 'Terms of Service', href: '#' },
                { label: 'Cookie Policy', href: '#' },
                { label: 'GDPR', href: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm transition-colors hover:text-cyan-400"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright bar */}
        <div
          className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm"
          style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}
        >
          <p>© {new Date().getFullYear()} TrustWithVs. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Built with <span className="neon-text-cyan">♥</span> for a safer internet
          </p>
        </div>
      </div>
    </footer>
  );
}
