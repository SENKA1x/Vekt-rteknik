import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PhoneCall, Check, AlertCircle, Clock, Trash2, Calendar, Smartphone, Smile } from 'lucide-react';

interface CallbackRequest {
  id: string;
  fullName: string;
  phone: string;
  deviceInfo: string;
  preferredTime: string;
  issue: string;
  status: 'pending' | 'scheduled' | 'completed';
  createdAt: string;
  customerType?: 'individual' | 'corporate';
}

export default function CallbackForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [deviceInfo, setDeviceInfo] = useState('');
  const [preferredTime, setPreferredTime] = useState('09:00 - 12:00');
  const [issue, setIssue] = useState('');
  const [customerType, setCustomerType] = useState<'individual' | 'corporate'>('individual');
  
  // Validation and status triggers
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  // Active callback requests persisted in localStorage
  const [requests, setRequests] = useState<CallbackRequest[]>(() => {
    const saved = localStorage.getItem('vektor_callback_requests');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('vektor_callback_requests', JSON.stringify(requests));
  }, [requests]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim()) {
      setFormError('Lütfen adınızı ve soyadınızı belirtin.');
      return;
    }
    
    const normalizedPhone = phone.replace(/\D/g, '');
    if (normalizedPhone.length < 10) {
      setFormError('Lütfen geçerli bir telefon numarası giriniz (örn: 05xx xxx xx xx).');
      return;
    }

    if (!deviceInfo.trim()) {
      setFormError('Hangi bilişim donanımı için aranmak istediğinizi yazın (örn: Şirket Sunucusu, Dell İş İstasyonu).');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newRequest: CallbackRequest = {
        id: `CB-${Math.floor(1000 + Math.random() * 9000)}`,
        fullName: fullName.trim(),
        phone: phone.trim(),
        deviceInfo: deviceInfo.trim(),
        preferredTime,
        issue: issue.trim() || 'Genel sistem kontrolü ve teknik arıza tespiti talebi.',
        status: 'pending',
        createdAt: new Date().toLocaleDateString('tr-TR') + ' - ' + new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        customerType
      };

      setRequests(prev => [newRequest, ...prev]);
      setIsSubmitting(false);
      setSuccessMsg(true);

      setFullName('');
      setPhone('');
      setDeviceInfo('');
      setIssue('');
      setCustomerType('individual');
      
      setTimeout(() => setSuccessMsg(false), 8000);
    }, 1000);
  };

  const handleDeleteRequest = (id: string) => {
    setRequests(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="py-16 px-4 bg-slate-50 text-slate-800 min-h-[600px] transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        
        {/* Page Titles */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest font-mono">GERİ ARAMA PLANLAMASI</span>
          <h2 className="text-3xl font-extrabold tracking-tight mt-1 mb-3 text-slate-900">Kurumsal İrtibat Formu</h2>
          <p className="text-slate-500 text-sm">
            Bilişim donanımlarınızın teknik detaylarını teknik personelimizle görüşmek için formu doldurabilirsiniz. Edirne Talatpaşa merkez adresimizdeki bilişim departmanımız seçtiğiniz saat diliminde şirketinizle irtibat sağlayacaktır.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Form Area */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl"></div>

              <h3 className="text-base font-bold text-slate-900 mb-6 flex items-center gap-2">
                <PhoneCall size={18} className="text-indigo-600" />
                İletişim ve Destek Talebi Oluştur
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {formError && (
                  <div className="p-4 bg-rose-50 text-rose-600 border border-rose-200 rounded-2xl flex items-center gap-2.5 text-xs font-medium">
                    <AlertCircle size={16} className="text-rose-500 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <AnimatePresence>
                  {successMsg && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-2xl space-y-1.5"
                    >
                      <div className="flex items-center gap-2 font-bold text-xs">
                        <Check size={16} className="text-emerald-600" />
                        Talebiniz Başarıyla Alındı!
                      </div>
                      <p className="text-[11px] leading-relaxed opacity-90 pl-6">
                        Bilgileriniz teknik destek ve entegrasyon departmanımıza atanmıştır. Tercih ettiğiniz zaman diliminde kurumsal sistem mühendisimiz şirketinizle iletişime geçecektir.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Subtle Distinction: Customer Type Segmented Switch */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    İletişim Türü
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      id="callback-individual"
                      onClick={() => setCustomerType('individual')}
                      className={`py-3 px-4 rounded-xl border text-xs font-bold transition-all duration-200 cursor-pointer ${
                        customerType === 'individual'
                          ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 ring-2 ring-indigo-600/10'
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-slate-50'
                      }`}
                    >
                      Bireysel Destek
                    </button>
                    <button
                      type="button"
                      id="callback-corporate"
                      onClick={() => setCustomerType('corporate')}
                      className={`py-3 px-4 rounded-xl border text-xs font-bold transition-all duration-200 cursor-pointer ${
                        customerType === 'corporate'
                          ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 ring-2 ring-indigo-600/10'
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-slate-50'
                      }`}
                    >
                      Kurumsal SLA
                    </button>
                  </div>
                </div>

                {/* Full name input */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    {customerType === 'corporate' ? 'Adınız, Soyadınız ve Firma Bilgisi *' : 'Adınız ve Soyadınız *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={customerType === 'corporate' ? 'Örn: Ahmet Yılmaz - NetLog Lojistik Bilişim Sorumlusu' : 'Örn: Ahmet Yılmaz'}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-indigo-500 text-slate-900"
                  />
                </div>

                {/* Telephone input */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    İrtibat Telefon Numarası <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Smartphone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <input
                      type="tel"
                      required
                      placeholder="05xx xxx xx xx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-indigo-500 text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Brand & Model */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                      Sistem / Marka / Model <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Örn: Dell PowerEdge Sunucu"
                      value={deviceInfo}
                      onChange={(e) => setDeviceInfo(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-indigo-500 text-slate-900"
                    />
                  </div>

                  {/* Preffered time */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                      Geri Dönüş Saat Dilimi
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-indigo-500 text-slate-900 appearance-none cursor-pointer"
                      >
                        <option value="09:00 - 12:00">Mesai Başlangıcı (09:00 - 12:00)</option>
                        <option value="12:00 - 15:00">Öğle Aralığı (12:00 - 15:00)</option>
                        <option value="15:00 - 18:00">Mesai Sonu Öncesi (15:00 - 18:00)</option>
                        <option value="18:00 - 20:00">Planlama Dışı Saatler (18:00 - 20:00)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Brief issue description */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Hizmet / Arıza / Entegrasyon Detayı
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Talep ettiğiniz hizmeti kısaca özetleyin (Örn: Sanallaştırma desteği, veri kurtarma ihtiyacı, RAID kontrolcü arızası...)"
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-indigo-500 text-slate-900 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 disabled:opacity-55 text-white font-bold py-3.5 px-6 rounded-xl text-xs transition duration-300 shadow-md shadow-indigo-500/10 active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Talebiniz kaydediliyor...
                    </>
                  ) : (
                    <>
                      <PhoneCall size={14} /> İletişim Planlaması Başlat (Ücretsiz)
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Side Informational Help Desk */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Call Center Info Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h4 className="text-xs font-bold text-slate-900 font-mono uppercase tracking-widest text-indigo-600 flex items-center gap-1.5">
                <Calendar size={13} /> Geri Dönüş Kurallarımız
              </h4>
              <p className="text-xs text-slate-500 leading-normal">
                Faaliyetlerimizde kesintisiz iş sürekliliğini hedefleyerek, çağrılarınıza yetkin sistem mühendislerimizle dönüş yapmaktayız.
              </p>
              <div className="space-y-3 font-medium text-[11px]">
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-500 shrink-0" />
                  <span>En geç 45 dakika içinde teknik geri arama</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-500 shrink-0" />
                  <span>Sistem mimarlarımız ile doğrudan teknik analiz</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-500 shrink-0" />
                  <span>B2B kriterlerinde resmi fiyat teklifi</span>
                </div>
              </div>
            </div>

            {/* Active user requests queue */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-xs font-bold text-slate-900 font-mono uppercase tracking-wider text-slate-400">
                  Aktif Talepleriniz ({requests.length})
                </h4>
                {requests.length > 0 && (
                  <span className="text-[9px] bg-indigo-50 text-indigo-600 border border-indigo-100 px-1.5 py-0.5 rounded font-bold font-mono">
                    CANLI PLANLAMA
                  </span>
                )}
              </div>

              {requests.length === 0 ? (
                <div className="text-center py-8 text-slate-400 border border-dashed border-slate-200 rounded-2xl">
                  <Smile size={24} className="mx-auto text-slate-300 mb-2" />
                  <p className="text-[11px]">Aktif iletişim talebiniz bulunmamaktadır.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                  {requests.map((r) => (
                    <div key={r.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl relative group hover:border-slate-300 transition-all">
                      
                      {/* Delete button */}
                      <button
                        onClick={() => handleDeleteRequest(r.id)}
                        className="absolute top-3 right-3 text-slate-400 hover:text-rose-500 p-1 rounded-md transition cursor-pointer"
                        title="Talebi İptal Et / Sil"
                      >
                        <Trash2 size={13} />
                      </button>

                      <div className="pr-6">
                        <div className="flex flex-wrap gap-1.5 items-center">
                          <span className="text-[11px] font-bold text-slate-900 font-mono">
                            {r.id}
                          </span>
                          <span className="inline-flex items-center text-[9px] bg-amber-50 text-amber-600 border border-amber-100 px-1 py-0.5 rounded font-bold uppercase">
                            Planlanıyor
                          </span>
                          {r.customerType && (
                            <span className={`inline-flex items-center text-[9px] px-1 py-0.5 rounded font-bold uppercase border ${
                              r.customerType === 'corporate'
                                ? 'bg-indigo-50 text-indigo-600 border-indigo-100'
                                : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                            }`}>
                              {r.customerType === 'corporate' ? 'Kurumsal' : 'Bireysel'}
                            </span>
                          )}
                        </div>

                        <div className="mt-2 space-y-1 text-[10px]">
                          <p className="text-slate-700 font-bold">
                            Temsilci: <span className="opacity-85 font-medium">{r.fullName}</span>
                          </p>
                          <p className="text-slate-600">
                            Sistem: <span className="font-mono">{r.deviceInfo}</span>
                          </p>
                          <p className="text-slate-500 flex items-center gap-1">
                            <Clock size={10} className="text-indigo-500" />
                            Saat Dilimi: {r.preferredTime}
                          </p>
                        </div>

                        <div className="mt-2.5 pt-2 border-t border-slate-200 text-[9px] text-slate-400 font-mono">
                          Kanal Kayıt: {r.createdAt}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
