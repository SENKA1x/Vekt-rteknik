import React, { useState, useEffect } from 'react';
import { Calendar, User, Phone, Laptop, AlertCircle, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { RepairTicket } from '../types';

interface BookingFormProps {
  bookingDraft: {
    deviceType: string;
    services: string[];
    totalCost: number;
    estimatedDays: string;
  } | null;
  clearBookingDraft: () => void;
  onAddTicket: (ticket: RepairTicket) => void;
  setActiveTab: (tab: string) => void;
  setSearchTicketId: (id: string) => void;
}

export default function BookingForm({
  bookingDraft,
  clearBookingDraft,
  onAddTicket,
  setActiveTab,
  setSearchTicketId
}: BookingFormProps) {
  
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deviceModel, setDeviceModel] = useState('');
  const [issueDescription, setIssueDescription] = useState('');
  const [serviceType, setServiceType] = useState<'individual' | 'corporate'>('individual');
  
  const [successTicketId, setSuccessTicketId] = useState<string | null>(null);
  const [validationError, setValidationError] = useState('');

  // Pre-fill fields if we have a draft from the estimator
  useEffect(() => {
    if (bookingDraft) {
      setDeviceModel(bookingDraft.deviceType);
      setIssueDescription(`[Hesaplayıcıdan Gelen Hizmetler: ${bookingDraft.services.join(', ')}] `);
    }
  }, [bookingDraft]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!customerName.trim()) {
      setValidationError('Lütfen Adınızı ve Soyadınızı girin.');
      return;
    }
    if (!phone.trim()) {
      setValidationError('Lütfen size ulaşabileceğimiz bir Telefon Numarası girin.');
      return;
    }
    if (!deviceModel.trim()) {
      setValidationError('Lütfen Cihaz Marka ve Model bilgisini girin.');
      return;
    }
    if (!issueDescription.trim() || issueDescription.trim().length < 8) {
      setValidationError('Lütfen arıza veya bakım şikayetini açıklayan kısa bir bilgi yazın (en az 8 karakter).');
      return;
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newBiletId = `TS-${randomSuffix}`;

    const today = new Date();
    const dateStr = today.toLocaleDateString('tr-TR');

    const estimatedCost = bookingDraft ? bookingDraft.totalCost : 600;

    const newTicket: RepairTicket = {
      id: newBiletId,
      customerName: customerName.trim(),
      deviceName: deviceModel.trim(),
      deviceType: bookingDraft ? 'laptop' : 'desktop',
      issueDescription: issueDescription.trim(),
      status: 'received',
      currentStep: 0,
      estimatedCost: estimatedCost,
      costApproved: !!bookingDraft,
      createdAt: dateStr,
      serviceType: serviceType,
      notes: [
        `Süreç Basamağı [Servis Kabul]: ${dateStr} ${today.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })} - Sistem kaydı oluşturuldu, cihaz sıraya eklendi.`,
        bookingDraft 
          ? `Maliyet Basamağı: ${dateStr} - Seçilen paket fiyatı (${bookingDraft.totalCost} TL) ${serviceType === 'corporate' ? 'şirket yetkilisi' : 'müşteri'} tarafından rezerve edildi.` 
          : `Maliyet Basamağı: ${dateStr} - Ön inceleme bittikten sonra fiyat teklifi ${serviceType === 'corporate' ? 'firmaya SLA kapsamında' : 'kendinize doğrudan'} iletilecektir.`
      ]
    };

    onAddTicket(newTicket);
    setSuccessTicketId(newBiletId);
    clearBookingDraft();
  };

  const handleModalCloseAndTrack = () => {
    if (!successTicketId) return;
    setSearchTicketId(successTicketId);
    setActiveTab('tracker');
    setSuccessTicketId(null);
    setCustomerName('');
    setPhone('');
    setDeviceModel('');
    setIssueDescription('');
    setServiceType('individual');
  };

  return (
    <div className="py-16 px-4 bg-slate-50 text-slate-800 min-h-[600px] relative transition-colors duration-300">
      <div className="max-w-3xl mx-auto">
        
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest font-mono">KAYIT OLUŞTURMA</span>
          <h2 className="text-3xl font-extrabold tracking-tight mt-1 mb-3 text-slate-900">Teknik Servis Randevusu</h2>
          <p className="text-slate-500 text-sm">
            Ön kayıt formu üzerinden cihazınızı sisteme kaydedebilir ve beklemeden servis sırası kazanabilirsiniz.
          </p>
        </div>

        {bookingDraft && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-5 rounded-2xl mb-8 flex items-start gap-3.5 shadow-sm">
            <ShieldCheck size={20} className="text-blue-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-slate-700">
              <span className="text-blue-700 font-extrabold block mb-1">Hesaplayıcı Teklifi Aktarıldı</span>
              Seçtiğiniz donanım senkronizasyonu tamamlandı. Hesaplanan tutar: <span className="font-bold text-slate-900 bg-blue-100/60 px-2 py-0.5 rounded font-mono">{bookingDraft.totalCost} TL</span>, Tahmini Tamamlama: <span className="font-bold text-indigo-700">{bookingDraft.estimatedDays}</span>.
              <button 
                onClick={clearBookingDraft}
                className="block mt-2 font-mono text-[10px] text-rose-600 underline hover:text-rose-700 uppercase tracking-wider cursor-pointer"
              >
                [Ön hesaplama tekliflerini iptal et ve sıfırla]
              </button>
            </div>
          </div>
        )}

        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {validationError && (
              <div className="p-4 bg-rose-50 border border-rose-200 text-rose-600 text-xs sm:text-sm rounded-xl flex items-center gap-2">
                <AlertCircle size={16} className="text-rose-500 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* Subtle Distinction: Service Type Segmented Switch */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block font-mono">
                Başvuru Türü / Müşteri Tipi
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  id="choice-individual"
                  onClick={() => setServiceType('individual')}
                  className={`p-4 rounded-xl border text-left transition-all duration-250 cursor-pointer ${
                    serviceType === 'individual'
                      ? 'border-blue-500 bg-blue-50/50 text-blue-900 ring-2 ring-blue-500/10'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                  }`}
                >
                  <div className="font-bold text-xs sm:text-sm">Bireysel Başvuru</div>
                  <div className="text-[10px] opacity-80 mt-0.5">Şahsi bilgisayar, taşınabilir cihaz ve oyun sistemleri</div>
                </button>

                <button
                  type="button"
                  id="choice-corporate"
                  onClick={() => setServiceType('corporate')}
                  className={`p-4 rounded-xl border text-left transition-all duration-250 cursor-pointer ${
                    serviceType === 'corporate'
                      ? 'border-indigo-500 bg-indigo-50/50 text-indigo-900 ring-2 ring-indigo-500/10'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                  }`}
                >
                  <div className="font-bold text-xs sm:text-sm">Kurumsal Başvuru</div>
                  <div className="text-[10px] opacity-80 mt-0.5">Şirket envanteri, sunucu, iş istasyonu ve SLA destek talepleri</div>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Ad Soyad */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block font-mono">
                  {serviceType === 'corporate' ? 'Firma Ünvanı ve Kontak Kişi *' : 'Müşteri Adı ve Soyadı *'}
                </label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder={serviceType === 'corporate' ? 'Örn: Teknoloji LTD - Ahmet Yılmaz' : 'Örn: Ahmet Yılmaz'}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 placeholder-slate-400 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Telefon */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block font-mono">
                  İrtibat Telefon Numarası *
                </label>
                <div className="relative">
                  <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    required
                    placeholder="Örn: 0532 ..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 placeholder-slate-400 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Cihaz Marka Model */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block font-mono">
                Cihaz Marka ve Modeli *
              </label>
              <div className="relative">
                <Laptop size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="Örn: Dell Latitude 5420, Asus ExpertBook, HP ProLiant Sunucu"
                  value={deviceModel}
                  onChange={(e) => setDeviceModel(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 placeholder-slate-400 focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Arıza Açıklaması */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block font-mono flex justify-between items-center">
                <span>Arıza Detayı ve Şikayet Açıklaması *</span>
                <span className="text-[10px] text-slate-400 normal-case font-normal">*En az 8 harf*</span>
              </label>
              <textarea
                required
                rows={4}
                placeholder="Örn: Sunucu güç besleme ünitesi kararsız çalışıyor, RAID yapılandırması hata veriyor veya sistem aşırı ısınıyor."
                value={issueDescription}
                onChange={(e) => setIssueDescription(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 placeholder-slate-400 resize-none font-sans focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Visual Promises in Light Theme */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl grid grid-cols-3 gap-2 text-center text-[10px] text-slate-500 font-medium">
              <div>
                <span className="text-blue-600 block font-bold mb-0.5 uppercase tracking-wider">ÜCRETSİZ</span>
                Arıza Tespiti
              </div>
              <div className="border-x border-slate-200">
                <span className="text-indigo-600 block font-bold mb-0.5 uppercase tracking-wider">ÖNCELİKLİ</span>
                Giriş Hakkı
              </div>
              <div>
                <span className="text-purple-600 block font-bold mb-0.5 uppercase tracking-wider">6 AY</span>
                Parça Garantisi
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-4 rounded-xl text-xs sm:text-sm shadow-md shadow-blue-500/10 active:scale-98 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              Randevuyu Onayla ve Bilet Kodu Üret <ArrowRight size={16} />
            </button>

          </form>
        </div>

        {/* Success Modal in White/Light Theme */}
        {successTicketId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm px-4">
            <div 
              className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-2xl max-w-md w-full relative overflow-hidden text-center"
              id="booking-success-modal"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-28 bg-emerald-500/5 rounded-full blur-2xl"></div>

              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                <CheckCircle size={28} />
              </div>

              <h4 className="text-xl font-extrabold text-slate-900 mb-2">Randevunuz Başarıyla Kaydedildi</h4>
              <p className="text-xs text-slate-500 mb-6 font-medium">
                Cihazınız başarıyla teknik servis veritabanımıza işlenerek sıraya dâhil edilmiştir.
              </p>

              {/* Receipt Plate */}
              <div className="bg-slate-50 py-4 px-6 rounded-2xl border border-slate-200 mb-6 font-mono">
                <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold">LİVE ARIZA SORGULAMA KODUNUZ</span>
                <span className="text-2xl font-black text-blue-600 tracking-wider inline-block mt-1">
                  {successTicketId}
                </span>
                <p className="text-[10px] text-slate-500 mt-2">
                  *Bu bilet kodunu kaydedin veya kopyalayın. Takip ekranında onarım aşamasını anlık görebilirsiniz.*
                </p>
              </div>

              <button
                onClick={handleModalCloseAndTrack}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm transition shadow-lg shadow-blue-500/20 active:scale-95 cursor-pointer"
              >
                Cihazı Takip Sisteminde İzle <ArrowRight size={14} className="inline ml-1" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
