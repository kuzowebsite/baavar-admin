import React, { useState } from 'react';
import { 
  ShieldCheck, UserPlus, Search, Edit2, Trash2, 
  CheckCircle, XCircle, Key, User, Save, X, UserCheck 
} from 'lucide-react';

const AdminSettings = () => {
  // --- MOCK DATA (Email-ийг username болгож солив) ---
  const [admins, setAdmins] = useState([
    { id: 1, name: 'Baavar Super', username: 'baavar_super', role: 'Super Admin', status: 'Active', lastLogin: '2024-01-15 10:30' },
    { id: 2, name: 'Boldoo Manager', username: 'boldoo_admin', role: 'Manager', status: 'Active', lastLogin: '2024-01-14 15:45' },
    { id: 3, name: 'Saraa Support', username: 'saraa_view', role: 'Viewer', status: 'Inactive', lastLogin: '2023-12-20 09:00' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);

  // Form State (Email -> username)
  const [formData, setFormData] = useState({
    name: '', username: '', role: 'Manager', password: ''
  });

  // --- HANDLERS ---

  // Search Filter (Username-ээр хайх)
  const filteredAdmins = admins.filter(admin => 
    admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Toggle Status
  const toggleStatus = (id) => {
    setAdmins(admins.map(admin => 
      admin.id === id 
        ? { ...admin, status: admin.status === 'Active' ? 'Inactive' : 'Active' }
        : admin
    ));
  };

  // Delete Admin
  const handleDelete = (id) => {
    if (window.confirm('Та энэ админыг устгахдаа итгэлтэй байна уу?')) {
      setAdmins(admins.filter(a => a.id !== id));
    }
  };

  // Open Modal
  const openModal = (admin = null) => {
    if (admin) {
      setEditingAdmin(admin);
      setFormData({ name: admin.name, username: admin.username, role: admin.role, password: '' });
    } else {
      setEditingAdmin(null);
      setFormData({ name: '', username: '', role: 'Manager', password: '' });
    }
    setIsModalOpen(true);
  };

  // Save Handler
  const handleSave = () => {
    if (!formData.name || !formData.username) return alert("Мэдээллийг бүрэн бөглөнө үү");

    if (editingAdmin) {
      // Update existing
      setAdmins(admins.map(a => a.id === editingAdmin.id ? { ...a, ...formData, password: undefined } : a));
    } else {
      // Create new
      const newAdmin = {
        id: Date.now(),
        ...formData,
        status: 'Active',
        lastLogin: 'Never'
      };
      setAdmins([...admins, newAdmin]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto pb-10 p-4 space-y-6">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 border-b border-[#D4AF37]/30 pb-4">
        <div>
          <h2 className="text-xl font-black text-[#B4941F] flex items-center gap-2 uppercase tracking-tight">
            <ShieldCheck size={24} />
            Админ удирдлага
          </h2>
          <p className="text-xs text-gray-400 font-bold mt-1 uppercase tracking-wide">
            Системд хандах эрхтэй хэрэглэгчид
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Search */}
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Нэр, Нэвтрэх нэрээр..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#D4AF37]/20 rounded-xl focus:border-[#D4AF37] focus:outline-none text-xs font-bold text-gray-600 shadow-sm"
            />
          </div>
          
          {/* Add Button */}
          <button 
            onClick={() => openModal()}
            className="bg-gradient-to-r from-[#D4AF37] to-[#B4941F] text-white px-4 py-2.5 rounded-xl font-bold hover:brightness-105 transition shadow-md flex items-center gap-2 text-xs uppercase tracking-wide whitespace-nowrap active:scale-95"
          >
            <UserPlus size={16} />
            Шинэ Админ
          </button>
        </div>
      </div>

      {/* --- ADMINS LIST TABLE --- */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#FFF9E6]/50 text-[#B4941F] text-[10px] uppercase font-black tracking-wider border-b border-[#D4AF37]/10">
              <tr>
                <th className="p-5">Админ</th>
                <th className="p-5">Эрх (Role)</th>
                <th className="p-5">Сүүлд нэвтэрсэн</th>
                <th className="p-5 text-center">Төлөв</th>
                <th className="p-5 text-right">Үйлдэл</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {filteredAdmins.map((admin) => (
                <tr key={admin.id} className="hover:bg-gray-50 transition group">
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-500 font-bold border border-gray-200 shadow-sm">
                        {admin.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">{admin.name}</p>
                        {/* И-мэйлийн оронд Username харуулна */}
                        <p className="text-xs text-gray-400 font-medium">@{admin.username}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-5">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide border ${
                      admin.role === 'Super Admin' 
                        ? 'bg-[#FFF9E6] text-[#B4941F] border-[#D4AF37]/30' 
                        : 'bg-gray-100 text-gray-600 border-gray-200'
                    }`}>
                      {admin.role}
                    </span>
                  </td>
                  <td className="p-5 text-gray-500 text-xs font-medium">
                    {admin.lastLogin}
                  </td>
                  <td className="p-5 text-center">
                    <button 
                      onClick={() => toggleStatus(admin.id)}
                      className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all shadow-sm ${
                        admin.status === 'Active' 
                          ? 'bg-green-50 text-green-600 border border-green-200 hover:bg-green-100' 
                          : 'bg-red-50 text-red-500 border border-red-200 hover:bg-red-100'
                      }`}
                    >
                      {admin.status === 'Active' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                      {admin.status === 'Active' ? 'Идэвхтэй' : 'Блок'}
                    </button>
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => openModal(admin)}
                        className="p-2 text-gray-400 hover:text-[#D4AF37] hover:bg-[#FFF9E6] rounded-lg transition border border-transparent hover:border-[#D4AF37]/20" 
                        title="Засах"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(admin.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition border border-transparent hover:border-red-100" 
                        title="Устгах"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredAdmins.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-10 text-center text-gray-400 text-xs font-medium uppercase tracking-wide">
                    Илэрц олдсонгүй
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- ADD / EDIT MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-md border border-[#D4AF37]/20 animate-in zoom-in-95 duration-200">
            
            <div className="flex justify-between items-center mb-6 border-b border-gray-50 pb-4">
              <h3 className="text-lg font-black text-[#B4941F] flex items-center gap-2">
                {editingAdmin ? <Edit2 size={20} /> : <UserPlus size={20} />}
                {editingAdmin ? 'Админ засах' : 'Шинэ админ үүсгэх'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1.5 hover:bg-gray-100 rounded-full text-gray-400 transition">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Админы Нэр</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                  <input 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Жишээ: Бат-Эрдэнэ"
                    className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:outline-none text-sm font-bold text-gray-700 transition-all"
                  />
                </div>
              </div>

              {/* Username (И-мэйлийн оронд) */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Нэвтрэх нэр (Username)</label>
                <div className="relative">
                  <UserCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                  <input 
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    placeholder="Жишээ: admin_bat"
                    className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:outline-none text-sm font-bold text-gray-700 transition-all"
                  />
                </div>
              </div>

              {/* Role */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Эрх (Role)</label>
                <div className="relative">
                  <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                  <select 
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:outline-none text-sm font-bold text-gray-700 transition-all appearance-none cursor-pointer"
                  >
                    <option value="Super Admin">Super Admin (Бүх эрх)</option>
                    <option value="Manager">Manager (Засах, нэмэх)</option>
                    <option value="Viewer">Viewer (Зөвхөн харах)</option>
                  </select>
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
                  {editingAdmin ? 'Нууц үг (Хоосон үлдээвэл солихгүй)' : 'Нууц үг'}
                </label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                  <input 
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-[#D4AF37] focus:outline-none text-sm font-bold text-gray-700 transition-all"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={handleSave}
                  className="w-full py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#B4941F] text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-[#D4AF37]/30 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <Save size={18} />
                  {editingAdmin ? 'Шинэчлэх' : 'Үүсгэх'}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminSettings;