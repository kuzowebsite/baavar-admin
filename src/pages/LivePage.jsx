import React, { useState, useEffect } from 'react';
import { 
  Calendar, Clock, PlayCircle, Radio, AlertTriangle, Link as LinkIcon, 
  Trophy, X, Save, Edit2, CheckCircle, ChevronDown 
} from 'lucide-react';

// Жишээ өгөгдөл
const initialLiveLottos = [
  { 
    id: 1, title: 'Lexus RX 450h Super Draw', code: 'AZ-001', 
    drawDate: new Date(Date.now() + 30 * 60 * 1000).toISOString().slice(0, 16), 
    liveLink: '', 
    status: 'Pending',
    prizes: [
      { id: 'p1', rank: '1-р байр', name: 'Lexus RX 450h', winnerNumber: null },
      { id: 'p2', rank: '2-р байр', name: 'Iphone 16 Pro', winnerNumber: null },
      { id: 'p3', rank: '3-р байр', name: '5,000,000₮', winnerNumber: null }
    ]
  },
  { 
    id: 2, title: 'Саятан сугалаа 10 сая', code: 'AZ-002', 
    drawDate: new Date(Date.now() - 10 * 60 * 1000).toISOString().slice(0, 16), 
    liveLink: 'https://facebook.com/watch/live', 
    status: 'Live',
    prizes: [
      { id: 'p1', rank: 'Супер азтан', name: '10,000,000₮', winnerNumber: null }
    ]
  },
];

const LivePage = () => {
  const [liveLottos, setLiveLottos] = useState(initialLiveLottos);
  const [modalType, setModalType] = useState(null); 
  const [selectedLotto, setSelectedLotto] = useState(null);
  const [selectedPrizeId, setSelectedPrizeId] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // --- MODAL OPENERS ---
  const openLinkModal = (lotto) => {
    setSelectedLotto(lotto);
    setInputValue(lotto.liveLink || '');
    setModalType('link');
  };

  const openWinnerModal = (lotto) => {
    setSelectedLotto(lotto);
    setInputValue('');
    const firstUndrawn = lotto.prizes.find(p => !p.winnerNumber);
    if (firstUndrawn) {
      setSelectedPrizeId(firstUndrawn.id);
    } else {
      setSelectedPrizeId(lotto.prizes[0].id); 
    }
    setModalType('winner');
  };

  const openEditWinnerModal = (lotto, prizeId, currentNumber) => {
    setSelectedLotto(lotto);
    setSelectedPrizeId(prizeId);
    setInputValue(currentNumber);
    setModalType('winner');
  };

  // --- SAVE ACTIONS ---
  const handleSave = () => {
    if (!selectedLotto) return;
    setLiveLottos(prev => prev.map(lotto => {
      if (lotto.id === selectedLotto.id) {
        if (modalType === 'link') {
          return { ...lotto, liveLink: inputValue };
        } else if (modalType === 'winner') {
          const updatedPrizes = lotto.prizes.map(prize => 
            prize.id === selectedPrizeId 
              ? { ...prize, winnerNumber: inputValue } 
              : prize
          );
          return { ...lotto, prizes: updatedPrizes };
        }
      }
      return lotto;
    }));
    setModalType(null);
    setInputValue('');
  };

  const handleFinishDraw = (id) => {
    const confirm = window.confirm("Бүх азтан тодорсон байна. Тохирлыг дуусгаж архивлах уу?");
    if (confirm) {
      setLiveLottos(prev => prev.filter(l => l.id !== id));
      alert("Амжилттай архивлагдлаа!");
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Radio className="text-red-600 animate-pulse" />
            Live Тохирол
          </h2>
          <p className="text-gray-500 text-sm mt-1">Ойрын 2 цагт болох болон яг одоо явагдаж буй тохирлууд</p>
        </div>
      </div>

      {/* Cards Grid */}
      {liveLottos.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {liveLottos.map((lotto) => (
            <LiveCard 
              key={lotto.id} 
              lotto={lotto} 
              currentTime={currentTime}
              onEditLink={() => openLinkModal(lotto)}
              onPickWinner={() => openWinnerModal(lotto)}
              onEditWinner={(prizeId, num) => openEditWinnerModal(lotto, prizeId, num)}
              onFinish={() => handleFinishDraw(lotto.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-[#D4AF37]/50">
          <Trophy size={48} className="mx-auto text-[#D4AF37]/50 mb-3" />
          <p className="text-gray-500 font-medium">Одоогоор идэвхтэй Live тохирол байхгүй байна.</p>
        </div>
      )}

      {/* --- MODAL --- */}
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-4 relative border-2 border-[#D4AF37]">
            
            <button 
              onClick={() => setModalType(null)} 
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFF9E6] text-[#B4941F] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#D4AF37]">
                {modalType === 'link' ? <LinkIcon size={32} /> : <Trophy size={32} />}
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                {modalType === 'link' ? 'Live линк оруулах' : 'Азтан тодруулах'}
              </h3>
            </div>

            <div className="space-y-4">
              {modalType === 'winner' && (
                 <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Шагнал сонгох</label>
                    <div className="relative">
                      <select
                        value={selectedPrizeId}
                        onChange={(e) => {
                          setSelectedPrizeId(e.target.value);
                          const p = selectedLotto.prizes.find(prize => prize.id === e.target.value);
                          setInputValue(p?.winnerNumber || '');
                        }}
                        className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl appearance-none font-bold text-gray-700 focus:outline-none focus:border-[#D4AF37]"
                      >
                        {selectedLotto.prizes.map(prize => (
                          <option key={prize.id} value={prize.id}>
                            {prize.rank} - {prize.name} {prize.winnerNumber ? '✅' : ''}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                    </div>
                 </div>
              )}

              <div className="space-y-1">
                <label className="text-sm font-bold text-gray-700">
                  {modalType === 'link' ? 'Дамжуулах холбоос (URL)' : 'Азын дугаар (4 оронтой)'}
                </label>
                <input 
                  type={modalType === 'link' ? 'url' : 'number'}
                  value={inputValue}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (modalType === 'winner' && val.length > 4) return;
                    setInputValue(val);
                  }}
                  placeholder={modalType === 'link' ? 'https://...' : '0000'}
                  className="w-full p-3 border-2 border-[#D4AF37]/50 rounded-xl focus:border-[#D4AF37] focus:outline-none text-lg font-bold text-center"
                  autoFocus
                />
              </div>
            </div>

            <button 
              onClick={handleSave}
              disabled={modalType === 'winner' && inputValue.length !== 4}
              className="w-full py-3 bg-[#D4AF37] text-white rounded-xl font-bold hover:bg-[#B4941F] shadow-md flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={18} />
              Хадгалах
            </button>

          </div>
        </div>
      )}
    </div>
  );
};

const LiveCard = ({ lotto, currentTime, onEditLink, onPickWinner, onEditWinner, onFinish }) => {
  const drawDate = new Date(lotto.drawDate);
  const hasLink = !!lotto.liveLink;
  const isTimeUp = currentTime >= drawDate;
  const isLiveReady = isTimeUp || hasLink || lotto.status === 'Live';
  const allWinnersSelected = lotto.prizes.every(p => p.winnerNumber);

  // Алтан товчлуурын загвар
  const goldenButtonStyle = "col-span-1 py-2 px-3 bg-[#FFF9E6] border border-[#D4AF37] text-[#997B00] rounded-xl text-sm font-bold hover:bg-[#FFF0B3] transition shadow-sm flex items-center justify-center gap-2";
  const goldenButtonFullStyle = "col-span-2 py-3 bg-[#FFF9E6] border border-[#D4AF37] text-[#997B00] rounded-xl font-bold hover:bg-[#FFF0B3] transition shadow-sm flex items-center justify-center gap-2";

  return (
    // Алтан хүрээтэй карт
    <div className={`relative bg-white rounded-2xl shadow-lg border-2 border-[#D4AF37] overflow-hidden transition flex flex-col`}>
      
      {/* Banner */}
      <div className={`${hasLink ? 'bg-red-600' : 'bg-gray-500'} p-4 text-white flex justify-between items-center`}>
        <div className="flex items-center gap-2 font-bold">
          {hasLink ? <Radio size={18} className="animate-pulse" /> : <Clock size={18} />}
          {hasLink ? 'ШУУД ДАМЖУУЛАЛТ' : (isTimeUp ? 'ЭХЛЭХЭД БЭЛЭН' : 'ХҮЛЭЭГДЭЖ БАЙНА')}
        </div>
        <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">
          {lotto.code}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{lotto.title}</h3>
        
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <Calendar size={16} className="text-[#D4AF37]" />
            {drawDate.toLocaleDateString()}
          </div>
          <div className="flex items-center gap-1">
            <Clock size={16} className="text-[#D4AF37]" />
            {drawDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>

        {/* PRIZE LIST & WINNERS */}
        <div className="space-y-2 mb-6 flex-1">
           {lotto.prizes.map((prize) => (
             <div key={prize.id} className={`p-3 rounded-xl border flex justify-between items-center ${prize.winnerNumber ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-100'}`}>
                <div>
                   <span className={`text-xs font-bold uppercase block mb-0.5 ${prize.winnerNumber ? 'text-green-700' : 'text-gray-500'}`}>
                     {prize.rank}
                   </span>
                   <span className="text-sm font-bold text-gray-800">{prize.name}</span>
                </div>
                
                {prize.winnerNumber ? (
                  <div className="flex items-center gap-2">
                     <span className="text-xl font-black text-green-700 tracking-widest">{prize.winnerNumber}</span>
                     <button 
                       onClick={() => onEditWinner(prize.id, prize.winnerNumber)}
                       className="p-1.5 bg-white text-gray-400 hover:text-[#D4AF37] rounded-lg shadow-sm"
                     >
                       <Edit2 size={14} />
                     </button>
                  </div>
                ) : (
                  <span className="text-xs text-gray-400 italic">Тодроогүй</span>
                )}
             </div>
           ))}
        </div>

        {/* ACTIONS */}
        <div className="grid grid-cols-2 gap-3 mt-auto">
          
          {/* Линк засах товч - Алтан загвартай */}
          <button 
            onClick={onEditLink}
            className={goldenButtonStyle}
          >
            <LinkIcon size={16} />
            {hasLink ? 'Линк засах' : 'Линк оруулах'}
          </button>

          {/* Stream үзэх - Улаан хэвээр үлдээсэн (Functionality purpose) эсвэл загварт тохируулж болно.
              Гэхдээ Live гэдэг утгаараа Улаан байх нь зүгээр. */}
          <a 
            href={hasLink ? lotto.liveLink : undefined} 
            target="_blank" 
            rel="noopener noreferrer"
            className={`col-span-1 py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm transition ${
              hasLink 
                ? 'bg-red-600 text-white hover:bg-red-700 shadow-sm cursor-pointer' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed pointer-events-none'
            }`}
            onClick={(e) => !hasLink && e.preventDefault()}
          >
            <PlayCircle size={16} />
            Stream үзэх
          </a>

          {allWinnersSelected ? (
             <button 
               onClick={onFinish}
               className="col-span-2 py-3 bg-green-600 text-white hover:bg-green-700 rounded-xl font-bold flex items-center justify-center gap-2 transition shadow-md"
             >
               <CheckCircle size={18} />
               Тохирлыг дуусгах (Архивлах)
             </button>
          ) : (
             // Азтан тодруулах товч - Алтан загвартай
             <button 
               onClick={onPickWinner}
               disabled={!isLiveReady} 
               className={`${goldenButtonFullStyle} ${!isLiveReady ? 'opacity-50 cursor-not-allowed grayscale' : 'cursor-pointer'}`}
             >
               <Trophy size={18} />
               Азтан тодруулах
             </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LivePage;