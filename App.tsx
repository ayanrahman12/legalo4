
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SystemRole, User } from './types';
import Login from './pages/Login';
import DashboardHome from './pages/DashboardHome';
import { Sidebar } from './components/Sidebar';
import { DashboardHeader } from './components/DashboardHeader';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    // Check local storage for persistent session
    const saved = localStorage.getItem('legalo_user');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem('legalo_user');
      }
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (role: SystemRole) => {
    const newUser: User = {
      id: '1',
      email: 'admin@legaloai.com',
      role,
      name: 'Super Admin',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&q=80'
    };
    setUser(newUser);
    localStorage.setItem('legalo_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('legalo_user');
  };

  if (isLoading) return (
    <div className="h-screen w-full flex items-center justify-center bg-slate-50">
       <motion.div 
         animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
         transition={{ duration: 1.5, repeat: Infinity }}
         className="flex flex-col items-center gap-6"
       >
         <div className="w-16 h-16 bg-[#1e293b] rounded-[24px] flex items-center justify-center shadow-2xl">
           <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
         </div>
         <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Initializing Core</span>
       </motion.div>
    </div>
  );

  return (
    <Router>
      <div className="min-h-screen bg-[#f8fafc] selection:bg-blue-100 selection:text-blue-900">
        <AnimatePresence mode="wait">
          {!user ? (
            <motion.div 
              key="login" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="w-full h-full"
            >
              <Login onLogin={handleLogin} />
            </motion.div>
          ) : (
            <motion.div 
              key="app" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="flex h-screen overflow-hidden"
            >
               <Sidebar activeId={activeNav} onNavigate={setActiveNav} />
               <main className="flex-1 overflow-y-auto pl-72">
                  <DashboardHeader user={user} onLogout={handleLogout} />
                  <div className="p-16 max-w-[1600px] mx-auto">
                    <Routes>
                      {/* Robust matching for root and dashboard path */}
                      <Route index element={<DashboardHome />} />
                      <Route path="/dashboard" element={<DashboardHome />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </div>
               </main>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
};

export default App;
