
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Zap, ChevronDown, LogOut, User as UserIcon, Settings, Shield } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

export const DashboardHeader: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="h-24 bg-white/80 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-30 px-10 flex items-center justify-between">
      <div className="flex flex-col">
        <h2 className="text-2xl font-black text-[#1e293b] tracking-tight">Enterprise Console</h2>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
          <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Live System Status</span>
        </div>
      </div>

      <div className="flex items-center gap-8">
        {/* Intelligence Action */}
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="bg-blue-600 text-white px-8 py-3 rounded-2xl flex items-center gap-3 font-black text-xs shadow-xl shadow-blue-500/20 border border-blue-500 hover:bg-blue-700 transition-all"
        >
          <Zap size={16} fill="currentColor" />
          AI Analysis
        </motion.button>

        {/* Notifications */}
        <div className="relative p-3 bg-slate-50 rounded-2xl border border-slate-100 group cursor-pointer hover:bg-white hover:shadow-lg transition-all">
          <Bell className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <div 
            className="flex items-center gap-4 pl-8 border-l border-slate-100 cursor-pointer group select-none"
            onClick={() => setShowDropdown(!showDropdown)}
          >
             <div className="flex flex-col items-end">
                <span className="text-sm font-black text-[#1e293b] group-hover:text-blue-600 transition-colors">{user.name}</span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{user.role.replace('_', ' ')}</span>
             </div>
             <div className="relative">
                <img 
                  src={user.avatar} 
                  className="w-12 h-12 rounded-[18px] object-cover shadow-2xl border-2 border-white group-hover:border-blue-100 transition-all" 
                  alt="avatar" 
                />
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 w-3.5 h-3.5 rounded-full border-2 border-white shadow-lg" />
             </div>
             <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`} />
          </div>

          <AnimatePresence>
            {showDropdown && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute right-0 mt-5 w-72 bg-white rounded-[32px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] border border-slate-100 p-3 z-50 overflow-hidden"
                >
                  <div className="px-5 py-4 mb-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Authenticated as</p>
                    <p className="text-sm font-black text-[#1e293b] truncate">{user.email}</p>
                  </div>

                  <div className="space-y-1">
                    <button className="w-full flex items-center gap-3 px-5 py-4 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-2xl transition-all text-left">
                      <UserIcon size={18} />
                      Profile Management
                    </button>
                    <button className="w-full flex items-center gap-3 px-5 py-4 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-2xl transition-all text-left">
                      <Shield size={18} />
                      Security Audit
                    </button>
                    <button className="w-full flex items-center gap-3 px-5 py-4 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-2xl transition-all text-left">
                      <Settings size={18} />
                      System Preferences
                    </button>
                  </div>
                  
                  <div className="h-px bg-slate-100 my-3 mx-4" />
                  
                  <button 
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 px-5 py-4 text-sm font-black text-rose-500 hover:bg-rose-50 rounded-2xl transition-all text-left"
                  >
                    <LogOut size={18} />
                    Terminiate Session
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
