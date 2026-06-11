import React, { useState, useEffect } from 'react';
import { Search, Loader2, CheckCircle2, Circle, AlertTriangle, BadgeAlert, FileText, Send, User, ChevronRight, Check, Sparkles } from 'lucide-react';
import { RepairTicket } from '../types';

interface TicketTrackerProps {
  searchTicketId: string;
  setSearchTicketId: (id: string) => void;
  tickets: RepairTicket[];
  onUpdateTicket: (updated: RepairTicket) => void;
}

export default function TicketTracker({ 
  searchTicketId, 
  setSearchTicketId, 
  tickets,
  onUpdateTicket
}: TicketTrackerProps) {
  
  const [searchInput, setSearchInput] = useState('');
  const [currentTicket, setCurrentTicket] = useState<RepairTicket | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [successAnimation, setSuccessAnimation] = useState(false);

  // Synced state with prop searchTicketId (for quick searches from Home tab)
  useEffect(() => {
    if (searchTicketId) {
      setSearchInput(searchTicketId);
      handleTrack(searchTicketId);
    }
  }, [searchTicketId, tickets]);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    setSearchTicketId(searchInput.toUpperCase().trim());
    handleTrack(searchInput.toUpperCase().trim());
  };

  const handleTrack = (id: string) => {
    setIsSearching(true);
    setErrorMessage('');
    
    // Simulate slight network delay of 350ms for realistic tech feel
    setTimeout(() => {
      const ticket = tickets.find(t => t.id === id);
      if (ticket) {
        setCurrentTicket(ticket);
        setErrorMessage('');
      } else {
        setCurrentTicket(null);
        setErrorMessage(`Bilet bulunamadı! Lütfen kodu doğru girdiğinizden emin olun (Örn: TS-1004). Yeni oluşturduğunuz randevunun bilet ID'si ile sorgulamayı deneyin.`);
      }
      setIsSearching(false);
    }, 450);
  };

  // Live Button actions inside Ticket
  const handleApproveQuote = () => {
    if (!currentTicket) return;
    
    // Animate transition
    setSuccessAnimation(true);
    
    setTimeout(() => {
      const today = new Date();
      const dateStr = today.toLocaleDateString('tr-TR');
      
      const updated: RepairTicket = {
        ...currentTicket,
        costApproved: true,
        status: 'repairing',
        currentStep: 2, // step 2 = Onarımda
        notes: [
          ...currentTicket.notes,
          `✓ ${dateStr} ${today.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })} - Müşteri müşteri portalından ${currentTicket.estimatedCost} TL onarım ücretini onayladı.`,
          `[Sistem]: ${dateStr} - Laboratuvar teknisyeni onarım çalışmasına başladı.`
        ]
      };
      
      onUpdateTicket(updated);
      setCurrentTicket(updated);
      setSuccessAnimation(false);
    }, 600);
  };

  const handleDeclineQuote = () => {
    if (!currentTicket) return;
    if (window.confirm('Bu onarım işlemini reddetmek ve cihazınızı iade almak istediğinize emin misiniz?')) {
      const today = new Date();
      const dateStr = today.toLocaleDateString('tr-TR');
      
      const updated: RepairTicket = {
        ...currentTicket,
        status: 'ready', // ready to be picked up unfixed
        currentStep: 4, // ready
        notes: [
          ...currentTicket.notes,
          `✗ ${dateStr} - Müşteri tamir ücretini REDDETTİ. Cihaz toplandı ve iade teslimi için hazırlandı. Herhangi bir tamir ücreti tahsil edilmeyecektir.`
        ]
      };
      onUpdateTicket(updated);
      setCurrentTicket(updated);
    }
  };

  // Rendering Helper: Status translations
  const statusTexts = {
    received: 'Cihaz Kabul Edildi',
    diagnosed: 'Arıza Tespit Edildi',
    repairing: 'Onarım Aşamasında',
    testing: 'Kalite Testlerinde',
    ready: 'Teslime Hazır',
    delivered: 'Müşteriye Teslim Edildi'
  };

  const statusColors = {
    received: 'bg-blue-50 text-blue-600 border-blue-200',
    diagnosed: 'bg-amber-50 text-amber-600 border-amber-200',
    repairing: 'bg-purple-50 text-purple-600 border-purple-200',
    testing: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    ready: 'bg-emerald-50 text-emerald-600 border-emerald-205 shadow-sm shadow-emerald-500/5',
    delivered: 'bg-slate-100 text-slate-600 border-slate-200'
  };

  // Timeline Steps Configuration
  const steps = [
    { title: 'Kabul Alındı', desc: 'Cihaz teslim alındı ve kuyruk sırasına eklendi.' },
    { title: 'Arıza Tespiti', desc: 'Teknisyenler bileşenleri ve voltaj değerlerini inceliyor.' },
    { title: 'Onarımda', desc: 'Bileşen tamiri veya parça değişimi uygulanıyor.' },
    { title: 'Kararlılık Testi', desc: 'Sıcaklık ve stres testleri üzerinden teftiş ediliyor.' },
    { title: 'Teslime Hazır', desc: 'Cihazınız başarıyla onarıldı, teslim alabilirsiniz!' }
  ];

  return (
    <div className="py-16 px-4 bg-slate-50 text-slate-850 min-h-[600px] select-none">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">CANLI ARIZA SORGULAMA</span>
          <h2 className="text-3xl font-extrabold tracking-tight mt-1 mb-3 text-slate-900">Servis Süreci Takip Paneli</h2>
          <p className="text-slate-500 text-sm">
            Size temin edilen bilet numarasını (Örn: <span className="font-mono text-blue-600 font-bold">TS-1004</span>) yazarak cihazınızın tamirat aşamalarını anlık olarak sorgulayın.
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm shadow-slate-100 mb-8">
          <form onSubmit={handleTrackSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Bilet ID girin... Örn: TS-1004, TS-1005"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-2xl pl-12 pr-4 py-4 text-sm focus:outline-none font-mono text-blue-600 uppercase tracking-widest placeholder-slate-400"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="tech-gradient disabled:opacity-50 font-bold text-white px-8 py-3.5 rounded-2xl text-sm transition-all shadow-md shadow-blue-500/15 flex items-center justify-center gap-2 cursor-pointer active:scale-95 shrink-0"
            >
              {isSearching ? (
                <>
                  <Loader2 className="animate-spin" size={16} /> Sorgulanıyor...
                </>
              ) : (
                'Canlı Sorgula'
              )}
            </button>
          </form>

          {/* Quick Shortcuts helpful for visual programming instructor */}
          <div className="mt-4 flex flex-wrap items-center gap-2 pt-2 border-t border-slate-150 text-xs text-slate-500">
            <span className="font-mono text-[10px] uppercase tracking-wider font-semibold text-slate-400">Hazır Demo Cihazlar:</span>
            <button
              onClick={() => { setSearchInput('TS-1004'); handleTrack('TS-1004'); }}
              className="px-2.5 py-1 text-xs rounded-lg bg-slate-55 hover:bg-slate-100 hover:text-blue-600 border border-slate-200 transition font-mono cursor-pointer"
            >
              TS-1004 (Onay Bekliyor)
            </button>
            <button
              onClick={() => { setSearchInput('TS-1005'); handleTrack('TS-1005'); }}
              className="px-2.5 py-1 text-xs rounded-lg bg-slate-55 hover:bg-slate-100 hover:text-blue-600 border border-slate-200 transition font-mono cursor-pointer"
            >
              TS-1005 (Onarımda)
            </button>
            <button
              onClick={() => { setSearchInput('TS-1006'); handleTrack('TS-1006'); }}
              className="px-2.5 py-1 text-xs rounded-lg bg-slate-55 hover:bg-slate-100 hover:text-blue-600 border border-slate-200 transition font-mono cursor-pointer"
            >
              TS-1006 (Hazır)
            </button>
          </div>
        </div>

        {errorMessage && (
          <div className="p-4 bg-rose-50 text-rose-600 border border-rose-200 rounded-2xl flex items-start gap-3 text-sm">
            <AlertTriangle className="shrink-0 text-rose-500 mt-0.5" size={18} />
            <p>{errorMessage}</p>
          </div>
        )}

        {/* Selected Ticket details */}
        {currentTicket && (
          <div className="space-y-6">
            
            {/* Ticket Header Metadata Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-205 shadow-md shadow-slate-100/50 relative overflow-hidden flex flex-col md:flex-row justify-between gap-6">
              
              {/* Glow badge overlay */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl"></div>

              <div>
                <div className="flex flex-wrap items-center gap-3 mb-2.5">
                  <span className="text-xl sm:text-2xl font-black font-mono tracking-widest text-blue-600">
                    {currentTicket.id}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[currentTicket.status]}`}>
                    {statusTexts[currentTicket.status]}
                  </span>
                  {currentTicket.serviceType && (
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
                      currentTicket.serviceType === 'corporate'
                        ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}>
                      {currentTicket.serviceType === 'corporate' ? 'Kurumsal SLA Hizmeti' : 'Bireysel Hizmet'}
                    </span>
                  )}
                </div>
                
                <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <User size={16} className="text-slate-400" />
                  {currentTicket.customerName}
                </h4>

                <p className="text-xs text-slate-500 mt-1">
                  Kayıt Tarihi: <span className="text-slate-700 font-medium">{currentTicket.createdAt}</span> | Cihaz: <span className="text-slate-800 font-bold font-mono">{currentTicket.deviceName}</span>
                </p>

                <div className="mt-4 p-4.5 bg-slate-50 rounded-2xl border border-slate-150 leading-relaxed text-sm text-slate-650">
                  <span className="text-[10px] font-mono uppercase tracking-wider block text-slate-400 font-bold mb-1">Müşteri Şikayeti:</span>
                  "{currentTicket.issueDescription}"
                </div>
              </div>

              {/* Price / Invoice Section */}
              <div className="md:text-right flex flex-col md:justify-between items-start md:items-end shrink-0 md:pl-6 md:border-l border-slate-150">
                <div className="w-full">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block">Hesaplanan Tutar</span>
                  <div className="text-3xl font-black font-mono text-slate-900 mt-1">
                    {currentTicket.estimatedCost} <span className="text-sm font-bold text-slate-500">TL</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1 md:justify-end text-xs">
                    {currentTicket.costApproved ? (
                      <span className="text-emerald-600 flex items-center gap-1 font-semibold">
                        <CheckCircle2 size={13} /> Tutar Onaylandı
                      </span>
                    ) : (
                      <span className="text-amber-600 flex items-center gap-1 font-semibold animate-pulse">
                        <BadgeAlert size={13} /> Fiyat Onayı Bekliyor!
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 md:mt-0 font-semibold text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-200 w-full md:w-auto text-center md:text-right">
                  Garanti Sorumlusu: <span className="text-slate-800 font-bold">Gökhan Başteknisyen</span>
                </div>
              </div>

            </div>

            {/* Stepper (The Progress Timeline UI) */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-205 shadow-md shadow-slate-100/50 overflow-x-auto">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block mb-6">Canlı İşlem Aşamaları</span>
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center min-w-[600px] gap-2 py-4 relative">
                
                {/* Horizontal progress bar in back */}
                <div className="absolute left-[30px] right-[30px] top-[40px] h-[3px] bg-slate-150 hidden sm:block pointer-events-none">
                  {/* Active segment slider indicator */}
                  <div 
                    className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-500" 
                    style={{ width: `${(currentTicket.currentStep / 4) * 105}%` }}
                  />
                </div>

                {steps.map((step, idx) => {
                  const isDone = currentTicket.currentStep > idx;
                  const isCurrent = currentTicket.currentStep === idx;
                  
                  return (
                    <div key={idx} className="flex sm:flex-col items-center sm:text-center flex-1 relative z-10 gap-3 sm:gap-0">
                      
                      {/* Step Indicator Ball */}
                      <div className="sm:mb-3.5">
                        {isDone ? (
                          <div className="w-[32px] h-[32px] sm:w-[38px] sm:h-[38px] rounded-full tech-gradient border-2 border-white flex items-center justify-center text-white shadow-sm shadow-blue-500/10">
                            <Check className="text-white w-4.5 h-4.5" strokeWidth={3} />
                          </div>
                        ) : isCurrent ? (
                          <div className="w-[32px] h-[32px] sm:w-[38px] sm:h-[38px] rounded-full bg-white border-2 border-blue-500 flex items-center justify-center text-blue-600 scale-105 shadow-md shadow-blue-500/10 animate-pulse">
                            <Sparkles className="w-4 h-4" />
                          </div>
                        ) : (
                          <div className="w-[32px] h-[32px] sm:w-[38px] sm:h-[38px] rounded-full bg-slate-50 border-2 border-slate-200 flex items-center justify-center text-slate-400">
                            <span className="text-xs font-mono font-bold">{idx + 1}</span>
                          </div>
                        )}
                      </div>

                      {/* Title & Desc */}
                      <div className="text-left sm:text-center">
                        <h5 className={`text-xs font-bold ${
                          isCurrent ? 'text-blue-600 font-extrabold' : isDone ? 'text-slate-800' : 'text-slate-400'
                        }`}>
                          {step.title}
                        </h5>
                        <p className="text-[10px] text-slate-500 max-w-[150px] leading-relaxed hidden md:block mt-1">
                          {step.desc}
                        </p>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Cost Approval Panel (THE HIGH VALUE EYE CANDY) */}
            {currentTicket.status === 'diagnosed' && !currentTicket.costApproved && (
              <div 
                className={`bg-gradient-to-r from-amber-50 to-orange-50/70 p-6 sm:p-8 rounded-3xl border-2 border-amber-200 shadow-md relative overflow-hidden transition-all duration-300 ${
                  successAnimation ? 'opacity-80 scale-[0.98]' : ''
                }`}
                id="interactive-approval-card"
              >
                {/* Visual pulse glow */}
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl"></div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700 border border-amber-200 uppercase tracking-widest animate-pulse">
                      MÜŞTERİ ONAY EKRANI
                    </span>
                    <h3 className="text-lg font-bold flex items-center gap-2 text-slate-900">
                      Cihazınız İçin Tamir Onayı Verin
                    </h3>
                    <p className="text-xs text-slate-600 leading-normal max-w-xl">
                      Cihazınızın arıza tespit işlemi bitmiştir. Kurumuş termal macunlar, kısa devreler ve toz blokları listelenmiştir. Cihazınızı hayata döndürecek bu onarım paketini ve fiyat teklifini onaylıyor musunuz? Onaylarsanız işleme hemen başlanacaktır.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row w-full md:w-auto gap-2.5 shrink-0">
                    <button
                      onClick={handleApproveQuote}
                      disabled={successAnimation}
                      className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 font-bold px-6 py-3.5 rounded-2xl text-xs sm:text-sm shadow-xl shadow-emerald-500/10 active:scale-95 transition flex items-center justify-center gap-1.5 cursor-pointer text-white"
                    >
                      {successAnimation ? 'Yükleniyor...' : 'Kabul Ediyorum (Onar)'}
                    </button>
                    <button
                      onClick={handleDeclineQuote}
                      disabled={successAnimation}
                      className="flex-1 bg-white hover:bg-slate-50 text-rose-600 font-bold px-6 py-3.5 rounded-2xl text-xs sm:text-sm border border-rose-200 hover:border-rose-300 active:scale-95 transition flex items-center justify-center cursor-pointer"
                    >
                      Reddet (İade Et)
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Note logs console */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block mb-4 flex items-center gap-1">
                <FileText size={12} className="text-blue-600" />
                Teknisyen İşlem ve Atölye Günlükleri (Log)
              </span>
              
              <div className="font-mono text-xs text-slate-600 bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3 max-h-[250px] overflow-y-auto leading-relaxed">
                {currentTicket.notes.map((note, index) => (
                  <div key={index} className="flex gap-2.5 items-start pl-1 border-l-2 border-slate-200">
                    <span className="text-[10px] shrink-0 text-slate-400">▶</span>
                    <span className={note.startsWith('✓') ? "text-emerald-600 font-medium" : note.startsWith('✗') ? "text-rose-600 font-medium" : "text-slate-600"}>
                      {note}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
