import { useState } from 'react';
import { Check, Zap, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const freeFeatures = [
  { text: '5 service bookings/month', included: true },
  { text: 'Community forum access', included: true },
  { text: 'Basic scam alerts', included: true },
  { text: 'Email support', included: true },
  { text: 'Direct messaging', included: false },
  { text: 'AI Safety Assistant', included: false },
  { text: 'Real-time threat alerts', included: false },
  { text: 'Priority expert access', included: false },
  { text: '24/7 priority support', included: false },
];

const premiumFeatures = [
  { text: 'Unlimited bookings', included: true },
  { text: 'Community forum access', included: true },
  { text: 'Real-time threat alerts', included: true },
  { text: '24/7 priority support', included: true },
  { text: 'Direct messaging', included: true },
  { text: 'AI Safety Assistant', included: true },
  { text: 'Priority expert access', included: true },
  { text: 'Exclusive webinars', included: true },
  { text: 'Background check on experts', included: true },
];

const faqs = [
  { q: 'Can I cancel anytime?', a: 'Yes, you can cancel your Premium subscription at any time. Your benefits continue until the end of your billing period.' },
  { q: 'Is there a free trial?', a: 'New users get a 7-day free trial of Premium features. No credit card required.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit/debit cards, UPI, net banking, and wallets via Razorpay.' },
  { q: 'Can I switch between plans?', a: 'Absolutely. You can upgrade or downgrade at any time from your dashboard settings.' },
];

export default function Subscription() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user, subscription } = useAuthStore();
  const { upgradeUser } = useAuth();

  const monthlyPrice = 9.99;
  const annualMonthlyPrice = (monthlyPrice * 0.7).toFixed(2);
  const annualTotal = (monthlyPrice * 0.7 * 12).toFixed(2);
  const savings = ((monthlyPrice * 12 - annualTotal)).toFixed(2);

  const handleUpgrade = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (razorpayKey && window.Razorpay) {
        // Real Razorpay integration stub
        const options = {
          key: razorpayKey,
          amount: isAnnual ? annualTotal * 100 : monthlyPrice * 100,
          currency: 'USD',
          name: 'TrustWithVs Premium',
          description: isAnnual ? 'Annual Premium Plan' : 'Monthly Premium Plan',
          handler: async () => {
            await upgradeUser();
            toast.success('Welcome to Premium! 🎉');
          },
        };
        new window.Razorpay(options).open();
      } else {
        // Mock upgrade
        await new Promise(r => setTimeout(r, 1500));
        await upgradeUser();
        toast.success('Upgraded to Premium! (Demo mode)');
      }
    } catch (err) {
      toast.error('Upgrade failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20" style={{ background: 'var(--bg-dark)' }}>
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Choose Your <span className="gradient-text">Plan</span>
          </h1>
          <p className="text-lg mb-8" style={{ color: 'var(--text-muted)' }}>
            Unlock the full power of TrustWithVs
          </p>

          {/* Monthly/Annual Toggle */}
          <div className="inline-flex items-center gap-4 p-1 rounded-full" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            <button
              onClick={() => setIsAnnual(false)}
              className="px-6 py-2 rounded-full text-sm font-semibold transition-all"
              style={{
                background: !isAnnual ? 'linear-gradient(135deg, #00D9FF, #0066FF)' : 'transparent',
                color: !isAnnual ? '#0A0E27' : 'var(--text-muted)',
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className="px-6 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2"
              style={{
                background: isAnnual ? 'linear-gradient(135deg, #00D9FF, #0066FF)' : 'transparent',
                color: isAnnual ? '#0A0E27' : 'var(--text-muted)',
              }}
            >
              Annual
              <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: isAnnual ? 'rgba(0,255,159,0.3)' : 'rgba(0,255,159,0.15)', color: 'var(--neon-green)' }}>
                SAVE 30%
              </span>
            </button>
          </div>
          {isAnnual && (
            <p className="mt-3 text-sm" style={{ color: 'var(--neon-green)' }}>
              Save ${savings} per year!
            </p>
          )}
        </div>

        {/* Plan Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-16">
          {/* Free Card */}
          <div className="card p-8">
            <h2 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>Free</h2>
            <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>Perfect for getting started</p>
            <div className="text-4xl font-black text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              $0<span className="text-lg font-normal" style={{ color: 'var(--text-muted)' }}>/mo</span>
            </div>
            <ul className="space-y-3 mb-8">
              {freeFeatures.map(f => (
                <li key={f.text} className="flex items-center gap-3 text-sm">
                  <span className="flex-shrink-0" style={{ color: f.included ? 'var(--neon-green)' : 'var(--border)' }}>
                    {f.included ? <Check size={16} /> : '✕'}
                  </span>
                  <span style={{ color: f.included ? 'var(--text-primary)' : 'var(--text-muted)' }}>{f.text}</span>
                </li>
              ))}
            </ul>
            {!user ? (
              <Link to="/register" className="btn-secondary w-full block text-center">Get Started Free</Link>
            ) : subscription === 'free' ? (
              <button disabled className="btn-secondary w-full opacity-60 cursor-not-allowed">Current Plan</button>
            ) : (
              <button className="btn-secondary w-full">Downgrade to Free</button>
            )}
          </div>

          {/* Premium Card */}
          <div className="rounded-2xl p-8 relative" style={{ background: 'var(--bg-secondary)', border: '2px solid var(--neon-cyan)', boxShadow: '0 0 40px rgba(0,217,255,0.2)' }}>
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold" style={{ background: 'linear-gradient(135deg, #00D9FF, #0066FF)', color: '#0A0E27', fontFamily: 'Orbitron, sans-serif' }}>
              MOST POPULAR
            </div>
            <h2 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>Premium</h2>
            <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>Full protection & access</p>
            <div className="text-4xl font-black neon-text-cyan mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              ${isAnnual ? annualMonthlyPrice : monthlyPrice}
              <span className="text-lg font-normal" style={{ color: 'var(--text-muted)' }}>/mo</span>
            </div>
            {isAnnual && <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>Billed as ${annualTotal}/year</p>}
            <div className="mb-6" />
            <ul className="space-y-3 mb-8">
              {premiumFeatures.map(f => (
                <li key={f.text} className="flex items-center gap-3 text-sm">
                  <Check size={16} style={{ color: 'var(--neon-green)', flexShrink: 0 }} />
                  <span style={{ color: 'var(--text-primary)' }}>{f.text}</span>
                </li>
              ))}
            </ul>
            {!user ? (
              <Link to="/register" className="btn-primary w-full block text-center flex items-center justify-center gap-2">
                <Zap size={16} /> Get Premium
              </Link>
            ) : subscription === 'premium' ? (
              <button disabled className="btn-primary w-full opacity-60 cursor-not-allowed">Current Plan ✓</button>
            ) : (
              <button onClick={handleUpgrade} disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
                {loading ? <><span className="animate-spin">⟳</span> Processing...</> : <><Zap size={16} /> Upgrade Now</>}
              </button>
            )}
          </div>
        </div>

        {/* Feature Comparison Table */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6 text-center" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Full <span className="gradient-text">Comparison</span>
          </h2>
          <div className="card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <th className="text-left p-4 text-sm font-bold" style={{ color: 'var(--text-muted)', fontFamily: 'Orbitron, sans-serif' }}>Feature</th>
                  <th className="text-center p-4 text-sm font-bold" style={{ color: 'var(--text-muted)', fontFamily: 'Orbitron, sans-serif' }}>Free</th>
                  <th className="text-center p-4 text-sm font-bold neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif' }}>Premium</th>
                </tr>
              </thead>
              <tbody>
                {premiumFeatures.map((f, i) => (
                  <tr key={f.text} style={{ borderBottom: i < premiumFeatures.length - 1 ? '1px solid var(--border)' : 'none', background: i % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent' }}>
                    <td className="p-4 text-sm" style={{ color: 'var(--text-primary)' }}>{f.text}</td>
                    <td className="p-4 text-center">
                      {freeFeatures[i]?.included
                        ? <Check size={16} className="mx-auto" style={{ color: 'var(--neon-green)' }} />
                        : <span style={{ color: 'var(--border)' }}>✕</span>
                      }
                    </td>
                    <td className="p-4 text-center">
                      <Check size={16} className="mx-auto" style={{ color: 'var(--neon-cyan)' }} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6 text-center" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="card overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold text-white text-sm" style={{ fontFamily: 'Orbitron, sans-serif' }}>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    style={{ color: 'var(--text-muted)', transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm" style={{ color: 'var(--text-muted)', lineHeight: 1.7, borderTop: '1px solid var(--border)' }}>
                    <p className="pt-4">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
