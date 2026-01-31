
import React from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { SIDEBAR_LINKS, APP_NAME } from '../constants';

interface SidebarProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeId, onNavigate }) => {
  return (
    <aside className="w-72 bg-white border-r border-slate-100 flex flex-col h-screen fixed left-0 top-0 z-40">
      <div className="p-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-[#1e293b] rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/20">
          <Shield className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-[#1e293b] tracking-tight">{APP_NAME}</h1>
          <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-[0.2em] -mt-1">Intelligence Hub</p>
        </div>
      </div>

      <nav className="flex-1 px-4 overflow-y-auto space-y-2 py-4">
        {SIDEBAR_LINKS.map(link => (
          <motion.button
            key={link.id}
            onClick={() => onNavigate(link.id)}
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.95 }}
            className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all font-bold text-sm ${
              activeId === link.id 
                ? 'bg-[#f0f4f9] text-[#1e293b] shadow-sm' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span className={activeId === link.id ? 'text-blue-600' : ''}>{link.icon}</span>
            {link.label}
            {activeId === link.id && (
              <motion.div layoutId="active" className="ml-auto w-1 h-5 bg-blue-600 rounded-full" />
            )}
          </motion.button>
        ))}
      </nav>

      <div className="p-6">
        <div className="bg-[#1e293b] rounded-3xl p-5 text-white shadow-xl shadow-blue-900/10">
          <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest mb-1">System Health</p>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xl font-bold">Optimal</span>
            <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-lg">98%</span>
          </div>
          <button className="w-full bg-white/10 hover:bg-white/20 text-white rounded-xl py-2 text-xs font-bold transition-all border border-white/10">
            View Analytics
          </button>
        </div>
      </div>
    </aside>
  );
};
