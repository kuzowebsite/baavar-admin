import React, { useState } from 'react';
import { 
  Plus, Search, Edit2, Trash2, X, Save, Image as ImageIcon, 
  Calendar, Gift, Info, UploadCloud 
} from 'lucide-react';

const LottoManager = () => {
  // --- STATE ---
  const [lottos, setLottos] = useState([
    { 
      id: 1, 
      code: 'AZ-001', 
      title: 'Lexus RX 450h Super Draw', 
      price: '20,000',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/2016_Lexus_RX_450h_Luxury_%28GYL25R%29_wagon_%282016-01-04%29_01.jpg/1200px-2016_Lexus_RX_450h_Luxury_%28GYL25R%29_wagon_%282016-01-04%29_01.jpg',
      drawDate: '2025-01-20T20:00',
      drawNote: 'МҮОНТ-ээр шууд дамжуулна', 
      firstPlaceDetails: '2024 онд орж ирсэн, бүрэн тоноглогдсон, хар өнгөтэй.',
      status: 'Active', 
      prizes: [
        { rank: '1-р байр', name: 'Lexus RX 450h' },
        { rank: '2-р байр', name: 'Iphone 16 Pro' }
      ]
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLotto, setEditingLotto] = useState(null);
  const [activeTab, setActiveTab] = useState('basic'); 

  // Form State
  const [formData, setFormData] = useState({
    code: '',
    title: '',
    price: '',
    image: '', // Энд зургийн URL хадгалагдана
    drawDate: '',
    drawNote: '',
    firstPlaceDetails: '',
    status: 'Active',
    prizes: [{ rank: '1-р байр', name: '' }] 
  });

  // --- HANDLERS ---
  const openModal = (lotto = null) => {
    setActiveTab('basic');
    if (lotto) {
      setEditingLotto(lotto);
      setFormData(lotto);
    } else {
      setEditingLotto(null);
      setFormData({
        code: '',
        title: '',
        price: '',
        image: '',
        drawDate: '',
        drawNote: '',
        firstPlaceDetails: '',
        status: 'Active',
        prizes: [{ rank: '1-р байр', name: '' }]
      });
    }
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Зураг оруулах функц (Файл сонгох)
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Файлыг түр зуурын URL болгож хувиргах (Preview харуулах зорилгоор)
      // Бодит төсөл дээр энд Back-end рүү upload хийх логик явна
      const objectUrl = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, image: objectUrl }));
    }
  };

  const addPrizeRow = () => {
    setFormData(prev => ({
      ...prev,
      prizes: [...prev.prizes, { rank: '', name: '' }]
    }));
  };

  const removePrizeRow = (index) => {
    const newPrizes = formData.prizes.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, prizes: newPrizes }));
  };

  const handlePrizeChange = (index, field, value) => {
    const newPrizes = [...formData.prizes];
    newPrizes[index][field] = value;
    setFormData(prev => ({ ...prev, prizes: newPrizes }));
  };

  const handleSave = () => {
    if (editingLotto) {
      setLottos(prev => prev.map(l => l.id === editingLotto.id ? { ...formData, id: l.id } : l));
    } else {
      setLottos(prev => [...prev, { ...formData, id: Date.now() }]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Та энэ сугалааг устгахдаа итгэлтэй байна уу?')) {
      setLottos(prev => prev.filter(l => l.id !== id));
    }
  };

  const filteredLottos = lottos.filter(l => 
    l.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            Сугалаа удирдах
          </h2>
          <p className="text-gray-500 text-sm mt-1">Шинэ сугалаа үүсгэх, мэдээлэл засах</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="bg-[#D4AF37] hover:bg-[#B4941F] text-white px-5 py-2.5 rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-[#D4AF37]/30 transition"
        >
          <Plus size={20} />
          Шинэ сугалаа
        </button>
      </div>

      {/* SEARCH */}
      <div className="bg-white p-3 rounded-xl shadow-sm border border-[#D4AF37] flex items-center gap-2">
        <Search className="text-gray-400" size={20} />
        <input 
          type="text" 
          placeholder="Сугалааны нэр эсвэл кодоор хайх..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 outline-none text-gray-700 bg-transparent"
        />
      </div>

      {/* LIST TABLE */}
      <div className="bg-white rounded-xl shadow-md border border-[#D4AF37] overflow-hidden overflow-x-auto">
        <table className="w-full text-left min-w-[800px]">
          <thead className="bg-[#FFF9E6] border-b border-[#D4AF37] text-[#997B00]">
            <tr>
              <th className="p-4 text-sm font-bold w-24">Код</th>
              <th className="p-4 text-sm font-bold w-28 text-center">Зураг</th>
              <th className="p-4 text-sm font-bold">Сугалаа</th>
              <th className="p-4 text-sm font-bold">Үнэ</th>
              <th className="p-4 text-sm font-bold text-center">Тохирлын огноо</th>
              <th className="p-4 text-sm font-bold text-right">Үйлдэл</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredLottos.map(lotto => (
              <tr key={lotto.id} className="hover:bg-gray-50 transition">
                <td className="p-4 font-mono font-bold text-gray-600">{lotto.code}</td>
                <td className="p-4">
                  <div className="w-20 h-14 bg-gray-100 rounded-lg border border-gray-200 overflow-hidden flex items-center justify-center mx-auto shadow-sm">
                    {lotto.image ? (
                      <img src={lotto.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon size={20} className="text-gray-300" />
                    )}
                  </div>
                </td>
                <td className="p-4 font-bold text-gray-800 text-base">
                  {lotto.title}
                </td>
                <td className="p-4 font-medium text-gray-700">{lotto.price}₮</td>
                
                <td className="p-4 text-center">
                    <div className="flex flex-col items-center justify-center">
                    <span className="text-gray-800 font-bold text-sm">
                        {lotto.drawDate ? new Date(lotto.drawDate).toLocaleDateString() : '-'}
                    </span>
                    <span className="text-gray-400 text-xs">
                        {lotto.drawDate ? new Date(lotto.drawDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : ''}
                    </span>
                    </div>
                </td>

                <td className="p-4 text-right space-x-2">
                  <button onClick={() => openModal(lotto)} className="p-2 text-gray-500 hover:text-[#D4AF37] hover:bg-[#FFF9E6] rounded-full transition">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => handleDelete(lotto.id)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- MODAL (POPUP) --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col h-auto max-h-[90vh] border-2 border-[#D4AF37]">
            
            {/* 1. Modal Header */}
            <div className="bg-[#D4AF37] px-6 py-4 flex justify-between items-center text-white">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Plus size={20} />
                {editingLotto ? 'Сугалаа засах' : 'Шинэ сугалаа бүртгэх'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 hover:bg-white/20 rounded-full transition">
                <X size={24} />
              </button>
            </div>

            {/* 2. Tabs Navigation */}
            <div className="flex border-b border-gray-200 bg-white">
              <button 
                onClick={() => setActiveTab('basic')}
                className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition-all ${
                  activeTab === 'basic' ? 'border-[#D4AF37] text-[#B4941F]' : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Info size={16} /> Үндсэн мэдээлэл
              </button>
              <button 
                onClick={() => setActiveTab('details')}
                className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition-all ${
                  activeTab === 'details' ? 'border-[#D4AF37] text-[#B4941F]' : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Calendar size={16} /> Дэлгэрэнгүй
              </button>
              <button 
                onClick={() => setActiveTab('prizes')}
                className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition-all ${
                  activeTab === 'prizes' ? 'border-[#D4AF37] text-[#B4941F]' : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Gift size={16} /> Шагнал
              </button>
            </div>

            {/* 3. Content Body */}
            <div className="p-6 overflow-y-auto flex-1">
              
              {/* TAB 1: BASIC INFO */}
              {activeTab === 'basic' && (
                <div className="space-y-5 animate-fadeIn">
                  
                  {/* Image Upload Area (FILE INPUT) */}
                  <div className="relative group">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 block">Ковер зураг</label>
                    <div className="w-full h-48 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center text-gray-400 hover:bg-[#FFF9E6] hover:border-[#D4AF37] hover:text-[#B4941F] transition cursor-pointer overflow-hidden relative">
                      
                      {formData.image ? (
                        <>
                          <img src={formData.image} alt="Cover" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                             <div className="flex flex-col items-center text-white font-bold">
                                <UploadCloud size={32} className="mb-1" />
                                <span>Зураг солих</span>
                             </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <UploadCloud size={40} className="mb-2" />
                          <span className="text-sm font-bold">Зураг оруулах бол товших</span>
                          <span className="text-xs mt-1 text-gray-400">(PNG, JPG, JPEG)</span>
                        </>
                      )}

                      {/* Hidden File Input */}
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-bold text-gray-700">Сугалааны код <span className="text-red-500">*</span></label>
                      <input 
                        name="code" value={formData.code} onChange={handleChange}
                        className="w-full p-3 border rounded-lg focus:border-[#D4AF37] focus:outline-none"
                        placeholder="AZ-001"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-bold text-gray-700">Үнэ (₮) <span className="text-red-500">*</span></label>
                      <input 
                        name="price" value={formData.price} onChange={handleChange}
                        className="w-full p-3 border rounded-lg focus:border-[#D4AF37] focus:outline-none"
                        placeholder="10,000"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Сугалааны нэр <span className="text-red-500">*</span></label>
                    <input 
                      name="title" value={formData.title} onChange={handleChange}
                      className="w-full p-3 border rounded-lg focus:border-[#D4AF37] focus:outline-none"
                      placeholder="Жишээ: Land Cruiser 300"
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: DETAILS */}
              {activeTab === 'details' && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Тохирлын огноо</label>
                    <input 
                      type="datetime-local"
                      name="drawDate" value={formData.drawDate} onChange={handleChange}
                      className="w-full p-3 border rounded-lg focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Тохирлын тайлбар</label>
                    <input 
                      name="drawNote" value={formData.drawNote} onChange={handleChange}
                      className="w-full p-3 border rounded-lg focus:border-[#D4AF37] focus:outline-none"
                      placeholder="Жишээ: МҮОНТ-ээр шууд дамжуулна"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">1-р байрын дэлгэрэнгүй тайлбар</label>
                    <textarea 
                      name="firstPlaceDetails" value={formData.firstPlaceDetails} onChange={handleChange}
                      rows="5"
                      className="w-full p-3 border rounded-lg focus:border-[#D4AF37] focus:outline-none"
                      placeholder="Энд 1-р байрын шагналын дэлгэрэнгүйг бичнэ үү..."
                    ></textarea>
                  </div>
                </div>
              )}

              {/* TAB 3: PRIZES */}
              {activeTab === 'prizes' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold text-gray-700">Шагналын жагсаалт</h4>
                    <button 
                      onClick={addPrizeRow}
                      className="text-xs font-bold text-[#B4941F] border border-[#D4AF37] px-3 py-1.5 rounded hover:bg-[#D4AF37] hover:text-white transition"
                    >
                      + Шагнал нэмэх
                    </button>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
                    {formData.prizes.map((prize, index) => (
                      <div key={index} className="flex gap-3 items-end">
                        <div className="w-1/3 space-y-1">
                          <label className="text-xs font-bold text-gray-500">Байр</label>
                          <input 
                            value={prize.rank}
                            onChange={(e) => handlePrizeChange(index, 'rank', e.target.value)}
                            placeholder="1-р байр"
                            className="w-full p-2 border rounded-lg focus:border-[#D4AF37] focus:outline-none"
                          />
                        </div>
                        <div className="flex-1 space-y-1">
                          <label className="text-xs font-bold text-gray-500">Шагналын нэр</label>
                          <input 
                            value={prize.name}
                            onChange={(e) => handlePrizeChange(index, 'name', e.target.value)}
                            placeholder="Iphone 16"
                            className="w-full p-2 border rounded-lg focus:border-[#D4AF37] focus:outline-none"
                          />
                        </div>
                        <button 
                          onClick={() => removePrizeRow(index)}
                          className="p-2.5 bg-white border border-red-200 text-red-500 rounded-lg hover:bg-red-50 mb-[1px]"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* 4. Modal Footer */}
            <div className="p-4 border-t flex gap-3 justify-between bg-white">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-700 font-bold hover:bg-gray-50 transition"
              >
                Цуцлах
              </button>
              <button 
                onClick={handleSave}
                className="flex-1 py-3 rounded-xl bg-[#D4AF37] text-white font-bold hover:bg-[#B4941F] transition shadow-md"
              >
                Хадгалах
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default LottoManager;