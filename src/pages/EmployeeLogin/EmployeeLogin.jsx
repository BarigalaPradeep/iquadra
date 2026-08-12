import React, { useState } from 'react';
import { ShieldCheck, Lock, User, KeyRound, ArrowRight, CheckCircle2, Server, LogOut, FileText, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EmployeeLogin() {
  const [empId, setEmpId] = useState('');
  const [password, setPassword] = useState('');
  const [mfaCode, setMfaCode] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsLoggedIn(true);
    }, 1200);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmpId('');
    setPassword('');
    setMfaCode('');
  };

  return (
    <div className="pt-32 pb-20 bg-[#090d16] min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full mx-auto px-4">
        
        {isLoggedIn ? (
          /* Employee Dashboard Simulator */
          <div className="glass-card rounded-3xl p-8 border border-slate-700 shadow-2xl space-y-6 animate-in">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-sm">
                  {empId.substring(0, 2).toUpperCase() || 'IQ'}
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">Employee Portal</h2>
                  <p className="text-xs text-cyan-400 font-mono">ID: {empId || 'IQ-94821'}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-900"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center space-x-3 text-xs text-emerald-300">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Zero-Trust Session Authenticated via MFA</span>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quick Portal Tools</div>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-left hover:border-cyan-500/40 transition-all space-y-1">
                  <Server className="w-5 h-5 text-cyan-400" />
                  <div className="text-xs font-bold text-white">NOC Telemetry</div>
                  <div className="text-[10px] text-slate-400">Live Server Status</div>
                </button>

                <button className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-left hover:border-cyan-500/40 transition-all space-y-1">
                  <FileText className="w-5 h-5 text-purple-400" />
                  <div className="text-xs font-bold text-white">Internal Docs</div>
                  <div className="text-[10px] text-slate-400">RAG Knowledge Base</div>
                </button>
              </div>
            </div>

            <div className="pt-2 text-center">
              <Link to="/" className="text-xs font-semibold text-slate-400 hover:text-cyan-300">
                &larr; Back to iQuadra Public Home
              </Link>
            </div>
          </div>
        ) : (
          /* Login Form */
          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-2xl space-y-6">
            
            <div className="text-center space-y-2">
              <img
                src="/images/logo/iquadra-logo.svg"
                alt="iQuadra Logo"
                className="h-10 w-auto mx-auto mb-2"
              />
              <h1 className="text-2xl font-extrabold text-white">Employee Secure Portal</h1>
              <p className="text-xs text-slate-400">Restricted to authorized iQuadra personnel</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Employee ID / Corporate Email</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={empId}
                    onChange={(e) => setEmpId(e.target.value)}
                    placeholder="emp-1042@iquadra.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">6-Digit MFA Security Token</label>
                <div className="relative">
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value)}
                    placeholder="849201"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-cyan-400 font-mono tracking-widest text-sm focus:outline-none focus:border-cyan-400"
                  />
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center space-x-2 mt-2"
              >
                {loading ? (
                  <span>Authenticating Session...</span>
                ) : (
                  <>
                    <span>Authenticate &amp; Access Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="text-center pt-2 border-t border-slate-800">
              <span className="text-[11px] text-slate-500">
                Protected by SecEX Zero-Trust IAM Policy v4.2
              </span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
