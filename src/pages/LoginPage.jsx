import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Loader2 } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Нэвтрэх шалгалт
    setTimeout(() => {
      if (formData.username === 'Baavar2026' && formData.password === 'Baavar2026') {
        onLogin();
      } else {
        setError('Нэвтрэх нэр эсвэл нууц үг буруу байна!');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#F8F9FA] relative overflow-hidden">
      
      {/* Background Decoration Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-[#D4AF37]/5 rounded-full blur-[100px]"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-[#B4941F]/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="w-full max-w-md px-6 relative z-10 animate-in fade-in zoom-in duration-500">
        <div className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-[#D4AF37]/20 p-8 sm:p-10 relative overflow-hidden">
          
          {/* Top Gold Line */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#D4AF37] to-[#B4941F]"></div>

          {/* Logo Section */}
          <div className="flex flex-col items-center mb-10">
            {/* ӨӨРЧЛӨЛТ: p-6 байсныг p-2 болгож багасгалаа. Ингэснээр доторх зураг томорно */}
            <div className="w-32 h-32 bg-gradient-to-br from-[#FFF9E6] to-white rounded-3xl shadow-inner border border-[#D4AF37]/20 flex items-center justify-center mb-6 p-2 transform hover:scale-105 transition-transform duration-500">
               <img src="/app_icon.png" alt="Logo" className="w-full h-full object-contain drop-shadow-sm" />
            </div>
            
            <h1 className="text-3xl font-black text-[#D4AF37] tracking-tight">
              BAAVAR <span className="text-gray-800">ADMIN</span>
            </h1>
            <p className="text-gray-400 text-xs font-medium mt-1 uppercase tracking-widest">
              Удирдлагын систем
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Username Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 ml-1 uppercase tracking-wide">Нэвтрэх нэр</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#D4AF37] transition-colors">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10 focus:outline-none transition-all font-medium text-gray-700"
                  placeholder="Нэвтрэх нэрээ оруулна уу"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 ml-1 uppercase tracking-wide">Нууц үг</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#D4AF37] transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full pl-11 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10 focus:outline-none transition-all font-medium text-gray-700"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3 text-red-600 text-sm font-medium animate-in slide-in-from-top-2">
                <ShieldCheck size={16} />
                {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-[#D4AF37] to-[#B4941F] text-white rounded-xl font-bold text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-[#D4AF37]/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <>
                  Нэвтрэх
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-xs font-medium">
              © 2026 Baavar Lotto. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;