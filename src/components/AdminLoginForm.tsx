import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Lock, Mail, KeyRound, ArrowLeft } from 'lucide-react';

export const AdminLoginForm: React.FC = () => {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [showRecovery, setShowRecovery] = useState(false);
  const [recoveryToken, setRecoveryToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [recoveryMessage, setRecoveryMessage] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await login(email.trim(), password);
      if (!res.success) setError(res.error || 'Sign-in failed.');
    } finally {
      setBusy(false);
    }
  };

  const recoverPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setRecoveryMessage('');
    setBusy(true);
    try {
      const res = await fetch('/api/admin-recover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: recoveryToken.trim(), newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(typeof data.error === 'string' ? data.error : 'Password recovery failed.');
        return;
      }
      setRecoveryMessage('Password reset successfully. Ab ab naye password se sign in karein.');
      setPassword(newPassword);
      setRecoveryToken('');
      setNewPassword('');
      setShowRecovery(false);
    } catch {
      setError('Server se connection nahi ho saka. Dobara koshish karein.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4 text-left">
      {!showRecovery ? (
        <>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 text-base border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#17365D]/40 focus:border-[#17365D]"
                />
              </div>
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 text-base border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#17365D]/40 focus:border-[#17365D]"
                />
              </div>
            </div>
            {error && (
              <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}
            {recoveryMessage && (
              <p role="status" className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                {recoveryMessage}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="w-full py-3 bg-[#17365D] hover:bg-[#0B1F3A] disabled:opacity-60 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
          <div className="text-right">
            <button
              type="button"
              onClick={() => { setError(''); setShowRecovery(true); }}
              className="text-sm font-semibold text-[#17365D] hover:text-[#0B1F3A] hover:underline"
            >
              Forgot password?
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={recoverPassword} className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Reset admin password</h3>
            <p className="text-sm text-slate-500 mt-1">
              Apna one-time recovery token aur naya password enter karein.
            </p>
          </div>
          <div>
            <label htmlFor="recovery-token" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Recovery token
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                id="recovery-token"
                type="password"
                required
                autoComplete="off"
                value={recoveryToken}
                onChange={(e) => setRecoveryToken(e.target.value)}
                className="w-full pl-9 pr-3 py-3 text-base border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#17365D]/40 focus:border-[#17365D]"
              />
            </div>
          </div>
          <div>
            <label htmlFor="recovery-new-password" className="block text-sm font-semibold text-slate-700 mb-1.5">
              New password (12–128 characters)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                id="recovery-new-password"
                type="password"
                required
                minLength={12}
                maxLength={128}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-3 text-base border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#17365D]/40 focus:border-[#17365D]"
              />
            </div>
          </div>
          {error && (
            <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={busy || recoveryToken.trim().length < 32 || newPassword.length < 12}
            className="w-full py-3 bg-[#17365D] hover:bg-[#0B1F3A] disabled:opacity-60 text-white rounded-xl text-sm font-semibold transition-colors"
          >
            {busy ? 'Resetting password…' : 'Reset password'}
          </button>
          <button
            type="button"
            onClick={() => { setShowRecovery(false); setError(''); }}
            className="w-full inline-flex items-center justify-center gap-2 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" /> Back to sign in
          </button>
        </form>
      )}
    </div>
  );
};
