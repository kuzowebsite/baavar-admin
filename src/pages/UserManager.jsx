import React, { useState } from 'react';
import { 
  Search, Users, Phone, Ticket, Trash2, Ban, CheckCircle, Eye, EyeOff 
} from 'lucide-react';

// Жишээ өгөгдөл
const initialUsers = [
  { id: 1, phone: '99112233', ticketCount: 15, status: 'Active', joinedDate: '2024-12-01' },
  { id: 2, phone: '88005544', ticketCount: 2, status: 'Blocked', joinedDate: '2025-01-05' },
  { id: 3, phone: '91910000', ticketCount: 8, status: 'Active', joinedDate: '2025-01-10' },
  { id: 4, phone: '99887766', ticketCount: 45, status: 'Active', joinedDate: '2024-11-20' },
];

const UserManager = () => {
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  
  // ШИНЭ: Аль хэрэглэгчийн дугаар ил харагдахыг хадгалах State
  const [revealedIds, setRevealedIds] = useState([]);

  const toggleStatus = (id) => {
    setUsers(users.map(u => {
      if (u.id === id) {
        return { ...u, status: u.status === 'Active' ? 'Blocked' : 'Active' };
      }
      return u;
    }));
  };

  const handleDelete = (id) => {
    if (window.confirm("Та энэ хэрэглэгчийг устгахдаа итгэлтэй байна уу?")) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  // ШИНЭ: Дугаар харуулах/нуух функц
  const toggleRevealPhone = (id) => {
    if (revealedIds.includes(id)) {
      setRevealedIds(revealedIds.filter(rId => rId !== id)); // Нуух
    } else {
      setRevealedIds([...revealedIds, id]); // Харуулах
    }
  };

  // ШИНЭ: Дугаар форматлах (Нуух эсвэл ил гаргах)
  const formatPhone = (phone, id) => {
    if (revealedIds.includes(id)) {
      return phone;
    }
    return phone.slice(0, -3) + '***';
  };

  const filteredUsers = users.filter(u => u.phone.includes(searchTerm));

  return (
    <div className="p-4 space-y-6 bg-[#fcfcfc]">
      {/* HEADER */}
      <div className="flex justify-between items-center border-b-2 border-[#D4AF37]/30 pb-4">
        <div>
          <h2 className="text-2xl font-black text-[#B4941F] flex items-center gap-3 uppercase tracking-tighter">
            <Users size={28} />
            Хэрэглэгчийн удирдлага
          </h2>
          <p className="text-gray-500 text-sm mt-1 font-medium">Нийт бүртгэлтэй хэрэглэгчид: <span className="text-[#D4AF37] font-bold">{users.length}</span></p>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="text-[#B4941F]" size={20} />
        </div>
        <input 
          type="text" 
          placeholder="Утасны дугаараар хайх..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border-2 border-[#D4AF37]/20 rounded-xl focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10 outline-none transition-all shadow-sm font-mono text-lg"
        />
      </div>

      {/* TABLE CONTAINER */}
      <div className="bg-white rounded-2xl shadow-xl border border-[#D4AF37]/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gradient-to-r from-[#D4AF37] via-[#F8E08E] to-[#B4941F] text-white">
                <th className="p-5 text-sm font-bold uppercase tracking-wider">Утасны дугаар</th>
                <th className="p-5 text-sm font-bold uppercase tracking-wider text-center">Эрх (Тасалбар)</th>
                <th className="p-5 text-sm font-bold uppercase tracking-wider">Бүртгүүлсэн</th>
                <th className="p-5 text-sm font-bold uppercase tracking-wider text-center">Төлөв</th>
                <th className="p-5 text-sm font-bold uppercase tracking-wider text-right">Үйлдэл</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D4AF37]/10">
              {filteredUsers.map(user => {
                const isRevealed = revealedIds.includes(user.id);
                
                return (
                  <tr key={user.id} className="hover:bg-[#FFF9E6]/50 transition-colors">
                    {/* Phone with Toggle */}
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#FFF9E6] border border-[#D4AF37]/30 flex items-center justify-center text-[#B4941F] shadow-inner shrink-0">
                          <Phone size={18} />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-800 text-lg font-mono tracking-tight min-w-[100px]">
                            {formatPhone(user.phone, user.id)}
                          </span>
                          <button 
                            onClick={() => toggleRevealPhone(user.id)}
                            className="p-1.5 text-gray-400 hover:text-[#D4AF37] hover:bg-gray-100 rounded-lg transition-all"
                            title={isRevealed ? "Нуух" : "Харах"}
                          >
                            {isRevealed ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>
                    </td>

                    {/* Ticket Count */}
                    <td className="p-5 text-center">
                      <div className="inline-flex items-center gap-2 bg-[#B4941F]/10 px-4 py-1.5 rounded-full text-[#B4941F] font-black border border-[#B4941F]/20">
                        <Ticket size={16} />
                        {user.ticketCount}
                      </div>
                    </td>

                    {/* Date */}
                    <td className="p-5 text-sm text-gray-500 font-semibold">
                      {user.joinedDate}
                    </td>

                    {/* Status Tag */}
                    <td className="p-5 text-center">
                      <span className={`px-4 py-1.5 rounded-lg text-xs font-black border-2 shadow-sm ${
                        user.status === 'Active' 
                          ? 'bg-green-50 text-green-700 border-green-200' 
                          : 'bg-red-50 text-red-700 border-red-200 opacity-70'
                      }`}>
                        {user.status === 'Active' ? 'ИДЭВХТЭЙ' : 'БЛОКЛОСОН'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-5 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button 
                          onClick={() => toggleStatus(user.id)}
                          className={`p-2.5 rounded-xl transition-all border-2 ${
                            user.status === 'Active' 
                            ? 'text-orange-500 border-orange-100 hover:bg-orange-50 hover:border-orange-300' 
                            : 'text-green-600 border-green-100 bg-green-50 hover:bg-green-100 hover:border-green-400'
                          }`}
                          title={user.status === 'Active' ? "Блок хийх" : "Идэвхжүүлэх"}
                        >
                          {user.status === 'Active' ? <Ban size={20} /> : <CheckCircle size={20} />}
                        </button>

                        <button 
                          onClick={() => handleDelete(user.id)}
                          className="p-2.5 text-gray-400 border-2 border-transparent hover:text-red-600 hover:bg-red-50 hover:border-red-100 rounded-xl transition-all"
                          title="Устгах"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-16 text-center">
                    <div className="flex flex-col items-center gap-2">
                       <Search size={48} className="text-gray-200" />
                       <p className="text-gray-400 font-bold text-lg">Хайлт илэрцгүй...</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* FOOTER DECORATION */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-30"></div>
    </div>
  );
};

export default UserManager;