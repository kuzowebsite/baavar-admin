import React, { useState } from 'react';
import { 
  LayoutDashboard, Ticket, Trophy, Users, LogOut, X, Radio, 
  Settings, ShieldCheck, ChevronRight, AlertTriangle 
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, closeMobileMenu, onLogout }) => {
  // Гарах үед анхааруулга харуулах State
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  return (
    <>
      <aside className="w-full h-full bg-white flex flex-col border-r border-[#D4AF37]/30 shadow-[10px_0_30px_rgba(0,0,0,0.02)] relative z-20">
        
        {/* --- LOGO HEADER --- */}
        <div className="h-24 flex items-center justify-between px-6 border-b border-gray-50 relative shrink-0 bg-white">
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-2xl"></div>
          
          <div className="relative z-10 flex items-center justify-center w-full md:justify-start">
            <img 
              src="/Baavar_logo.png" 
              alt="Baavar Logo" 
              className="h-14 w-auto object-contain transition-transform duration-500 hover:scale-105" 
              onError={(e) => {
                e.target.onerror = null; 
                e.target.parentElement.innerHTML = '<h1 className="text-xl font-black text-gray-800 tracking-tighter uppercase">БААВАР</h1>';
              }} 
            />
          </div>

          <button 
            onClick={closeMobileMenu} 
            className="md:hidden absolute right-4 p-2 text-gray-400 hover:text-red-600 transition-colors rounded-xl"
          >
            <X size={24} />
          </button>
        </div>

        {/* --- NAVIGATION MENU --- */}
        <nav className="flex-1 px-4 py-6 space-y-7 overflow-y-auto custom-scrollbar">
          
          {/* Main Section */}
          <div className="space-y-1">
            <p className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Үндсэн</p>
            <SidebarItem 
              icon={<LayoutDashboard size={20} />} 
              text="Хяналтын самбар" 
              active={activeTab === 'dashboard'} 
              onClick={() => { setActiveTab('dashboard'); closeMobileMenu(); }}
            />
            <SidebarItem 
              icon={<Radio size={20} className={activeTab === 'live' ? 'animate-pulse' : ''} />} 
              text="Live Тохирол" 
              active={activeTab === 'live'} 
              isLive={true}
              onClick={() => { setActiveTab('live'); closeMobileMenu(); }}
            />
            <SidebarItem 
              icon={<Ticket size={20} />} 
              text="Сугалааны сан" 
              active={activeTab === 'lottos'} 
              onClick={() => { setActiveTab('lottos'); closeMobileMenu(); }}
            />
          </div>

          {/* Management Section */}
          <div className="space-y-1">
            <p className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Удирдлага</p>
            <SidebarItem 
              icon={<Trophy size={20} />} 
              text="Ялагчид" 
              active={activeTab === 'winners'} 
              onClick={() => { setActiveTab('winners'); closeMobileMenu(); }}
            />
            <SidebarItem 
              icon={<Users size={20} />} 
              text="Хэрэглэгчид" 
              active={activeTab === 'users'} 
              onClick={() => { setActiveTab('users'); closeMobileMenu(); }}
            />
          </div>

          {/* System Section */}
          <div className="space-y-1">
            <p className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Систем</p>
            <SidebarItem 
              icon={<Settings size={20} />} 
              text="Ерөнхий тохиргоо" 
              active={activeTab === 'settings'} 
              onClick={() => { setActiveTab('settings'); closeMobileMenu(); }}
            />
            <SidebarItem 
              icon={<ShieldCheck size={20} />} 
              text="Админ эрхүүд" 
              active={activeTab === 'admin-settings'} 
              onClick={() => { setActiveTab('admin-settings'); closeMobileMenu(); }}
            />
          </div>

        </nav>

        {/* --- FOOTER / LOGOUT BUTTON --- */}
        <div className="p-4 border-t border-gray-100 bg-gray-50/30">
          <button 
            onClick={() => setShowLogoutConfirm(true)}
            className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-gray-100 shadow-sm w-full group cursor-pointer hover:border-red-200 hover:bg-red-50 transition-all text-left"
          >
            {/* AD-ийн оронд LogOut Icon */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gray-50 to-gray-200 flex items-center justify-center border border-gray-200 group-hover:from-red-100 group-hover:to-red-200 group-hover:border-red-200 transition-all">
              <LogOut size={20} className="text-gray-400 group-hover:text-red-500" />
            </div>
            
            {/* Текстийг өөрчлөв */}
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-black text-gray-600 group-hover:text-red-600 truncate uppercase tracking-wide transition-colors">
                Системээс гарах
              </p>
            </div>
          </button>
        </div>
      </aside>

      {/* --- LOGOUT CONFIRMATION MODAL --- */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity"
            onClick={() => setShowLogoutConfirm(false)}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-white rounded-3xl shadow-2xl p-6 w-full max-w-sm border border-[#D4AF37]/20 animate-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-4 text-red-500">
                <AlertTriangle size={28} />
              </div>
              
              <h3 className="text-lg font-black text-gray-800 mb-2">
                Системээс гарах уу?
              </h3>
              <p className="text-xs font-medium text-gray-500 mb-6 px-4">
                Та системээс гарахдаа итгэлтэй байна уу? Дахин нэвтрэхийн тулд нууц үгээ оруулна.
              </p>

              <div className="flex gap-3 w-full">
                <button 
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl font-bold text-xs uppercase tracking-wide transition-colors"
                >
                  Үгүй, буцах
                </button>
                <button 
                  onClick={() => {
                    setShowLogoutConfirm(false);
                    if (onLogout) onLogout(); 
                  }}
                  className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-xs uppercase tracking-wide shadow-lg shadow-red-200 transition-all transform active:scale-95"
                >
                  Тийм, гарах
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const SidebarItem = ({ icon, text, active, onClick, isLive }) => (
  <button 
    onClick={onClick}
    className={`group relative flex items-center justify-between w-full p-3.5 rounded-2xl transition-all duration-300 ${
      active 
        ? 'bg-gradient-to-r from-[#FFF9E6] to-white text-[#8B6508] shadow-[0_4px_15px_rgba(212,175,55,0.1)] border border-[#D4AF37]/30' 
        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    {active && (
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-7 bg-[#D4AF37] rounded-r-full shadow-[2px_0_8px_rgba(212,175,55,0.5)]"></div>
    )}

    <div className="flex items-center gap-3.5">
      <div className={`transition-all duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
        {React.cloneElement(icon, { 
          className: active ? 'text-[#D4AF37]' : 'text-gray-400 group-hover:text-[#D4AF37] transition-colors',
          size: 18
        })}
      </div>
      <span className={`text-[13px] tracking-tight transition-all ${active ? 'font-black' : 'font-bold'}`}>
        {text}
      </span>
    </div>

    {isLive && !active && (
      <span className="flex h-2 w-2 relative">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
      </span>
    )}
    
    {active && <ChevronRight size={14} className="text-[#D4AF37]/50" />}
  </button>
);

export default Sidebar;