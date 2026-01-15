import React, { useState, useEffect } from 'react';
import { 
  Ticket, Users, PlayCircle, TrendingUp, TrendingDown, 
  DollarSign, Clock, Award, MoreHorizontal, ArrowUpRight, Search 
} from 'lucide-react';

const Dashboard = ({ onNavigate }) => {
  const [animateCharts, setAnimateCharts] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showLottoMenu, setShowLottoMenu] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateCharts(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Алтан товчлуурын загвар
  const goldenButtonStyle = "px-6 py-2.5 bg-[#FFF9E6] border border-[#D4AF37] text-[#997B00] rounded-xl text-sm font-bold hover:bg-[#FFF0B3] transition shadow-sm flex items-center justify-center gap-2 active:scale-95";

  // Гүйлгээний өгөгдөл
  const transactions = [
    { phone: '99112233', lotto: 'Lexus RX 450h', count: 2, amount: '40,000₮', time: '5 мин өмнө' },
    { phone: '88005544', lotto: 'Iphone 16 Pro', count: 1, amount: '10,000₮', time: '12 мин өмнө' },
    { phone: '91910000', lotto: 'Lexus RX 450h', count: 5, amount: '100,000₮', time: '25 мин өмнө' },
    { phone: '80809988', lotto: '10 Сая Төгрөг', count: 1, amount: '5,000₮', time: '1 цаг өмнө' },
  ];

  const filteredTransactions = transactions.filter(t => t.phone.includes(searchTerm));

  // Утасны дугаарыг нууцлах функц (Сүүлийн 2 орон)
  const maskPhone = (phone) => {
    if (!phone) return '';
    return phone.slice(0, -3) + '***';
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-10">
      
      {/* 1. STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <PremiumStatCard 
          title="Нийт орлого" 
          value="15,450,000₮" 
          change="+12.5%" isPositive={true}
          icon={DollarSign}
          iconColor="text-amber-600"
          bgEffect="bg-amber-50"
          chartColor="#D97706"
          chartPath="M0,40 Q25,30 50,50 T100,20"
        />
        <PremiumStatCard 
          title="Зарагдсан тасалбар" 
          value="1,234" 
          change="+8.2%" isPositive={true}
          icon={Ticket}
          iconColor="text-blue-600"
          bgEffect="bg-blue-50"
          chartColor="#2563EB"
          chartPath="M0,50 Q40,60 70,30 T100,40"
        />
        <PremiumStatCard 
          title="Идэвхтэй сугалаа" 
          value="5" 
          change="-1" isPositive={false}
          icon={PlayCircle}
          iconColor="text-rose-600"
          bgEffect="bg-rose-50"
          chartColor="#E11D48"
          chartPath="M0,30 Q50,20 100,50"
        />
        <PremiumStatCard 
          title="Нийт хэрэглэгч" 
          value="5,230" 
          change="+120" isPositive={true}
          icon={Users}
          iconColor="text-emerald-600"
          bgEffect="bg-emerald-50"
          chartColor="#059669"
          chartPath="M0,60 Q30,40 60,50 T100,20"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 2. REVENUE CHART (MODERN BAR CHART) */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
            <div className="p-8 pb-0 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
                <div>
                    <h3 className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-1">Нийт орлого (7 хоног)</h3>
                    <div className="flex items-baseline gap-3">
                        <h2 className="text-4xl font-black text-gray-800 tracking-tight">44,500,000₮</h2>
                        <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100">
                            <TrendingUp size={14} />
                            <span className="text-xs font-bold">+24.5%</span>
                        </div>
                    </div>
                </div>
                <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100">
                    {['7 хоног', 'Сар', 'Жил'].map((t, i) => (
                        <button key={i} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${i===0 ? 'bg-white shadow-sm text-gray-800' : 'text-gray-400 hover:text-gray-600'}`}>
                            {t}
                        </button>
                    ))}
                </div>
            </div>
            <div className="relative h-80 w-full mt-6 px-4">
                <ModernCleanBarChart animate={animateCharts} />
            </div>
        </div>

        {/* 3. TOP LOTTOS */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col relative">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Award className="text-[#D4AF37]" size={20} />
              Шилдэг сугалаа
            </h3>
            
            <div className="relative">
                <button 
                    onClick={() => setShowLottoMenu(!showLottoMenu)}
                    className="text-gray-400 hover:bg-gray-50 p-2 rounded-full transition"
                >
                    <MoreHorizontal size={20} />
                </button>
                {showLottoMenu && (
                    <div className="absolute right-0 top-10 w-40 bg-white shadow-xl rounded-xl border border-gray-100 z-20 py-2 animate-in fade-in zoom-in duration-200">
                        <button className="w-full text-left px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50">Тайлан татах</button>
                        <button className="w-full text-left px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50">Шинэчлэх</button>
                    </div>
                )}
            </div>
          </div>

          <div className="space-y-6 flex-1">
            {[
              { name: 'Lexus RX 450h', sold: '4,500', percent: 92, icon: '🚗' },
              { name: 'Iphone 16 Pro', sold: '1,200', percent: 65, icon: '📱' },
              { name: '10 Сая Төгрөг', sold: '800', percent: 45, icon: '💰' },
              { name: 'PlayStation 5', sold: '300', percent: 25, icon: '🎮' },
            ].map((item, idx) => (
              <div key={idx} className="group cursor-pointer" onClick={() => onNavigate && onNavigate('lottos')}>
                <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center text-sm border border-gray-100 shadow-sm text-gray-600">
                            {item.icon}
                        </div>
                        <span className="font-bold text-gray-700 text-sm group-hover:text-[#D4AF37] transition-colors">{item.name}</span>
                    </div>
                    <span className="font-bold text-gray-900 text-sm">{item.sold}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                  <div 
                    style={{ width: animateCharts ? `${item.percent}%` : '0%' }} 
                    className={`h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B4941F] relative transition-all duration-1000 ease-out`}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          
          <button 
            onClick={() => onNavigate && onNavigate('lottos')}
            className="w-full mt-6 py-3 rounded-xl border border-gray-200 text-gray-500 font-bold text-sm hover:bg-gray-50 hover:text-gray-800 transition flex items-center justify-center gap-2"
          >
              Дэлгэрэнгүй харах <ArrowUpRight size={16} />
          </button>
        </div>

      </div>

      {/* 4. RECENT TRANSACTIONS */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
             <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Clock className="text-gray-400" size={20} />
              Сүүлийн гүйлгээнүүд
            </h3>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
             <div className="relative flex-1 md:flex-none">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                    type="text" 
                    placeholder="Утасны дугаараар..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2.5 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-[#D4AF37] focus:outline-none text-sm font-medium w-full md:w-64 transition-all"
                />
             </div>
             
             <button 
               onClick={() => onNavigate && onNavigate('winners')}
               className={goldenButtonStyle}
             >
                Бүгдийг үзэх
             </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 text-gray-400 text-[11px] uppercase font-bold tracking-wider border-b border-gray-100">
              <tr>
                <th className="p-6">Хэрэглэгч</th>
                <th className="p-6">Сугалаа</th>
                <th className="p-6 text-center">Ширхэг</th>
                <th className="p-6 text-right">Дүн</th>
                <th className="p-6 text-right">Хугацаа</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((tr, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition group">
                      <td className="p-6">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                                <Users size={14} />
                            </div>
                            {/* УТАСНЫ ДУГААРЫГ НУУЦАЛСАН ХЭСЭГ (Сүүлийн 2 орон **) */}
                            <span className="font-bold text-gray-700 text-sm">{maskPhone(tr.phone)}</span>
                        </div>
                      </td>
                      <td className="p-6">
                        <span className="font-medium text-gray-600 text-sm">{tr.lotto}</span>
                      </td>
                      <td className="p-6 text-center">
                        <span className="bg-white border border-gray-200 text-gray-600 px-2.5 py-1 rounded-md font-bold text-xs">
                            {tr.count}
                        </span>
                      </td>
                      <td className="p-6 font-bold text-gray-900 text-right">{tr.amount}</td>
                      <td className="p-6 text-xs text-gray-400 font-medium text-right">{tr.time}</td>
                    </tr>
                  ))
              ) : (
                  <tr>
                      <td colSpan="5" className="p-8 text-center text-gray-400 font-medium">
                          Хайлт илэрцгүй байна.
                      </td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

// --- PREMIUM STAT CARD ---
const PremiumStatCard = ({ title, value, icon: Icon, iconColor, bgEffect, change, isPositive, chartColor, chartPath }) => (
  <div className="relative bg-white p-6 rounded-3xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 group overflow-hidden">
    <div className={`absolute top-0 right-0 w-32 h-32 ${bgEffect} rounded-bl-[100px] opacity-50 transition-transform duration-500 group-hover:scale-110 pointer-events-none`}></div>
    <div className="relative z-10 flex flex-col justify-between h-full">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-2xl ${bgEffect} ${iconColor}`}>
                <Icon size={22} />
            </div>
            <div className={`flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {change}
            </div>
        </div>
        <div className="mb-1">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-wide mb-1">{title}</p>
            <h3 className="text-2xl font-black text-gray-800 tracking-tight">{value}</h3>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-16 opacity-30 group-hover:opacity-50 transition-opacity">
             <svg viewBox="0 0 100 60" className="w-full h-full" preserveAspectRatio="none">
                 <path d={chartPath} fill="none" stroke={chartColor} strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
                 <path d={`${chartPath} V 100 H 0 Z`} fill={chartColor} fillOpacity="0.2" />
             </svg>
        </div>
    </div>
  </div>
);

// --- MODERN CLEAN BAR CHART (ШИНЭЧЛЭГДСЭН) ---
const ModernCleanBarChart = ({ animate }) => {
    // Өдөр тутмын өгөгдөл
    const data = [
        { day: 'Дав', val: 4.2 },
        { day: 'Мяг', val: 6.5 },
        { day: 'Лха', val: 4.8 },
        { day: 'Пүр', val: 8.5 },
        { day: 'Баа', val: 5.9 },
        { day: 'Бям', val: 9.5 }, // Peak
        { day: 'Ням', val: 7.2 },
    ];

    const maxVal = 10; // Max height reference

    return (
        <div className="w-full h-full flex flex-col justify-end px-2 pb-6 relative group">
            
            {/* Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none px-2 pb-12 opacity-50">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="border-t border-dashed border-gray-100 w-full h-0"></div>
                ))}
            </div>

            {/* BARS Container */}
            <div className="flex items-end justify-between w-full h-full gap-2 sm:gap-4 z-10">
                {data.map((item, idx) => {
                    // Height percentage calculation
                    const heightPercent = (item.val / maxVal) * 100;
                    
                    return (
                        <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full group/bar relative">
                            
                            {/* TOOLTIP (HOVER) */}
                            <div className="absolute -top-8 opacity-0 group-hover/bar:opacity-100 transition-all duration-300 transform translate-y-2 group-hover/bar:translate-y-0 pointer-events-none z-20">
                                <div className="bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap flex flex-col items-center">
                                    {item.val}M
                                    <div className="w-2 h-2 bg-gray-900 rotate-45 absolute -bottom-1"></div>
                                </div>
                            </div>

                            {/* BAR */}
                            <div className="w-full relative rounded-t-lg bg-gray-50 overflow-hidden h-full flex items-end transition-all duration-300 group-hover/bar:bg-gray-100">
                                <div 
                                    style={{ height: animate ? `${heightPercent}%` : '0%' }}
                                    className={`w-full rounded-t-lg transition-all duration-1000 ease-out relative ${idx === 5 ? 'bg-gradient-to-t from-[#D4AF37] to-[#FCD34D]' : 'bg-gradient-to-t from-gray-200 to-gray-300 group-hover/bar:from-[#D4AF37] group-hover/bar:to-[#FCD34D]'}`}
                                >
                                    {/* Shine Effect */}
                                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/bar:opacity-100 transition-opacity"></div>
                                </div>
                            </div>

                            {/* LABEL */}
                            <span className={`text-[10px] mt-3 font-bold uppercase tracking-wider transition-colors ${idx === 5 ? 'text-[#D4AF37]' : 'text-gray-400 group-hover/bar:text-gray-600'}`}>
                                {item.day}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Dashboard;