import React, { useState } from 'react';
import { Menu, X, LayoutDashboard, ReceiptText, Settings, User } from 'lucide-react';

const Layout = ({ children, role, setRole }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, active: true },
    { name: 'Transactions', icon: ReceiptText, active: false },
    { name: 'Settings', icon: Settings, active: false },
  ];

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      
      {/* --- SIDEBAR --- */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0
      `}>
        <div className="p-6 text-2xl font-black border-b border-slate-800 flex justify-between items-center">
          <span>Finance<span className="text-blue-500">Pro</span></span>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden">
            <X size={24} />
          </button>
        </div>
        
        <nav className="mt-6 px-4 space-y-2">
          {navItems.map((item) => (
            <a 
              key={item.name}
              href="#" 
              className={`flex items-center gap-3 py-3 px-4 rounded-xl transition-all ${item.active ? 'bg-blue-600 shadow-lg shadow-blue-900/50' : 'hover:bg-slate-800 text-slate-400 hover:text-white'}`}
            >
              <item.icon size={20} />
              <span className="font-bold text-sm">{item.name}</span>
            </a>
          ))}
        </nav>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* --- NAVBAR --- */}
        <header className="h-20 bg-blue-600 shadow-xl flex items-center justify-between px-4 md:px-8 m-2 md:m-4 rounded-2xl md:rounded-3xl text-white flex-shrink-0">
          
          <div className="flex items-center gap-4">
            {/* Hamburger Button for Mobile */}
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 bg-blue-700 rounded-lg md:hidden"
            >
              <Menu size={24} />
            </button>
            
            <div className="hidden sm:block">
              <h1 className="text-lg md:text-xl font-black uppercase italic leading-none">Overview</h1>
              <p className="text-[10px] text-blue-100 tracking-widest mt-1">LIVE ANALYTICS</p>
            </div>
          </div>
          
          {/* Role Switcher */}
          <div className="flex items-center gap-2 md:gap-4 bg-red-600 px-3 md:px-6 py-2 md:py-3 rounded-xl md:rounded-2xl shadow-lg border border-red-400">
            <User size={16} className="hidden xs:block" />
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className="bg-transparent text-white font-black cursor-pointer outline-none text-xs md:text-sm uppercase tracking-tighter"
            >
              <option value="Viewer" className="text-black">Viewer</option>
              <option value="Admin" className="text-black">Admin</option>
            </select>
          </div>
        </header>

        {/* --- DASHBOARD SCROLL AREA --- */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-8 pt-2">
          {children}
        </main>
      </div>

      {/* Overlay for mobile when sidebar is open */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default Layout;