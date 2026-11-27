import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, User, Phone, Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function Login({ onClose, inline = false }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '' });

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      navigate('/');
    }
  };

  useEffect(() => {
    if (inline || !onClose) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inline, onClose]);

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 900);
  };

  const successCard = (
    <div className="bg-white rounded-2xl p-6 sm:p-10 max-w-sm w-full text-center shadow-2xl border border-slate-100 my-auto">
      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <span className="text-3xl">🏔️</span>
      </div>
      <h3 className="text-xl font-black text-slate-900">Welcome to Pinnacle Himalayas!</h3>
      <p className="text-sm text-slate-500 mt-2">You are now logged in. Explore our mountain tours and packages.</p>
      <button
        type="button"
        onClick={handleClose}
        className="mt-6 w-full py-3 min-h-[44px] bg-[#e6513b] hover:bg-[#c9402c] text-white font-bold rounded-xl transition-colors"
      >
        Start Exploring
      </button>
    </div>
  );

  const authCard = (
    <div
      className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden border border-slate-100 my-auto max-h-[94dvh] flex flex-col"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="bg-[#e6513b] p-5 sm:p-6 text-white relative shrink-0">
        {!inline && (
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close login modal"
            className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <h2 className="text-xl font-black pr-8">
          {mode === 'login' ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-white/80 text-xs mt-1">
          {mode === 'login' ? 'Sign in to manage your bookings' : 'Join and start exploring Himalayas'}
        </p>
      </div>

      {/* Tab Toggle */}
      <div className="flex border-b border-slate-100 shrink-0">
        <button
          type="button"
          onClick={() => setMode('login')}
          className={`flex-1 py-3 min-h-[44px] text-sm font-bold transition-colors ${mode === 'login' ? 'text-[#e6513b] border-b-2 border-[#e6513b]' : 'text-slate-500'}`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => setMode('register')}
          className={`flex-1 py-3 min-h-[44px] text-sm font-bold transition-colors ${mode === 'register' ? 'text-[#e6513b] border-b-2 border-[#e6513b]' : 'text-slate-500'}`}
        >
          Register
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto">
        {mode === 'register' && (
          <div className="relative">
            <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <input type="text" required placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
              className="w-full pl-9 pr-3 py-2.5 min-h-[42px] border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#e6513b]" />
          </div>
        )}

        {mode === 'register' && (
          <div className="relative">
            <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <input type="tel" required placeholder="Phone (WhatsApp)" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
              className="w-full pl-9 pr-3 py-2.5 min-h-[42px] border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#e6513b]" />
          </div>
        )}

        <div className="relative">
          <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          <input type="email" required placeholder="Email Address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
            className="w-full pl-9 pr-3 py-2.5 min-h-[42px] border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#e6513b]" />
        </div>

        <div className="relative">
          <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          <input type={showPw ? 'text' : 'password'} required placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
            className="w-full pl-9 pr-10 py-2.5 min-h-[42px] border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#e6513b]" />
          <button
            type="button"
            onClick={() => setShowPw(!showPw)}
            aria-label={showPw ? 'Hide password' : 'Show password'}
            className="absolute right-2 top-1.5 w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-600"
          >
            {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        {mode === 'login' && (
          <div className="text-right text-xs text-[#e6513b] font-semibold cursor-pointer hover:underline">
            Forgot Password?
          </div>
        )}

        <button type="submit" disabled={loading}
          className="w-full py-3 min-h-[44px] bg-[#e6513b] hover:bg-[#c9402c] text-white font-black rounded-xl transition-colors shadow disabled:opacity-60">
          {loading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Create Account'}
        </button>

        <p className="text-center text-xs text-slate-500">
          {mode === 'login' ? (
            <>Don't have an account? <button type="button" onClick={() => setMode('register')} className="text-[#e6513b] font-bold hover:underline">Register</button></>
          ) : (
            <>Already have an account? <button type="button" onClick={() => setMode('login')} className="text-[#e6513b] font-bold hover:underline">Sign In</button></>
          )}
        </p>

        <p className="text-center text-[11px] text-slate-400">
          Demo: use any email &amp; password to continue
        </p>
      </form>
    </div>
  );

  if (inline) {
    return (
      <div className="bg-slate-50 min-h-[75dvh] flex items-center justify-center p-4 sm:py-16">
        {success ? successCard : authCard}
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-4"
      onClick={handleClose}
    >
      {success ? successCard : authCard}
    </div>
  );
}
