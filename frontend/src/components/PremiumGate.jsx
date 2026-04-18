import { Link } from 'react-router-dom';
import { Lock, Zap } from 'lucide-react';

export default function PremiumGate({ message }) {
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center" style={{ background: 'rgba(10,14,39,0.85)', backdropFilter: 'blur(8px)' }}>
      <div className="text-center p-10 rounded-2xl max-w-md mx-4" style={{ background: 'var(--bg-secondary)', border: '1px solid rgba(255,0,255,0.4)', boxShadow: '0 0 60px rgba(255,0,255,0.2)' }}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: 'rgba(255,0,255,0.1)', border: '1px solid rgba(255,0,255,0.4)' }}>
          <Lock size={32} style={{ color: 'var(--neon-purple)' }} />
        </div>
        <h2 className="text-2xl font-bold mb-3 text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
          Premium Feature
        </h2>
        <p className="mb-8" style={{ color: 'var(--text-muted)' }}>
          {message || 'This feature requires a Premium subscription. Upgrade now to unlock unlimited access to all features.'}
        </p>
        <div className="flex flex-col gap-3">
          <Link to="/subscription" className="btn-primary flex items-center justify-center gap-2">
            <Zap size={16} /> Upgrade to Premium
          </Link>
          <button onClick={() => window.history.back()} className="btn-secondary">
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
