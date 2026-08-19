import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { api } from '../../lib/api';
import { Crown, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const { handleAdminLogin, notifyError, notifySuccess } = useApp();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      notifyError('Please enter both username/email and password.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await api.login(username, password);
      handleAdminLogin(res.user, res.token);
    } catch (err: any) {
      notifyError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-[#0B1916]">
      <div className="bg-[#142924]/80 border border-[#D4AF37]/40 rounded-3xl p-8 sm:p-10 max-w-md w-full shadow-2xl backdrop-blur-md space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#0B1916] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mx-auto shadow-lg shadow-amber-950/50">
            <Crown className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-white">
            Banquet CMS Portal
          </h2>
          <p className="text-xs text-stone-400">
            Enter administrative credentials to manage reservations, halls, menus & decor.
          </p>
        </div>

        {/* Demo credentials hint box */}
        <div className="bg-[#0B1916] border border-[#D4AF37]/20 rounded-xl p-3.5 text-xs text-stone-300 space-y-1">
          <div className="flex items-center gap-1.5 text-[#D4AF37] font-semibold text-[11px] uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Default Administrator Credentials:</span>
          </div>
          <div className="flex justify-between font-mono text-[11px] text-amber-100 pt-0.5">
            <span>User: <strong>admin</strong></span>
            <span>Password: <strong>admin123</strong></span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-300">Username</label>
            <div className="relative">
              <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-300">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C665] to-[#B89332] text-[#0B1916] font-bold text-xs tracking-wide shadow-xl hover:scale-102 transition flex items-center justify-center gap-2"
          >
            <span>{isLoading ? 'Signing In...' : 'Sign In to Management Portal'}</span>
            <ArrowRight className="w-4 h-4 text-[#0B1916]" />
          </button>
        </form>
      </div>
    </div>
  );
};
