import React, { useState } from 'react';
import { 
  Search, Trophy, Calendar, Eye, EyeOff, Hash, ArrowUp, ArrowDown, PlayCircle, Image as ImageIcon 
} from 'lucide-react';

const initialWinners = [
  { 
    id: 1, 
    lottoName: 'Lexus RX 450h Super Draw', 
    lottoCode: 'AZ-001', 
    rank: '1-р байр', 
    prize: 'Lexus RX 450h',
    phoneNumber: '99112233', 
    luckyNumber: '1594',
    drawDate: '2025-01-20T20:00',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/2016_Lexus_RX_450h_Luxury_%28GYL25R%29_wagon_%282016-01-04%29_01.jpg/1200px-2016_Lexus_RX_450h_Luxury_%28GYL25R%29_wagon_%282016-01-04%29_01.jpg',
    liveLink: 'https://facebook.com'
  },
  { 
    id: 2, 
    lottoName: 'Lexus RX 450h Super Draw', 
    lottoCode: 'AZ-001', 
    rank: '2-р байр', 
    prize: 'Iphone 16 Pro',
    phoneNumber: '88110000', 
    luckyNumber: '0055',
    drawDate: '2025-01-20T20:00',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/2016_Lexus_RX_450h_Luxury_%28GYL25R%29_wagon_%282016-01-04%29_01.jpg/1200px-2016_Lexus_RX_450h_Luxury_%28GYL25R%29_wagon_%282016-01-04%29_01.jpg',
    liveLink: 'https://facebook.com'
  },
  { 
    id: 3, 
    lottoName: 'Саятан сугалаа 10 сая', 
    lottoCode: 'AZ-002', 
    rank: 'Супер азтан',
    prize: '10 Сая төгрөг',
    phoneNumber: '90091234', 
    luckyNumber: '0777',
    drawDate: '2025-01-05T19:00',
    image: '', 
    liveLink: ''
  },
];

const WinnerManager = () => {
  const [winners, setWinners] = useState(initialWinners);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('desc'); 
  const [visiblePhoneIds, setVisiblePhoneIds] = useState({});

  const togglePhoneVisibility = (id) => {
    setVisiblePhoneIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc');
  };

  const filteredWinners = winners.filter(w => 
    w.lottoName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.phoneNumber.includes(searchTerm) ||
    w.lottoCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.rank.toLowerCase().includes(searchTerm.toLowerCase()) 
  );

  const sortedWinners = [...filteredWinners].sort((a, b) => {
    const dateA = new Date(a.drawDate);
    const dateB = new Date(b.drawDate);
    return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Trophy className="text-[#D4AF37]" />
            Ялагчид
          </h2>
          <p className="text-gray-500 text-sm mt-1">Нийт тодорсон азтануудын жагсаалт</p>
        </div>
      </div>

      {/* Search Bar (Golden Style) */}
      <div className="bg-white p-3 rounded-xl shadow-sm border border-[#D4AF37] flex items-center gap-2">
        <Search className="text-[#D4AF37]" size={20} />
        <input 
          type="text" 
          placeholder="Утас, Код эсвэл Байраар хайх..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 outline-none text-gray-700 bg-transparent placeholder-gray-400"
        />
      </div>

      {/* Table (Golden Style) */}
      <div className="bg-white rounded-xl shadow-md border border-[#D4AF37] overflow-hidden overflow-x-auto">
        <table className="w-full text-left min-w-[1000px]">
          <thead className="bg-[#FFF9E6] border-b border-[#D4AF37] text-[#997B00]">
            <tr>
              <th className="p-4 text-sm font-bold w-24">Зураг</th>
              <th className="p-4 text-sm font-bold">Сугалаа</th>
              <th className="p-4 text-sm font-bold w-32">Байр</th>
              <th className="p-4 text-sm font-bold">Утасны дугаар</th>
              <th className="p-4 text-sm font-bold text-center">Азын дугаар</th>
              
              <th 
                className="p-4 text-sm font-bold cursor-pointer hover:bg-[#D4AF37]/10 transition select-none group"
                onClick={toggleSortOrder}
                title="Эрэмбэлэх"
              >
                <div className="flex items-center gap-1">
                  Огноо
                  {sortOrder === 'desc' ? (
                    <ArrowDown size={14} className="text-[#D4AF37]" />
                  ) : (
                    <ArrowUp size={14} className="text-[#D4AF37]" />
                  )}
                </div>
              </th>

              <th className="p-4 text-sm font-bold text-center">Live</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sortedWinners.map((winner) => {
              const isPhoneVisible = visiblePhoneIds[winner.id];
              const hasLive = !!winner.liveLink;

              return (
                <tr key={winner.id} className="hover:bg-gray-50 transition">
                  {/* 1. Зураг */}
                  <td className="p-4">
                    <div className="w-16 h-12 rounded-lg bg-gray-100 border border-gray-200 overflow-hidden flex items-center justify-center">
                      {winner.image ? (
                        <img src={winner.image} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon size={20} className="text-gray-300" />
                      )}
                    </div>
                  </td>

                  {/* 2. Сугалаа */}
                  <td className="p-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-800">{winner.lottoName}</span>
                      <div className="flex items-center gap-2 mt-1">
                         <span className="text-xs font-mono text-[#997B00] bg-[#FFF9E6] px-2 py-0.5 rounded border border-[#D4AF37]/30 font-bold">
                           {winner.lottoCode}
                         </span>
                      </div>
                    </div>
                  </td>

                  {/* 3. БАЙР (Rank) */}
                  <td className="p-4">
                     <div className="flex flex-col">
                        <span className="font-bold text-[#B4941F] uppercase text-sm">{winner.rank}</span>
                        <span className="text-xs text-gray-500">{winner.prize}</span>
                     </div>
                  </td>

                  {/* 4. Утасны дугаар */}
                  <td className="p-4">
                    <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-[#D4AF37]/40 w-fit shadow-sm">
                      <span className="font-mono text-gray-800 font-bold w-[90px]">
                        {isPhoneVisible 
                          ? winner.phoneNumber 
                          : `${winner.phoneNumber.substring(0, 4)}****`}
                      </span>
                      <button 
                        onClick={() => togglePhoneVisibility(winner.id)}
                        className="text-gray-400 hover:text-[#D4AF37] transition focus:outline-none p-1 rounded-full hover:bg-[#FFF9E6]"
                      >
                        {isPhoneVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </td>

                  {/* 5. Азын дугаар (3D Golden Balls) */}
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                       {/* Тоо бүрийг салгаж, 3D бөмбөлөг дотор хийх */}
                       {winner.luckyNumber.split('').map((num, idx) => (
                         <div 
                           key={idx}
                           className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md relative overflow-hidden"
                           style={{
                             // 3D Алтан Градиент
                             background: 'radial-gradient(circle at 30% 30%, #FFDF75, #D4AF37, #8B6508)',
                             boxShadow: '2px 3px 5px rgba(0,0,0,0.2), inset -1px -1px 2px rgba(0,0,0,0.3)'
                           }}
                         >
                           {/* Гялбаа (Shine effect) */}
                           <div className="absolute top-1 left-2 w-3 h-2 bg-white/40 rounded-full blur-[1px]"></div>
                           <span className="relative z-10 drop-shadow-sm">{num}</span>
                         </div>
                       ))}
                    </div>
                  </td>

                  {/* 6. Огноо */}
                  <td className="p-4 text-gray-500 text-sm font-medium">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-[#D4AF37]" />
                        {new Date(winner.drawDate).toLocaleDateString()} 
                      </div>
                      <span className="text-xs text-gray-400 pl-6">
                        {new Date(winner.drawDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                  </td>

                  {/* 7. Live үзэх (Алтан товч) */}
                  <td className="p-4 text-center">
                    {hasLive ? (
                      <a 
                        href={winner.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#FFF9E6] border border-[#D4AF37] text-[#997B00] px-3 py-1.5 rounded-lg hover:bg-[#D4AF37] hover:text-white transition font-bold text-xs shadow-sm cursor-pointer"
                      >
                        <PlayCircle size={14} />
                        Үзэх
                      </a>
                    ) : (
                      <span className="text-gray-300 text-xs font-medium cursor-not-allowed select-none bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 inline-flex items-center gap-1">
                        <PlayCircle size={14} />
                        Байхгүй
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}

            {sortedWinners.length === 0 && (
              <tr>
                <td colSpan="7" className="p-8 text-center text-gray-400">
                  Илэрц олдсонгүй.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WinnerManager;