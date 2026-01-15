import React, { useState } from 'react';
import { 
  Save, Image as ImageIcon, Facebook, Instagram, Youtube, Globe, Type, 
  LayoutTemplate, ShieldCheck, Clock, AlertTriangle, Bell
} from 'lucide-react';

const Settings = () => {
  // --- TABS STATE ---
  const [activeTab, setActiveTab] = useState('web'); // 'web' or 'admin'

  // --- WEB/APP CONFIG STATE ---
  const [generalConfig, setGeneralConfig] = useState({
    logoPreview: '/Baavar_logo.png', 
    logoFile: null,                  
    facebook: 'https://fb.com/baavar',
    instagram: 'https://instagram.com/baavar',
    youtube: 'https://youtube.com/baavar',
    webTitle: 'Baavar Lotto'
  });

  const [homeConfig, setHomeConfig] = useState({
    heroTextMain: 'Цорын ганц ялагчтай',
    featureText1: 'Хонжворт сугалаа',
    featureText2: 'Албан ёсны зөвшөөрөлтэй компани'
  });

  // --- ADMIN CONFIG STATE ---
  const [adminConfig, setAdminConfig] = useState({
    adminLogoPreview: '/app_icon.png', // Default admin logo
    adminLogoFile: null,
    panelName: 'Baavar Admin',
    sessionTimeout: '30', // minutes
    maintenanceMode: false,
    emailNotifications: true
  });

  // --- HANDLERS ---
  const handleWebLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setGeneralConfig({
        ...generalConfig,
        logoPreview: URL.createObjectURL(file),
        logoFile: file
      });
    }
  };

  const handleAdminLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAdminConfig({
        ...adminConfig,
        adminLogoPreview: URL.createObjectURL(file),
        adminLogoFile: file
      });
    }
  };

  const handleSave = () => {
    // Энд API руу хадгалах логик бичигдэнэ
    alert(`${activeTab === 'web' ? 'Вэб' : 'Админ'} тохиргоо амжилттай хадгалагдлаа!`);
  };

  return (
    <div className="max-w-5xl mx-auto pb-10 p-4 space-y-6">
      
      {/* --- HEADER & TABS --- */}
      <div className="space-y-6">
        <div className="flex justify-between items-center border-b border-[#D4AF37]/30 pb-3">
          <h2 className="text-xl font-black text-[#B4941F] flex items-center gap-2 uppercase tracking-tight">
            {activeTab === 'web' ? <Globe size={24} /> : <ShieldCheck size={24} />}
            {activeTab === 'web' ? 'Вэб/Апп тохиргоо' : 'Админ систем тохиргоо'}
          </h2>
          
          <button 
            onClick={handleSave}
            className="bg-gradient-to-r from-[#D4AF37] to-[#B4941F] text-white px-5 py-2 rounded-lg font-bold hover:brightness-105 transition shadow-sm flex items-center gap-2 text-xs uppercase tracking-wider"
          >
            <Save size={16} />
            Хадгалах
          </button>
        </div>

        {/* Custom Tabs */}
        <div className="flex bg-white p-1.5 rounded-xl border border-[#D4AF37]/20 w-fit shadow-sm">
          <button 
            onClick={() => setActiveTab('web')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${
              activeTab === 'web' 
                ? 'bg-[#FFF9E6] text-[#B4941F] shadow-sm ring-1 ring-[#D4AF37]/30' 
                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
            }`}
          >
            <LayoutTemplate size={16} />
            Вэб сайт / Апп
          </button>
          <button 
            onClick={() => setActiveTab('admin')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${
              activeTab === 'admin' 
                ? 'bg-[#FFF9E6] text-[#B4941F] shadow-sm ring-1 ring-[#D4AF37]/30' 
                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
            }`}
          >
            <ShieldCheck size={16} />
            Админ Панель
          </button>
        </div>
      </div>

      {/* ================================================= */}
      {/* 1. WEB / APP SETTINGS CONTENT */}
      {/* ================================================= */}
      {activeTab === 'web' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
          
          {/* General Config */}
          <div className="bg-white p-6 rounded-2xl shadow-[0_2px_15px_rgba(0,0,0,0.03)] border border-[#D4AF37]/20 space-y-5 h-fit">
            <h3 className="text-sm font-bold text-gray-800 border-b border-gray-50 pb-2 uppercase tracking-wide">
                Ерөнхий мэдээлэл
            </h3>
            
            <div className="space-y-3">
              <label className="text-[10px] font-black text-[#B4941F] uppercase tracking-widest">Үндсэн Лого</label>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#FFF9E6]/40 border border-[#D4AF37]/10 border-dashed">
                <div className="h-16 w-16 flex-shrink-0 bg-white rounded-xl border border-gray-100 p-2 flex items-center justify-center shadow-sm">
                   {generalConfig.logoPreview ? (
                     <img src={generalConfig.logoPreview} alt="Logo" className="h-full w-full object-contain" />
                   ) : (
                     <ImageIcon size={24} className="text-[#D4AF37]/40" />
                   )}
                </div>
                <div>
                  <label className="cursor-pointer bg-white border border-[#D4AF37] text-[#B4941F] px-4 py-1.5 rounded-lg font-bold text-[11px] hover:bg-[#D4AF37] hover:text-white transition-all inline-block mb-1">
                    Зураг солих
                    <input type="file" accept="image/*" className="hidden" onChange={handleWebLogoChange} />
                  </label>
                  <p className="text-[9px] text-gray-400">PNG, JPG өргөтгөлтэй, 500kb-аас бага</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-[#B4941F] uppercase tracking-widest">Сошиал сувгууд</label>
              <div className="space-y-3">
                  {[
                    { icon: <Facebook size={16} />, color: 'text-blue-600', val: generalConfig.facebook, key: 'facebook', label: 'Facebook Link' },
                    { icon: <Instagram size={16} />, color: 'text-pink-600', val: generalConfig.instagram, key: 'instagram', label: 'Instagram Link' },
                    { icon: <Youtube size={16} />, color: 'text-red-600', val: generalConfig.youtube, key: 'youtube', label: 'Youtube Link' }
                  ].map((social, idx) => (
                    <div key={idx} className="relative group">
                      <div className={`absolute left-3 top-1/2 -translate-y-1/2 ${social.color} opacity-70 group-focus-within:opacity-100`}>
                        {social.icon}
                      </div>
                      <input 
                        value={social.val}
                        placeholder={social.label}
                        onChange={(e) => setGeneralConfig({...generalConfig, [social.key]: e.target.value})}
                        className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-[#D4AF37]/50 focus:outline-none transition-all text-xs font-medium text-gray-600"
                      />
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Homepage Content */}
          <div className="bg-white p-6 rounded-2xl shadow-[0_2px_15px_rgba(0,0,0,0.03)] border border-[#D4AF37]/20 space-y-5 h-fit">
            <h3 className="text-sm font-bold text-gray-800 border-b border-gray-50 pb-2 uppercase tracking-wide">
                Нүүр хуудасны текст
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                 <label className="text-[10px] font-black text-[#B4941F] uppercase tracking-widest flex items-center gap-1">
                   <Type size={12} /> Үндсэн гарчиг (Hero)
                 </label>
                 <textarea 
                   rows={2}
                   value={homeConfig.heroTextMain}
                   onChange={(e) => setHomeConfig({...homeConfig, heroTextMain: e.target.value})}
                   className="w-full p-3 bg-white border border-[#D4AF37]/30 rounded-xl focus:border-[#D4AF37] focus:outline-none font-bold text-gray-800 text-sm shadow-sm resize-none"
                 />
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Дэд тайлбар 1', val: homeConfig.featureText1, key: 'featureText1' },
                  { label: 'Дэд тайлбар 2', val: homeConfig.featureText2, key: 'featureText2' }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.label}</label>
                     <input 
                       value={item.val}
                       onChange={(e) => setHomeConfig({...homeConfig, [item.key]: e.target.value})}
                       className="w-full p-2.5 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-[#D4AF37]/40 focus:outline-none text-xs font-bold text-gray-600 transition-all"
                     />
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-[#FFF9E6] p-4 rounded-xl border border-[#D4AF37]/10 flex gap-3 items-start">
                <div className="p-1 bg-[#D4AF37]/20 rounded-full text-[#B4941F] mt-0.5">
                   <Globe size={14} />
                </div>
                <p className="text-[10px] font-medium text-[#B4941F]/80 leading-relaxed">
                  Энд оруулсан өөрчлөлтүүд нь хэрэглэгчийн вебсайт болон гар утасны аппликейшн дээр шууд харагдах болно.
                </p>
            </div>
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* 2. ADMIN SETTINGS CONTENT (NEW) */}
      {/* ================================================= */}
      {activeTab === 'admin' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
          
          {/* Admin Appearance */}
          <div className="bg-white p-6 rounded-2xl shadow-[0_2px_15px_rgba(0,0,0,0.03)] border border-[#D4AF37]/20 space-y-6 h-fit">
             <h3 className="text-sm font-bold text-gray-800 border-b border-gray-50 pb-2 uppercase tracking-wide">
                Админ харагдац
            </h3>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-[#B4941F] uppercase tracking-widest">Админ Лого</label>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100 border-dashed">
                <div className="h-14 w-14 flex-shrink-0 bg-white rounded-lg border border-gray-200 p-2 flex items-center justify-center shadow-sm">
                   <img src={adminConfig.adminLogoPreview} alt="Admin Logo" className="h-full w-full object-contain" />
                </div>
                <div>
                  <label className="cursor-pointer text-gray-700 bg-white border border-gray-300 px-3 py-1.5 rounded-lg font-bold text-[11px] hover:bg-gray-100 transition-all inline-block mb-1">
                    Лого солих
                    <input type="file" accept="image/*" className="hidden" onChange={handleAdminLogoChange} />
                  </label>
                  <p className="text-[9px] text-gray-400">Sidebar болон Login хуудсан дээр харагдана</p>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
               <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Системийн нэр (Title)</label>
               <input 
                 value={adminConfig.panelName}
                 onChange={(e) => setAdminConfig({...adminConfig, panelName: e.target.value})}
                 className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-[#D4AF37]/40 focus:outline-none text-xs font-bold text-gray-700 transition-all"
               />
            </div>
          </div>

          {/* Admin Security & System */}
          <div className="bg-white p-6 rounded-2xl shadow-[0_2px_15px_rgba(0,0,0,0.03)] border border-[#D4AF37]/20 space-y-6 h-fit">
            <h3 className="text-sm font-bold text-gray-800 border-b border-gray-50 pb-2 uppercase tracking-wide">
                Систем & Аюулгүй байдал
            </h3>

            {/* Session Timeout */}
            <div className="space-y-2">
               <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1">
                 <Clock size={12} /> Auto Logout (Идэвхгүй үед)
               </label>
               <select 
                 value={adminConfig.sessionTimeout}
                 onChange={(e) => setAdminConfig({...adminConfig, sessionTimeout: e.target.value})}
                 className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none text-xs font-bold text-gray-700 appearance-none cursor-pointer"
               >
                 <option value="15">15 минут</option>
                 <option value="30">30 минут</option>
                 <option value="60">1 цаг</option>
                 <option value="240">4 цаг</option>
               </select>
            </div>

            {/* Toggles */}
            <div className="space-y-4 pt-2">
               {/* Maintenance Mode */}
               <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100">
                  <div className="flex items-center gap-3">
                     <div className="p-2 bg-white rounded-lg text-red-500 shadow-sm">
                        <AlertTriangle size={18} />
                     </div>
                     <div>
                        <p className="text-xs font-bold text-red-800">Maintenance Mode</p>
                        <p className="text-[9px] text-red-600/80">Вэбсайтыг түр хааж "Засвартай" төлөвт шилжүүлэх</p>
                     </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={adminConfig.maintenanceMode}
                      onChange={(e) => setAdminConfig({...adminConfig, maintenanceMode: e.target.checked})}
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-red-500"></div>
                  </label>
               </div>

               {/* Notifications */}
               <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="flex items-center gap-3">
                     <div className="p-2 bg-white rounded-lg text-blue-500 shadow-sm">
                        <Bell size={18} />
                     </div>
                     <div>
                        <p className="text-xs font-bold text-blue-800">И-мэйл мэдэгдэл</p>
                        <p className="text-[9px] text-blue-600/80">Шинэ хэрэглэгч, гүйлгээний талаар мэйл авах</p>
                     </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={adminConfig.emailNotifications}
                      onChange={(e) => setAdminConfig({...adminConfig, emailNotifications: e.target.checked})}
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-500"></div>
                  </label>
               </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Settings;