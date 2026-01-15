import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, Bell, Search, User, LogOut, Settings as SettingsIcon, 
  ShieldCheck, X, Camera, Save, Lock, Eye, EyeOff, CheckCircle, AlertTriangle 
} from 'lucide-react';

import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import LottoManager from './pages/LottoManager';
import WinnerManager from './pages/WinnerManager';
import UserManager from './pages/UserManager';
import LivePage from './pages/LivePage';
import Settings from './pages/Settings';
import AdminSettings from './pages/AdminSettings';
import LoginPage from './pages/LoginPage';

function App() {
  // --- AUTH & LOAD STATE ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // --- NAVIGATION STATE ---
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // --- ADMIN DATA STATE ---
  const [adminProfile, setAdminProfile] = useState({
    name: 'Baavar Admin',
    role: 'Super Admin',
    image: null // '/path/to/image.jpg' or null
  });

  // --- DROPDOWN & MODAL STATES ---
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);
  
  // ШИНЭ: Гарах үйлдэл баталгаажуулах State
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Click outside handler refs
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // --- MOCK NOTIFICATIONS ---
  const notifications = [
    { id: 1, text: "Шинэ хэрэглэгч бүртгүүллээ: 9911****", time: "2 мин өмнө", read: false },
    { id: 2, text: "Lexus RX 450h сугалаа дуусахад 100 билет үлдлээ.", time: "1 цагийн өмнө", read: false },
    { id: 3, text: "Системийн шинэчлэл амжилттай хийгдлээ.", time: "5 цагийн өмнө", read: true },
  ];

  // --- EFFECT: Check Login & Click Outside ---
  useEffect(() => {
    const loggedIn = localStorage.getItem('isBaavarAdminLoggedIn');
    if (loggedIn === 'true') {
      setIsAuthenticated(true);
    }
    setIsLoading(false);

    // Click outside listener
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- HANDLERS ---
  const handleLogin = () => {
    localStorage.setItem('isBaavarAdminLoggedIn', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isBaavarAdminLoggedIn');
    setIsAuthenticated(false);
    setActiveTab('dashboard');
    setShowProfileMenu(false);
    setShowLogoutConfirm(false); // Modal хаах
  };

  // Профайл шинэчлэх
  const handleUpdateProfile = (newName, newImage) => {
    setAdminProfile(prev => ({
      ...prev,
      name: newName,
      image: newImage
    }));
    setIsProfileModalOpen(false);
  };

  // Хуудасны гарчиг
  const getPageTitle = (tab) => {
    switch (tab) {
      case 'dashboard': return 'Хяналтын самбар';
      case 'live': return 'Live Тохирол';
      case 'lottos': return 'Сугалаа удирдах';
      case 'winners': return 'Ялагчид';
      case 'users': return 'Хэрэглэгчид';
      case 'settings': return 'Ерөнхий тохиргоо';
      case 'admin-settings': return 'Админ тохиргоо';
      default: return 'Удирдлагын хэсэг';
    }
  };

  if (isLoading) return null;

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-[#F8F9FA] font-sans overflow-hidden text-gray-900">
      
      {/* 1. MOBILE SIDEBAR OVERLAY */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-[280px] bg-white transform transition-transform duration-300 ease-in-out shadow-2xl
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:hidden
      `}>
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setIsMobileMenuOpen(false);
          }} 
          closeMobileMenu={() => setIsMobileMenuOpen(false)}
          onLogout={handleLogout}
        />
      </div>

      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* 2. DESKTOP SIDEBAR */}
      <div className="hidden lg:block w-[280px] shrink-0 h-full relative z-20">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onLogout={handleLogout}
        />
      </div>

      {/* 3. MAIN CONTENT */}
      <div className="flex-1 flex flex-col h-full relative overflow-hidden bg-[#F8F9FA]">
        
        {/* HEADER */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-[#D4AF37]/10 flex items-center justify-between px-6 sm:px-10 sticky top-0 z-30">
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-gray-500 hover:bg-gray-100 rounded-lg transition"
            >
              <Menu size={24} />
            </button>
            
            <h1 className="text-xl sm:text-2xl font-black text-gray-800 tracking-tight">
              {getPageTitle(activeTab)}
            </h1>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* NOTIFICATIONS */}
            <div className="relative" ref={notifRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-400 hover:text-[#D4AF37] hover:bg-[#FFF9E6] rounded-xl transition-all"
              >
                <Bell size={22} />
                <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 animate-in fade-in zoom-in-95 duration-200">
                  <div className="p-4 border-b border-gray-50 flex justify-between items-center">
                    <h3 className="font-bold text-gray-800 text-sm">Мэдэгдэл</h3>
                    <span className="text-[10px] bg-[#FFF9E6] text-[#B4941F] px-2 py-0.5 rounded-full font-bold">3 шинэ</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.map((note) => (
                      <div key={note.id} className="p-4 border-b border-gray-50 hover:bg-gray-50 transition cursor-pointer">
                          <p className="text-xs text-gray-700 font-medium mb-1">{note.text}</p>
                          <p className="text-[10px] text-gray-400">{note.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-2 text-center">
                    <button className="text-xs font-bold text-[#D4AF37] hover:underline">Бүгдийг унших</button>
                  </div>
                </div>
              )}
            </div>
            
            <div className="h-8 w-[1px] bg-gray-200 mx-1"></div>

            {/* USER PROFILE DROPDOWN */}
            <div className="relative" ref={profileRef}>
              <div 
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-gray-800 leading-none">{adminProfile.name}</p>
                  <p className="text-[10px] font-bold text-[#D4AF37] mt-1">{adminProfile.role}</p>
                </div>
                
                {/* Profile Picture or Icon */}
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B6508] p-[2px] shadow-lg shadow-[#D4AF37]/20 transition-transform hover:scale-105">
                    <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center overflow-hidden">
                      {adminProfile.image ? (
                        <img src={adminProfile.image} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <User size={20} className="text-[#8B6508]" />
                      )}
                    </div>
                </div>
              </div>

              {/* Profile Menu Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 top-14 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-200">
                    <div className="px-4 py-3 border-b border-gray-50 mb-1 sm:hidden">
                        <p className="text-sm font-bold text-gray-800">{adminProfile.name}</p>
                    </div>
                    
                    <button 
                      onClick={() => { setIsProfileModalOpen(true); setShowProfileMenu(false); }}
                      className="w-full px-4 py-2.5 text-left text-xs font-bold text-gray-600 hover:bg-gray-50 hover:text-[#D4AF37] flex items-center gap-2 transition"
                    >
                      <SettingsIcon size={14} />
                      Мэдээлэл
                    </button>
                    
                    <button 
                      onClick={() => { setIsSecurityModalOpen(true); setShowProfileMenu(false); }}
                      className="w-full px-4 py-2.5 text-left text-xs font-bold text-gray-600 hover:bg-gray-50 hover:text-[#D4AF37] flex items-center gap-2 transition"
                    >
                      <ShieldCheck size={14} />
                      Аюулгүй эрх
                    </button>
                    
                    <div className="h-[1px] bg-gray-100 my-1"></div>
                    
                    <button 
                      onClick={() => {
                        setShowProfileMenu(false); // Dropdown хаана
                        setShowLogoutConfirm(true); // Анхааруулга нээнэ
                      }}
                      className="w-full px-4 py-2.5 text-left text-xs font-bold text-red-500 hover:bg-red-50 flex items-center gap-2 transition"
                    >
                      <LogOut size={14} />
                      Гарах
                    </button>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* --- PAGE CONTENT AREA --- */}
        <div className="flex-1 overflow-y-auto bg-[#F8F9FA] custom-scrollbar">
          <div className="p-6 sm:p-10 max-w-[1600px] mx-auto">
             <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {activeTab === 'dashboard' && <Dashboard onNavigate={setActiveTab} />}
                {activeTab === 'live' && <LivePage />}
                {activeTab === 'lottos' && <LottoManager />}
                {activeTab === 'winners' && <WinnerManager />}
                {activeTab === 'users' && <UserManager />}
                {activeTab === 'settings' && <Settings />}
                {activeTab === 'admin-settings' && <AdminSettings />}
             </div>
          </div>
        </div>

        {/* Background Decorative Gradient */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none"></div>
      </div>

      {/* --- MODALS --- */}
      {isProfileModalOpen && (
        <ProfileEditModal 
          currentName={adminProfile.name}
          currentImage={adminProfile.image}
          onClose={() => setIsProfileModalOpen(false)}
          onSave={handleUpdateProfile}
        />
      )}

      {isSecurityModalOpen && (
        <SecurityModal 
          onClose={() => setIsSecurityModalOpen(false)}
        />
      )}

      {/* --- LOGOUT CONFIRMATION MODAL (Header хэсгийн) --- */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity"
            onClick={() => setShowLogoutConfirm(false)}
          ></div>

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
                  onClick={handleLogout}
                  className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-xs uppercase tracking-wide shadow-lg shadow-red-200 transition-all transform active:scale-95"
                >
                  Тийм, гарах
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// --- SUB-COMPONENT: Profile Edit Modal ---
const ProfileEditModal = ({ currentName, currentImage, onClose, onSave }) => {
  const [name, setName] = useState(currentName);
  const [preview, setPreview] = useState(currentImage);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-sm border border-[#D4AF37]/20 animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-black text-gray-800">Профайл мэдээлэл</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition"><X size={20} className="text-gray-400"/></button>
        </div>

        <div className="flex flex-col items-center gap-4 mb-6">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full border-2 border-[#D4AF37] p-1 shadow-lg">
              <div className="w-full h-full rounded-full bg-gray-100 overflow-hidden flex items-center justify-center">
                {preview ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <User size={40} className="text-gray-400" />
                )}
              </div>
            </div>
            <label className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md border border-gray-100 cursor-pointer hover:bg-gray-50 transition">
              <Camera size={16} className="text-[#D4AF37]" />
              <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            </label>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 mb-1 block">Нэвтрэх нэр</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:outline-none font-bold text-sm text-gray-800"
            />
          </div>
          
          <button 
            onClick={() => onSave(name, preview)}
            className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#B4941F] text-white rounded-xl font-bold text-sm uppercase tracking-wide shadow-lg shadow-[#D4AF37]/30 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            <Save size={16} />
            Хадгалах
          </button>
        </div>
      </div>
    </div>
  );
};

// --- SUB-COMPONENT: Security Modal ---
const SecurityModal = ({ onClose }) => {
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [showPass, setShowPass] = useState({ current: false, new: false, confirm: false });
  const [success, setSuccess] = useState(false);

  const handleSave = () => {
    if (passwords.new !== passwords.confirm) {
      alert("Шинэ нууц үг таарахгүй байна!");
      return;
    }
    // Simulate API call
    setTimeout(() => {
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 1500);
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-sm border border-[#D4AF37]/20 animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-black text-gray-800">Аюулгүй байдал</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition"><X size={20} className="text-gray-400"/></button>
        </div>

        {success ? (
          <div className="py-10 flex flex-col items-center text-center animate-in fade-in zoom-in">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4 text-green-500">
              <CheckCircle size={32} />
            </div>
            <h4 className="font-bold text-gray-800">Амжилттай!</h4>
            <p className="text-xs text-gray-500">Нууц үг шинэчлэгдлээ.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1">
               <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Хуучин нууц үг</label>
               <div className="relative">
                 <input 
                   type={showPass.current ? "text" : "password"}
                   value={passwords.current}
                   onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                   className="w-full p-3 pr-10 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:outline-none font-medium text-sm"
                 />
                 <button onClick={() => setShowPass({...showPass, current: !showPass.current})} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                   {showPass.current ? <EyeOff size={16} /> : <Eye size={16} />}
                 </button>
               </div>
            </div>

            <div className="space-y-1">
               <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Шинэ нууц үг</label>
               <div className="relative">
                 <input 
                   type={showPass.new ? "text" : "password"}
                   value={passwords.new}
                   onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                   className="w-full p-3 pr-10 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:outline-none font-medium text-sm"
                 />
                 <button onClick={() => setShowPass({...showPass, new: !showPass.new})} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                   {showPass.new ? <EyeOff size={16} /> : <Eye size={16} />}
                 </button>
               </div>
            </div>

            <div className="space-y-1">
               <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Дахин оруулах</label>
               <div className="relative">
                 <input 
                   type={showPass.confirm ? "text" : "password"}
                   value={passwords.confirm}
                   onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                   className="w-full p-3 pr-10 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:outline-none font-medium text-sm"
                 />
                 <button onClick={() => setShowPass({...showPass, confirm: !showPass.confirm})} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                   {showPass.confirm ? <EyeOff size={16} /> : <Eye size={16} />}
                 </button>
               </div>
            </div>
            
            <button 
              onClick={handleSave}
              className="w-full mt-2 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B4941F] text-white rounded-xl font-bold text-sm uppercase tracking-wide shadow-lg shadow-[#D4AF37]/30 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <Lock size={16} />
              Солих
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;