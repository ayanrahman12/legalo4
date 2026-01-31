
import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, Scale, Shield, Network, ShieldCheck, ArrowLeftRight,
  Landmark, User, Boxes, FileSearch, HelpCircle, CheckCircle2,
  ShieldAlert, ClipboardList, Link as LinkIcon, BrainCircuit,
  History, Hammer, FileBarChart, PieChart, AlertTriangle, LayoutGrid,
  Zap, TrendingUp, Activity, Search
} from 'lucide-react';
import { PremiumCard } from '../components/PremiumCard';
import { MAIN_MODULES, MOCK_NOTIFICATIONS } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { name: 'Jan', value: 40 },
  { name: 'Feb', value: 48 },
  { name: 'Mar', value: 45 },
  { name: 'Apr', value: 55 },
  { name: 'May', value: 50 },
  { name: 'Jun', value: 65 },
  { name: 'Jul', value: 78 },
];

const DashboardHome: React.FC = () => {
  return (
    <div className="space-y-16 pb-32">
      {/* 1. ENTERPRISE COMMAND CENTER - Hero Section */}
      <section className="relative overflow-hidden bg-[#0a0f18] rounded-[64px] p-16 min-h-[520px] flex flex-col justify-center text-white border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.3)]">
        <motion.div 
          animate={{ opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#3b82f61a,transparent_70%)]"
        />

        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
          <div className="max-w-2xl space-y-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 px-5 py-2.5 bg-blue-600/10 border border-blue-500/20 rounded-2xl w-fit backdrop-blur-md"
            >
              <Zap size={16} className="text-blue-400 fill-blue-400" />
              <span className="text-[11px] font-black tracking-[0.2em] uppercase text-blue-300">Intelligence Hub v2.0</span>
            </motion.div>
            
            <h1 className="text-8xl font-black tracking-tighter leading-[0.85] text-white">
              Enterprise<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">Command Center</span>
            </h1>
            
            <p className="text-slate-400 text-xl max-w-xl font-medium leading-relaxed">
              Centralized intelligence for DPDP Act compliance. Access all 13+ operational modules, monitor global obligations, and leverage AI-driven audits.
            </p>

            <div className="relative max-w-md group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search intelligence modules..." 
                className="w-full bg-white/5 border border-white/10 rounded-3xl py-5 pl-16 pr-6 text-sm font-bold focus:ring-2 focus:ring-blue-500/30 outline-none transition-all placeholder:text-slate-600"
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 px-3 py-1 bg-white/10 rounded-lg text-[10px] font-black text-slate-500 border border-white/5">
                ⌘ K
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 w-full lg:w-[480px]">
             {[
               { label: 'Compliance Index', value: '78%', sub: '+4.2%', icon: <TrendingUp size={24} className="text-blue-400" /> },
               { label: 'Total Sections', value: '44', sub: 'Active', icon: <FileText size={24} className="text-slate-400" /> },
               { label: 'Registered Orgs', value: '1', sub: 'Verified', icon: <Landmark size={24} className="text-purple-400" /> },
               { label: 'Active Tasks', value: '142', sub: 'In Progress', icon: <LinkIcon size={24} className="text-rose-400" /> },
             ].map((stat, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 0.4 + i * 0.1 }}
                 className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-8 hover:bg-white/10 transition-all group"
               >
                 <div className="flex items-center justify-between mb-6">
                   <div className="bg-white/10 p-4 rounded-2xl group-hover:rotate-12 transition-transform">
                      {stat.icon}
                   </div>
                   <span className="text-[10px] font-black text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">{stat.sub}</span>
                 </div>
                 <div className="text-4xl font-black mb-1">{stat.value}</div>
                 <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* 2. ANALYTICS & ALERTS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
           <PremiumCard className="p-12 h-full rounded-[48px] overflow-hidden">
             <div className="flex items-center justify-between mb-12">
               <div>
                  <h3 className="text-3xl font-black text-[#1e293b] tracking-tighter uppercase">Compliance Trajectory</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Global Health Index Analytics</p>
               </div>
               <div className="flex gap-2">
                 <button className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20">Live</button>
                 <button className="px-6 py-2.5 rounded-xl bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest border border-slate-100">History</button>
               </div>
             </div>
             
             <div className="h-[340px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={chartData}>
                   <defs>
                     <linearGradient id="colorTrajectory" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                       <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
                   <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} dy={15} />
                   <YAxis hide />
                   <Tooltip />
                   <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={6} fillOpacity={1} fill="url(#colorTrajectory)" />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
           </PremiumCard>
        </div>

        <div className="lg:col-span-4">
           <section className="bg-[#0a0f18] rounded-[48px] p-10 h-full text-white border border-white/5 relative overflow-hidden">
             <div className="flex items-center justify-between mb-10">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-blue-600/20 flex items-center justify-center border border-blue-500/30">
                     <Zap size={18} className="text-blue-400" />
                  </div>
                  <h3 className="text-xl font-black tracking-tight uppercase">Real-Time<br/><span className="text-blue-400">Alert Intelligence</span></h3>
               </div>
             </div>

             <div className="space-y-6">
               {MOCK_NOTIFICATIONS.map((notif, idx) => (
                 <motion.div 
                   key={notif.id}
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: idx * 0.1 }}
                   className="group cursor-pointer"
                 >
                    <div className="flex items-start justify-between mb-2">
                       <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{notif.title}</span>
                       <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{notif.timestamp}</span>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:bg-white/10 transition-colors">
                       <p className="text-xs font-bold text-slate-400">{notif.description}</p>
                    </div>
                 </motion.div>
               ))}
             </div>

             <button className="w-full mt-10 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                Full System Log
             </button>
           </section>
        </div>
      </div>

      {/* 3. MODULES GRID */}
      <div className="space-y-24">
        {MAIN_MODULES.map((module, mIndex) => (
          <motion.div 
            key={module.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: mIndex * 0.15, duration: 0.8 }}
            className="space-y-14"
          >
            <div className="flex items-center justify-between group">
              <div className="flex items-center gap-6">
                <div className="w-2 h-14 bg-blue-600 rounded-full shadow-lg shadow-blue-500/20" />
                <h2 className="text-5xl font-black text-[#1e293b] tracking-tighter uppercase">
                  {module.title}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {module.sections.map((section, sIndex) => (
                <PremiumCard 
                  key={section.id} 
                  delay={(mIndex * 0.1) + (sIndex * 0.08)}
                  className="group relative h-[420px] bg-white border-none rounded-[72px]"
                >
                   <div className="flex flex-col items-center justify-center w-full h-full">
                     <div className="w-32 h-32 bg-[#f8f9fc] rounded-full flex items-center justify-center mb-12 group-hover:bg-blue-600 transition-all duration-700 shadow-inner border border-slate-50 relative">
                        {React.createElement(getIcon(section.icon), {
                          className: "w-12 h-12 text-slate-400 group-hover:text-white group-hover:scale-110 transition-all duration-500"
                        })}
                     </div>

                     <div className="px-10 text-center">
                       <h3 className="text-2xl font-black text-[#1e293b] tracking-tighter group-hover:text-blue-600 transition-colors leading-[1.2]">
                         {section.title}
                       </h3>
                       <motion.div 
                         initial={{ opacity: 0, scale: 0.8 }}
                         whileHover={{ scale: 1.1 }}
                         className="mt-8 flex items-center justify-center"
                       >
                          <span className="text-[10px] font-black text-blue-600/0 group-hover:text-blue-600 uppercase tracking-[0.3em] border border-blue-200/0 group-hover:border-blue-200 px-5 py-2 rounded-2xl transition-all duration-500">
                            Launch Node
                          </span>
                       </motion.div>
                     </div>
                   </div>
                </PremiumCard>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const getIcon = (name: string) => {
  const icons: Record<string, any> = {
    FileText, Scale, Shield, Network, ShieldCheck, ArrowLeftRight,
    Landmark, User, Boxes, FileSearch, HelpCircle, CheckCircle2,
    ShieldAlert, ClipboardList, LinkIcon, BrainCircuit,
    History, Hammer, FileBarChart, PieChart, AlertTriangle, LayoutGrid
  };
  return icons[name] || FileText;
};

export default DashboardHome;
