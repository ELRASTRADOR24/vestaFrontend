"use client";

import React, { useState } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Sparkles, ArrowRight, Mail, Lock, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center py-12 px-4 relative overflow-hidden bg-[#0f1115] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass-panel border border-primary/20 mb-8 shadow-xl">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Intelligence Access</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-black uppercase tracking-tighter italic mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 leading-none">
            Welcome
          </h1>
          <p className="text-white/40 font-black uppercase tracking-[0.2em] text-xs italic">Sign in to your VESTA mission control</p>
        </div>

        <div className="glass-panel border-white/10 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
          {/* Inner Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -mr-32 -mt-32 group-hover:bg-primary/10 transition-colors duration-1000" />

          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-[10px] font-black uppercase tracking-widest text-center shadow-lg animate-shake">
                {error}
              </div>
            )}

            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-4 italic border-l-2 border-primary/50 pl-2">Email Arena</label>
              <div className="relative group/input">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20 group-focus-within/input:text-primary transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/40 border border-white/5 rounded-2xl px-14 py-5 font-bold text-sm text-white placeholder:text-white/10 focus:outline-none focus:border-primary/50 focus:bg-black/60 transition-all shadow-inner"
                  placeholder="name@vesta.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 ml-4 italic border-l-2 border-primary/50 pl-2">Security Key</label>
              <div className="relative group/input">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20 group-focus-within/input:text-primary transition-colors" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/40 border border-white/5 rounded-2xl px-14 py-5 font-bold text-sm text-white placeholder:text-white/10 focus:outline-none focus:border-primary/50 focus:bg-black/60 transition-all shadow-inner"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full py-8 rounded-2xl bg-white text-black hover:bg-neutral-200 font-black uppercase tracking-[0.2em] gap-3 shadow-2xl transition-transform hover:scale-[1.02] active:scale-[0.98]"
              disabled={loading}
            >
              {loading ? <Activity className="h-5 w-5 animate-spin" /> : <>Access Dashboard <ArrowRight className="h-4 w-4" /></>}
            </Button>
          </form>
        </div>

        <p className="text-center mt-12 text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">
          New to the arena? <Link href="/register" className="text-primary hover:text-white transition-colors italic border-b border-primary/30 pb-0.5">Initialize Profile</Link>
        </p>
      </div>
    </div>
  );
}
