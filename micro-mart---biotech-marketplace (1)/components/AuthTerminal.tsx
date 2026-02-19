
import React, { useState, useEffect } from 'react';
import { Fingerprint, Mail, Lock, Dna, User, Beaker, ArrowRight, ShieldCheck, Loader2, CheckCircle2 } from 'lucide-react';

interface AuthTerminalProps {
  onAuthorized: () => void;
}

const AuthTerminal: React.FC<AuthTerminalProps> = ({ onAuthorized }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [niche, setNiche] = useState('Scientist');
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const [strength, setStrength] = useState(0);
  const [error, setError] = useState('');

  // The required key to enter
  const MASTER_KEY = 'BIOVERSE-25';

  useEffect(() => {
    if (!password) {
      setStrength(0);
      return;
    }
    let s = 0;
    if (password.length > 6) s += 25;
    if (/[A-Z]/.test(password)) s += 25;
    if (/[0-9]/.test(password)) s += 25;
    if (/[^A-Za-z0-9]/.test(password)) s += 25;
    setStrength(s);
    if (error) setError('');
  }, [password]);

  const handleAuth = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (password !== MASTER_KEY) {
      setError(`INVALID ACCESS KEY. HINT: ${MASTER_KEY}`);
      return;
    }

    setIsAuthorizing(true);
    setError('');
    
    // Simulate biometric/neural scan
    setTimeout(() => {
      onAuthorized();
    }, 2000);
  };

  const triggerBiometric = () => {
    // For convenience, if biometric is clicked, we auto-fill the key if empty 
    // or just try to auth with current
    if (!password) setPassword(MASTER_KEY);
    setTimeout(() => handleAuth(), 100);
  };

  const getStrengthColor = () => {
    if (strength <= 25) return 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]';
    if (strength <= 50) return 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]';
    if (strength <= 75) return 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]';
    return 'bg-lime-500 shadow-[0_0_10px_rgba(173,255,47,0.5)]';
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0a0a0a] overflow-hidden">
      {/* Bioluminescent Background Animation */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-lime-500/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
        
        <svg className="w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="none">
           <path d="M0,50 Q25,30 50,50 T100,50" fill="none" stroke="rgba(0,242,255,0.2)" strokeWidth="0.1" className="animate-breathe" />
           <path d="M0,40 Q25,60 50,40 T100,40" fill="none" stroke="rgba(173,255,47,0.2)" strokeWidth="0.1" className="animate-breathe delay-75" />
        </svg>
      </div>

      <div className="relative w-full max-w-md px-6 animate-in zoom-in fade-in duration-700">
        <div className="glass-dark rounded-[2.5rem] border border-cyan-500/30 shadow-[0_0_50px_rgba(0,242,255,0.1)] p-8 md:p-10 relative overflow-hidden backdrop-blur-[30px]">
          
          <div className="relative z-10">
            <div className="flex justify-center mb-8">
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl glow-cyan">
                <Beaker className="w-8 h-8 text-cyan-400" />
              </div>
            </div>

            <div className="text-center mb-10">
              <h1 className="text-2xl font-black text-white tracking-[0.2em] uppercase mb-2">
                {mode === 'login' ? 'Authorize Access' : 'Sequence Profile'}
              </h1>
              <p className="text-[10px] font-bold text-slate-500 tracking-[0.3em] uppercase opacity-60">
                {isAuthorizing ? 'Neural Link In Progress...' : 'Biometric Authentication Terminal'}
              </p>
            </div>

            <form onSubmit={handleAuth} className="space-y-6">
              {mode === 'register' && (
                <div className="relative group">
                  <User className="absolute left-0 bottom-3 w-4 h-4 text-slate-600 group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type="text"
                    required
                    placeholder="Full Identity Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-transparent border-b border-white/10 py-2.5 pl-8 text-sm text-white focus:outline-none focus:border-cyan-400 transition-all placeholder:text-slate-800 font-medium"
                  />
                </div>
              )}

              <div className="relative group">
                <Mail className="absolute left-0 bottom-3 w-4 h-4 text-slate-600 group-focus-within:text-cyan-400 transition-colors" />
                <input
                  type="email"
                  required
                  placeholder="Neural Mail Node"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-white/10 py-2.5 pl-8 text-sm text-white focus:outline-none focus:border-cyan-400 transition-all placeholder:text-slate-800 font-medium"
                />
              </div>

              {mode === 'register' && (
                <div className="relative group">
                  <Dna className="absolute left-0 bottom-3 w-4 h-4 text-slate-600 group-focus-within:text-cyan-400 transition-colors" />
                  <select
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className="w-full bg-transparent border-b border-white/10 py-2.5 pl-8 text-sm text-white focus:outline-none focus:border-cyan-400 transition-all font-medium appearance-none cursor-pointer"
                  >
                    <option className="bg-[#0a0a0a]" value="Scientist">Research Scientist</option>
                    <option className="bg-[#0a0a0a]" value="Entrepreneur">Bio-Entrepreneur</option>
                    <option className="bg-[#0a0a0a]" value="Hobbyist">Synthetic Hobbyist</option>
                  </select>
                </div>
              )}

              <div className="relative group">
                <Lock className="absolute left-0 bottom-3 w-4 h-4 text-slate-600 group-focus-within:text-cyan-400 transition-colors" />
                <input
                  type="password"
                  required
                  placeholder="Authorization Key"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full bg-transparent border-b py-2.5 pl-8 text-sm transition-all placeholder:text-slate-800 font-medium ${
                    error ? 'border-red-500 text-red-400' : 'border-white/10 text-white focus:border-cyan-400'
                  }`}
                />
                
                {password === MASTER_KEY && (
                  <div className="absolute right-0 bottom-3">
                    <CheckCircle2 className="w-4 h-4 text-lime-400 animate-pulse" />
                  </div>
                )}
                
                {mode === 'register' && (
                  <div className="mt-3">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[7px] font-black text-slate-600 uppercase tracking-widest">DNA Complexity</span>
                      <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest">{strength}% Sequence</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full transition-all duration-500 ${getStrengthColor()}`} style={{ width: `${strength}%` }}></div>
                    </div>
                  </div>
                )}
              </div>

              {error && (
                <p className="text-[9px] font-black text-red-500 uppercase tracking-widest text-center animate-bounce">
                  {error}
                </p>
              )}

              <div className="pt-6 space-y-4">
                <button
                  type="button"
                  disabled={isAuthorizing}
                  onClick={triggerBiometric}
                  className={`w-full flex items-center justify-between px-6 py-4 border rounded-2xl transition-all duration-300 group ${
                    isAuthorizing ? 'bg-lime-500/20 border-lime-500/40 text-lime-400' : 'bg-lime-500/5 border-lime-500/20 text-lime-500/60 hover:bg-lime-500/10 hover:border-lime-500/30'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    {isAuthorizing ? 'Biometric Sync Active' : 'Simulate Biometric Scan'}
                  </span>
                  <Fingerprint className={`w-5 h-5 ${isAuthorizing ? 'animate-pulse' : 'group-active:scale-90 transition-transform'}`} />
                </button>

                <button
                  type="submit"
                  disabled={isAuthorizing}
                  className="w-full group relative flex items-center justify-center py-4 bg-cyan-500 text-black rounded-2xl font-black tracking-[0.2em] uppercase text-xs shadow-[0_0_30px_rgba(0,242,255,0.2)] hover:scale-[1.02] active:scale-95 transition-all overflow-hidden"
                >
                  {isAuthorizing ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying Sequence...</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span>{mode === 'login' ? 'Generate Link' : 'Initialize Profile'}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-8 text-center">
              <button
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="text-[9px] font-black text-slate-600 hover:text-cyan-400 transition-colors uppercase tracking-[0.3em]"
              >
                {mode === 'login' ? 'Need a new sequence? Register' : 'Existing Neural Link? Login'}
              </button>
            </div>
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] opacity-[0.02] pointer-events-none rotate-45">
            <Dna className="w-full h-full animate-breathe" />
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3 opacity-30 text-[8px] font-black text-slate-700 uppercase tracking-[0.4em]">
          <ShieldCheck className="w-3 h-3" /> Terminal ID: BV-2025-A
        </div>
      </div>
    </div>
  );
};

export default AuthTerminal;
