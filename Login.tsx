
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Mail, Lock, ChevronDown, Check } from 'lucide-react';
import { SystemRole } from '../types';

interface LoginProps {
  onLogin: (role: SystemRole) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('admin@legaloai.com');
  const [password, setPassword] = useState('password');
  const [role, setRole] = useState<SystemRole>(SystemRole.SUPER_ADMIN);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const roles = Object.values(SystemRole);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(role);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f0f4f8] p-4 relative overflow-hidden">
      {/* Background blobs for depth */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute -top-24 -left-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-60" 
      />
      <motion.div 
        animate={{ scale: [1, 1.1, 1], rotate: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        className="absolute -bottom-24 -right-24 w-[30rem] h-[30rem] bg-indigo-100 rounded-full blur-3xl opacity-60" 
      />

      <div className="max-w-[1200px] w-full flex flex-col md:flex-row items-center gap-16 z-10">
        {/* Left Side Brand */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 space-y-4"
        >
          <div className="flex items-center gap-4">
             <div className="w-16 h-16 bg-[#1e293b] rounded-2xl flex items-center justify-center shadow-xl">
               <Shield className="text-white w-10 h-10" />
             </div>
             <h1 className="text-4xl font-extrabold text-[#1e293b] tracking-tight">LegaloAI</h1>
          </div>
          <p className="text-xl text-slate-500 font-medium">Compliance & Legal Intelligence Platform</p>
          <div className="pt-8 flex gap-4">
            <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-white/40 shadow-sm min-w-[200px]">
                <div className="text-blue-600 font-bold text-2xl">99.9%</div>
                <div className="text-sm text-slate-500 font-semibold">Uptime Assurance</div>
            </div>
          </div>
        </motion.div>

        {/* Right Side Login Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="w-full max-w-md bg-white rounded-[40px] shadow-2xl p-10 border border-slate-100 relative"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-[#1e293b] tracking-tight">ENTERPRISE LOGIN</h2>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mt-2">Compliance & Legal Intelligence Platform</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest pl-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-[#f0f4f9] border-none rounded-2xl py-4 pl-12 pr-4 text-[#1e293b] font-semibold focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                  placeholder="admin@legaloai.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest pl-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-[#f0f4f9] border-none rounded-2xl py-4 pl-12 pr-4 text-[#1e293b] font-semibold focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="space-y-2 relative">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest pl-1">System Role</label>
              <button
                type="button"
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className="w-full bg-[#f0f4f9] border-none rounded-2xl py-4 px-6 flex items-center justify-between text-[#1e293b] font-extrabold text-sm transition-all hover:bg-[#e2e8f0]"
              >
                <div className="flex items-center gap-3">
                   <Shield className="w-4 h-4 text-slate-400" />
                   {role.replace('_', ' ')}
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showRoleMenu ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {showRoleMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-20"
                  >
                    {roles.map(r => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => { setRole(r); setShowRoleMenu(false); }}
                        className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 flex items-center justify-between font-bold text-xs text-[#1e293b]"
                      >
                        {r.replace('_', ' ')}
                        {role === r && <Check className="w-4 h-4 text-blue-500" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between pt-2">
               <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-5 h-5 rounded-md border-slate-200 text-blue-600 focus:ring-blue-500/20" />
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest group-hover:text-slate-600 transition-colors">Remember Me</span>
               </label>
               <button type="button" className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest hover:text-blue-700 transition-colors">Forgot Password?</button>
            </div>

            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-[#1e293b] text-white rounded-2xl py-5 font-extrabold text-sm uppercase tracking-widest shadow-xl shadow-blue-900/10 hover:bg-[#0f172a] transition-all"
            >
              Sign In to Dashboard
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
