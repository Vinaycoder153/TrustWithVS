import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Shield, ChevronDown, Star, Check, ArrowRight, Users, BookOpen, AlertTriangle, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { sampleProviders, sampleTestimonials } from '../data/mockData';

const typewriterTexts = ['Protect Yourself', 'Trust Experts', 'Stay Safe'];

function AnimatedCounter({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const start = Date.now();
        const timer = setInterval(() => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          setCount(Math.floor(progress * end));
          if (progress === 1) clearInterval(timer);
        }, 16);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const categories = [
  { icon: '🛡️', title: 'Scam Prevention', desc: 'Identify and avoid scams before they happen', count: '240+ experts' },
  { icon: '🔒', title: 'Cybersecurity', desc: 'Protect your digital life from threats', count: '180+ experts' },
  { icon: '📰', title: 'Fake News Detection', desc: 'Learn to verify information and spot misinformation', count: '95+ experts' },
  { icon: '💰', title: 'Financial Fraud', desc: 'Safeguard your money and investments', count: '130+ experts' },
  { icon: '🪪', title: 'Identity Theft', desc: 'Prevent and recover from identity theft', count: '110+ experts' },
  { icon: '📱', title: 'Digital Safety', desc: 'Stay safe on social media and online platforms', count: '160+ experts' },
];

const howItWorks = [
  { step: '01', title: 'Create Account', desc: 'Sign up for free and complete your profile in minutes.' },
  { step: '02', title: 'Find Expert', desc: 'Browse verified Trust & Safety experts by specialty.' },
  { step: '03', title: 'Book Session', desc: 'Schedule a one-on-one consultation at your convenience.' },
  { step: '04', title: 'Stay Safe', desc: 'Implement expert advice and protect yourself online.' },
];

export default function Home() {
  const [typeIndex, setTypeIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const current = typewriterTexts[typeIndex];
    let timeout;
    if (!isDeleting && displayText.length < current.length) {
      timeout = setTimeout(() => setDisplayText(current.slice(0, displayText.length + 1)), 80);
    } else if (!isDeleting && displayText.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => setDisplayText(current.slice(0, displayText.length - 1)), 40);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setTypeIndex((prev) => (prev + 1) % typewriterTexts.length);
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, typeIndex]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg pt-16">
        {/* Animated grid overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 grid-bg opacity-40" style={{ animation: 'grid-move 4s linear infinite' }} />
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: i % 3 === 0 ? '#00D9FF' : i % 3 === 1 ? '#FF00FF' : '#00FF9F',
                animation: `particle-float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 4}s`,
                opacity: 0.4,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm" style={{ background: 'rgba(0,217,255,0.1)', border: '1px solid rgba(0,217,255,0.3)', color: 'var(--neon-cyan)' }}>
            <Shield size={14} /> World's First Trust & Safety Community
          </div>

          <h2 className="text-2xl md:text-3xl font-semibold mb-3 neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif', minHeight: '2.5rem' }}>
            {displayText}<span className="animate-pulse">|</span>
          </h2>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 text-white leading-tight" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            The World's First
            <br />
            <span className="gradient-text">Trust & Safety</span>
            <br />
            Community
          </h1>

          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            Connect with verified experts in scam prevention, cybersecurity, and digital safety. Protect yourself, your family, and your business.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link to="/services" className="btn-primary text-base px-8 py-4 flex items-center gap-2">
              Explore Services <ArrowRight size={18} />
            </Link>
            <Link to="/register" className="btn-secondary text-base px-8 py-4">
              Join Free Today
            </Link>
          </div>

          {/* Floating Shield */}
          <div className="flex justify-center mb-12">
            <div className="relative animate-float">
              <Shield size={80} className="neon-text-cyan" style={{ filter: 'drop-shadow(0 0 20px #00D9FF)' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full animate-spin-slow" style={{ border: '1px dashed rgba(0,217,255,0.3)' }} />
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="flex flex-col items-center gap-2 animate-bounce" style={{ color: 'var(--text-muted)' }}>
            <span className="text-xs" style={{ fontFamily: 'Orbitron, sans-serif', letterSpacing: '0.1em' }}>SCROLL</span>
            <ChevronDown size={20} />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Users, end: 50000, suffix: '+', label: 'Users Protected' },
              { icon: BookOpen, end: 1200, suffix: '+', label: 'Verified Experts' },
              { icon: AlertTriangle, end: 100000, suffix: '+', label: 'Scams Reported' },
              { icon: Clock, end: 24, suffix: '/7', label: 'Support' },
            ].map(({ icon: Icon, end, suffix, label }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <Icon size={24} className="neon-text-cyan mb-1" />
                <div className="text-3xl font-black neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  <AnimatedCounter end={end} suffix={suffix} />
                </div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Browse by <span className="gradient-text">Category</span>
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>Find the exact expert you need from our diverse community</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              to="/services"
              className="card p-6 group cursor-pointer"
            >
              <div className="text-4xl mb-4">{cat.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1rem' }}>
                {cat.title}
              </h3>
              <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{cat.desc}</p>
              <span className="text-xs neon-text-cyan">{cat.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              How It <span className="gradient-text">Works</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, i) => (
              <div key={step.step} className="text-center relative">
                {i < 3 && <div className="hidden lg:block absolute top-8 left-3/4 w-1/2 h-px" style={{ background: 'linear-gradient(90deg, var(--neon-cyan), transparent)' }} />}
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-black" style={{ background: 'var(--bg-tertiary)', border: '2px solid var(--neon-cyan)', color: 'var(--neon-cyan)', fontFamily: 'Orbitron, sans-serif', boxShadow: '0 0 15px rgba(0,217,255,0.3)' }}>
                  {step.step}
                </div>
                <h3 className="font-bold text-white mb-2" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem' }}>{step.title}</h3>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Experts */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Featured <span className="gradient-text">Experts</span>
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>Verified professionals ready to help you stay safe</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleProviders.map((expert) => (
            <div key={expert.id} className="card p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0" style={{ background: 'linear-gradient(135deg, #00D9FF, #FF00FF)', color: '#0A0E27' }}>
                  {expert.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-white truncate" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem' }}>{expert.name}</h3>
                    {expert.verified && (
                      <span className="text-xs px-1.5 py-0.5 rounded flex items-center gap-1 flex-shrink-0" style={{ background: 'rgba(0,255,159,0.15)', color: 'var(--neon-green)', border: '1px solid rgba(0,255,159,0.3)' }}>
                        <Check size={10} /> Verified
                      </span>
                    )}
                  </div>
                  <p className="text-sm neon-text-cyan">{expert.specialty}</p>
                </div>
              </div>
              <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{expert.bio}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-400" fill="currentColor" />
                  <span className="text-sm font-semibold text-white">{expert.rating}</span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({expert.reviews})</span>
                </div>
                <span className="font-bold neon-text-cyan">${expert.price}/hr</span>
              </div>
              <Link to={`/services/1`} className="btn-primary w-full mt-4 text-center block text-sm py-2">
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="max-w-4xl mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              What Our <span className="gradient-text">Community Says</span>
            </h2>
          </div>
          <div className="relative">
            <div className="card p-8 text-center">
              <div className="flex justify-center mb-4">
                {[...Array(sampleTestimonials[testimonialIndex].rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400" fill="currentColor" />
                ))}
              </div>
              <p className="text-lg mb-6 italic" style={{ color: 'var(--text-primary)', lineHeight: 1.8 }}>
                "{sampleTestimonials[testimonialIndex].text}"
              </p>
              <div>
                <div className="font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem' }}>
                  {sampleTestimonials[testimonialIndex].name}
                </div>
                <div className="text-sm neon-text-cyan">{sampleTestimonials[testimonialIndex].role}</div>
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-6">
              <button onClick={() => setTestimonialIndex(prev => (prev - 1 + sampleTestimonials.length) % sampleTestimonials.length)} className="btn-secondary p-2">
                <ChevronLeft size={20} />
              </button>
              {sampleTestimonials.map((_, i) => (
                <button key={i} onClick={() => setTestimonialIndex(i)} className="w-2 h-2 rounded-full transition-all" style={{ background: i === testimonialIndex ? 'var(--neon-cyan)' : 'var(--border)' }} />
              ))}
              <button onClick={() => setTestimonialIndex(prev => (prev + 1) % sampleTestimonials.length)} className="btn-secondary p-2">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Section */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Free vs <span className="gradient-text">Premium</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { plan: 'Free', price: '$0', features: ['5 service bookings/month', 'Community forum access', 'Basic scam alerts', 'Email support'], highlight: false },
            { plan: 'Premium', price: '$9.99', period: '/mo', features: ['Unlimited bookings', 'Priority expert access', 'Real-time threat alerts', 'Direct messaging', 'AI Safety Assistant', '24/7 priority support'], highlight: true },
          ].map((plan) => (
            <div key={plan.plan} className={`rounded-2xl p-8 relative ${plan.highlight ? '' : 'card'}`} style={plan.highlight ? { background: 'var(--bg-secondary)', border: '2px solid var(--neon-cyan)', boxShadow: '0 0 40px rgba(0,217,255,0.2)' } : {}}>
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold" style={{ background: 'linear-gradient(135deg, #00D9FF, #0066FF)', color: '#0A0E27', fontFamily: 'Orbitron, sans-serif' }}>
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>{plan.plan}</h3>
              <div className="text-4xl font-black mb-6" style={{ fontFamily: 'Orbitron, sans-serif', color: plan.highlight ? 'var(--neon-cyan)' : 'var(--text-primary)' }}>
                {plan.price}<span className="text-lg font-normal" style={{ color: 'var(--text-muted)' }}>{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <Check size={16} style={{ color: plan.highlight ? 'var(--neon-green)' : 'var(--text-muted)', flexShrink: 0 }} />
                    <span style={{ color: 'var(--text-primary)' }}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link to={plan.highlight ? '/subscription' : '/register'} className={`w-full text-center block ${plan.highlight ? 'btn-primary' : 'btn-secondary'}`}>
                {plan.highlight ? 'Go Premium' : 'Get Started Free'}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Stay <span className="gradient-text">Informed</span>
          </h2>
          <p className="mb-8" style={{ color: 'var(--text-muted)' }}>Get the latest scam alerts and safety tips delivered to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" className="input-field flex-1" />
            <button className="btn-primary whitespace-nowrap">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
}
