import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Eye, EyeOff, Mail, Lock, User, AlertCircle, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

function PasswordRequirement({ met, text }) {
  return (
    <li className="flex items-center gap-2 text-xs">
      <span style={{ color: met ? 'var(--neon-green)' : 'var(--border)' }}>
        {met ? <Check size={12} /> : '○'}
      </span>
      <span style={{ color: met ? 'var(--text-primary)' : 'var(--text-muted)' }}>{text}</span>
    </li>
  );
}

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', accountType: 'client', agreeTerms: false });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const pwChecks = {
    length: form.password.length >= 8,
    upper: /[A-Z]/.test(form.password),
    lower: /[a-z]/.test(form.password),
    numOrSym: /[\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(form.password),
  };
  const passwordStrong = Object.values(pwChecks).every(Boolean);

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!passwordStrong) errs.password = 'Password must meet all requirements';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (!form.agreeTerms) errs.agreeTerms = 'You must agree to the terms';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      await register(form.email, form.password, form.name, form.accountType);
      toast.success('Account created! Welcome to TrustWithVs!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      toast.success('Signed up with Google!');
      navigate('/dashboard');
    } catch {
      toast.error('Google signup failed.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 grid-bg">
      <div className="w-full max-w-md">
        <div className="rounded-2xl p-8" style={{ background: 'var(--bg-secondary)', border: '1px solid rgba(0,217,255,0.3)', boxShadow: '0 0 40px rgba(0,217,255,0.1)' }}>
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield size={32} style={{ color: 'var(--neon-cyan)', filter: 'drop-shadow(0 0 8px #00D9FF)' }} />
              <span className="text-2xl font-black gradient-text" style={{ fontFamily: 'Orbitron, sans-serif' }}>TrustWithVs</span>
            </div>
            <h1 className="text-xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>Create Account</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Join the Trust & Safety community</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Account Type Toggle */}
            <div>
              <label className="block text-xs font-bold mb-2 neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif', letterSpacing: '0.1em' }}>ACCOUNT TYPE</label>
              <div className="flex rounded-lg overflow-hidden" style={{ border: '1px solid var(--border)' }}>
                {['client', 'provider'].map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setForm(prev => ({ ...prev, accountType: type }))}
                    className="flex-1 py-2.5 text-sm font-semibold capitalize transition-all"
                    style={{
                      background: form.accountType === type ? 'linear-gradient(135deg, #00D9FF22, #0066FF22)' : 'transparent',
                      color: form.accountType === type ? 'var(--neon-cyan)' : 'var(--text-muted)',
                      borderRight: type === 'client' ? '1px solid var(--border)' : 'none',
                    }}
                  >
                    {type === 'client' ? '👤 Client' : '🛡️ Expert'}
                  </button>
                ))}
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-xs font-bold mb-2 neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif', letterSpacing: '0.1em' }}>FULL NAME</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input type="text" value={form.name} onChange={set('name')} placeholder="Your full name" className="input-field pl-10" style={errors.name ? { borderColor: 'var(--neon-pink)' } : {}} />
              </div>
              {errors.name && <p className="mt-1 text-xs flex items-center gap-1" style={{ color: 'var(--neon-pink)' }}><AlertCircle size={12} /> {errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold mb-2 neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif', letterSpacing: '0.1em' }}>EMAIL</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className="input-field pl-10" style={errors.email ? { borderColor: 'var(--neon-pink)' } : {}} />
              </div>
              {errors.email && <p className="mt-1 text-xs flex items-center gap-1" style={{ color: 'var(--neon-pink)' }}><AlertCircle size={12} /> {errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold mb-2 neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif', letterSpacing: '0.1em' }}>PASSWORD</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={set('password')} placeholder="Create password" className="input-field pl-10 pr-10" style={errors.password ? { borderColor: 'var(--neon-pink)' } : {}} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {form.password && (
                <ul className="mt-2 space-y-1 p-3 rounded-lg" style={{ background: 'var(--bg-tertiary)' }}>
                  <PasswordRequirement met={pwChecks.length} text="At least 8 characters" />
                  <PasswordRequirement met={pwChecks.upper} text="One uppercase letter" />
                  <PasswordRequirement met={pwChecks.lower} text="One lowercase letter" />
                  <PasswordRequirement met={pwChecks.numOrSym} text="One number or symbol" />
                </ul>
              )}
              {errors.password && <p className="mt-1 text-xs flex items-center gap-1" style={{ color: 'var(--neon-pink)' }}><AlertCircle size={12} /> {errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-bold mb-2 neon-text-cyan" style={{ fontFamily: 'Orbitron, sans-serif', letterSpacing: '0.1em' }}>CONFIRM PASSWORD</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input type={showConfirm ? 'text' : 'password'} value={form.confirmPassword} onChange={set('confirmPassword')} placeholder="Confirm password" className="input-field pl-10 pr-10" style={errors.confirmPassword ? { borderColor: 'var(--neon-pink)' } : form.confirmPassword && form.password === form.confirmPassword ? { borderColor: 'var(--neon-green)' } : {}} />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {form.confirmPassword && form.password === form.confirmPassword && (
                <p className="mt-1 text-xs flex items-center gap-1" style={{ color: 'var(--neon-green)' }}><Check size={12} /> Passwords match</p>
              )}
              {errors.confirmPassword && <p className="mt-1 text-xs flex items-center gap-1" style={{ color: 'var(--neon-pink)' }}><AlertCircle size={12} /> {errors.confirmPassword}</p>}
            </div>

            {/* Terms */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" checked={form.agreeTerms} onChange={set('agreeTerms')} className="w-4 h-4 mt-0.5 rounded flex-shrink-0" style={{ accentColor: 'var(--neon-cyan)' }} />
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  I agree to the{' '}
                  <a href="#" className="neon-text-cyan hover:underline">Terms of Service</a> and{' '}
                  <a href="#" className="neon-text-cyan hover:underline">Privacy Policy</a>
                </span>
              </label>
              {errors.agreeTerms && <p className="mt-1 text-xs flex items-center gap-1" style={{ color: 'var(--neon-pink)' }}><AlertCircle size={12} /> {errors.agreeTerms}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
              {loading ? <><span className="animate-spin">⟳</span> Creating account...</> : 'Create Account'}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>OR</span>
            <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          </div>

          <button
            onClick={handleGoogle}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-lg font-semibold text-sm transition-all hover:scale-105"
            style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z"/><path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"/></svg>
            Continue with Google
          </button>

          <p className="text-center text-sm mt-6" style={{ color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" className="neon-text-cyan hover:underline font-semibold">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
