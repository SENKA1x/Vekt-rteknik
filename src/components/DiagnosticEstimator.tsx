import React, { useState, useEffect } from 'react';
import { Sliders, CheckSquare, Percent, Zap, Clock, ShieldCheck, ChevronRight } from 'lucide-react';

interface DiagnosticEstimatorProps {
  preselectedServiceId: string | null;
  setPreselectedServiceId: (id: string | null) => void;
  setActiveTab: (tab: string) => void;
  setBookingDraft: (draft: {
    deviceType: string;
    services: string[];
    totalCost: number;
    estimatedDays: string;
  }) => void;
}

export default function DiagnosticEstimator({ 
  preselectedServiceId, 
  setPreselectedServiceId, 
  setActiveTab,
  setBookingDraft
}: DiagnosticEstimatorProps) {
  
  const [deviceType, setDeviceType] = useState('laptop');
  const [selectedServices, setSelectedServices] = useState<string[]>([
   's2' // thermal maintenance default
  ]);
  const [hardwareAddons, setHardwareAddons] = useState<string[]>([]);
  const [isExpress, setIsExpress] = useState(false);
  const [isTeacherDiscount, setIsTeacherDiscount] = useState(false);

  // Bridging
  useEffect(() => {
    if (preselectedServiceId) {
      if (!selectedServices.includes(preselectedServiceId)) {
        setSelectedServices([preselectedServiceId]);
      }
      if (preselectedServiceId === 's1') setDeviceType('laptop');
      setPreselectedServiceId(null);
    }
  }, [preselectedServiceId]);

  const serviceOptions = [
    { id: 's1', name: 'Anakart / Güç Entegresi Onarımı', price: 1800, baseDays: 3 },
    { id: 's2', name: 'Termal Macun & Fan Temizliği', price: 500, baseDays: 1 },
    { id: 's3', name: 'Sıvı Teması Kimyasal Banyo Temizliği', price: 1500, baseDays: 2 },
    { id: 's4', name: 'SSD / RAM Donanım Yükseltme İşçiliği', price: 400, baseDays: 1 },
    { id: 's5', name: 'Windows / macOS Kararlı Yazılım Kurulumu', price: 600, baseDays: 1 },
    { id: 's6', name: 'Veri Kurtarma Laboratuvar İşlemi', price: 1200, baseDays: 4 },
  ];

  const hardwareOptions = [
    { id: 'h1', name: 'Yedek Parça: 512GB NVMe M.2 Ultra Hızlı SSD', price: 1200 },
    { id: 'h2', name: 'Yedek Parça: 16GB DDR4 Ram Modülü', price: 800 },
    { id: 'h3', name: 'Yedek Parça: 1TB Harici Taşınabilir Disk', price: 1600 },
    { id: 'h4', name: 'Yedek Parça: Laptop Orijinal Batarya Seti', price: 1400 },
  ];

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter(s => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const toggleHardware = (id: string) => {
    if (hardwareAddons.includes(id)) {
      setHardwareAddons(hardwareAddons.filter(h => h !== id));
    } else {
      setHardwareAddons([...hardwareAddons, id]);
    }
  };

  let subtotal = 0;
  let maxDays = 1;

  serviceOptions.forEach(opt => {
    if (selectedServices.includes(opt.id)) {
      subtotal += opt.price;
      if (opt.baseDays > maxDays) maxDays = opt.baseDays;
    }
  });

  let deviceMultiplier = 1.0;
  let deviceNameTurkish = 'Masaüstü ve Dizüstü Cihaz';
  if (deviceType === 'mac') {
    deviceMultiplier = 1.25;
    deviceNameTurkish = 'Apple MacBook / iMac';
  } else if (deviceType === 'laptop') {
    deviceMultiplier = 1.1;
    deviceNameTurkish = 'Dizüstü (Laptop) Bilgisayar';
  } else if (deviceType === 'console') {
    deviceMultiplier = 1.15;
    deviceNameTurkish = 'Oyun Konsolu (PS5/Xbox)';
  } else {
    deviceNameTurkish = 'Masaüstü Oyuncu/Ofis PC';
  }

  subtotal = Math.round(subtotal * deviceMultiplier);

  hardwareOptions.forEach(opt => {
    if (hardwareAddons.includes(opt.id)) {
      subtotal += opt.price;
    }
  });

  if (isExpress) {
    subtotal += 500;
    maxDays = Math.max(1, Math.round(maxDays / 2));
  }

  const discountAmount = isTeacherDiscount ? Math.round(subtotal * 0.1) : 0;
  const finalTotalCost = subtotal - discountAmount;

  const durationText = isExpress 
    ? 'Aynı Gün / 4-6 Saat İçinde Acil Teslimat' 
    : `${maxDays} İş Günü`;

  const handleBookingCarry = () => {
    const names: string[] = [];
    serviceOptions.forEach(o => {
      if (selectedServices.includes(o.id)) names.push(o.name);
    });
    hardwareOptions.forEach(o => {
      if (hardwareAddons.includes(o.id)) names.push(o.name);
    });
    if (names.length === 0) {
      alert('Lütfen en az bir adet onarım veya bakım hizmeti seçin.');
      return;
    }

    setBookingDraft({
      deviceType: deviceNameTurkish,
      services: names,
      totalCost: finalTotalCost,
      estimatedDays: durationText
    });

    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="py-16 px-4 bg-slate-50 text-slate-800 select-none transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">DİNAMİK FİYATLANDIRMA</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 mb-4 text-slate-900">Onarım Ücreti Hesaplayıcı</h2>
          <p className="text-slate-500 text-sm">
            Cihaz tipinizi ve gerekli teknik paketleri seçerek tahmini servis bedelini anında hesaplayın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Controls Panel */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-8">
            
            {/* Step 1: Device Selection */}
            <div>
              <label className="text-xs font-bold text-slate-500 block mb-3.5 uppercase tracking-wider font-mono">
                1. Sistem Kategorisini Belirleyin
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'desktop', label: 'Masaüstü (PC) Bilgisayar' },
                  { id: 'laptop', label: 'Dizüstü (Laptop) Bilgisayar' },
                  { id: 'mac', label: 'Apple Mac Sistemleri' },
                  { id: 'console', label: 'Oyun Konsolu & Diğer' }
                ].map(device => (
                  <button
                    key={device.id}
                    id={`device-btn-${device.id}`}
                    onClick={() => setDeviceType(device.id)}
                    className={`p-5 rounded-2xl border text-center font-bold transition-all duration-200 cursor-pointer text-xs flex flex-col items-center justify-center min-h-[90px] ${
                      deviceType === device.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-350 hover:bg-slate-50/50'
                    }`}
                  >
                    <span>{device.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Service Checklist */}
            <div>
              <label className="text-xs font-bold text-slate-500 block mb-3.5 uppercase tracking-wider font-mono">
                2. Gerekli Teknik Laboratuvar Hizmetleri
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {serviceOptions.map(service => {
                  const isChecked = selectedServices.includes(service.id);
                  return (
                    <div
                      key={service.id}
                      onClick={() => toggleService(service.id)}
                      className={`p-4 rounded-xl border cursor-pointer flex justify-between items-center select-none transition-all duration-200 ${
                        isChecked 
                          ? 'border-blue-500 bg-blue-50/40 text-slate-950' 
                          : 'border-slate-200 bg-white/50 text-slate-600 hover:border-slate-350 hover:text-slate-800'
                      }`}
                      id={`checkbox-service-${service.id}`}
                    >
                      <div className="flex items-center gap-3 pr-2">
                        <div className="shrink-0 text-blue-600">
                          {isChecked ? (
                            <CheckSquare size={18} className="fill-blue-500/10 text-blue-600" />
                          ) : (
                            <div className="w-4.5 h-4.5 rounded border border-slate-300 hover:border-slate-400" />
                          )}
                        </div>
                        <span className="text-xs sm:text-sm font-semibold">{service.name}</span>
                      </div>
                      <span className="text-xs font-mono font-bold shrink-0 text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        +{service.price} TL
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Hardware Addons */}
            <div>
              <label className="text-xs font-bold text-slate-500 block mb-3.5 uppercase tracking-wider font-mono">
                3. Gerekli Donanım ve Envanter Ekleme (Opsiyonel)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {hardwareOptions.map(hardware => {
                  const isChecked = hardwareAddons.includes(hardware.id);
                  return (
                    <div
                      key={hardware.id}
                      onClick={() => toggleHardware(hardware.id)}
                      className={`p-4 rounded-xl border cursor-pointer flex justify-between items-center select-none transition-all duration-200 ${
                        isChecked 
                          ? 'border-purple-500 bg-purple-50/40 text-slate-950' 
                          : 'border-slate-200 bg-white/50 text-slate-600 hover:border-slate-350 hover:text-slate-800'
                      }`}
                      id={`checkbox-hardware-${hardware.id}`}
                    >
                      <div className="flex items-center gap-3 pr-2">
                        <div className="shrink-0 text-purple-600">
                          {isChecked ? (
                            <CheckSquare size={18} className="fill-purple-500/10 text-purple-600" />
                          ) : (
                            <div className="w-4.5 h-4.5 rounded border border-slate-300 hover:border-slate-400" />
                          )}
                        </div>
                        <span className="text-xs sm:text-sm font-semibold">{hardware.name}</span>
                      </div>
                      <span className="text-xs font-mono font-bold shrink-0 text-purple-600 bg-purple-50 px-2 py-1 rounded">
                        +{hardware.price} TL
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Urgency & Discounts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              
              {/* Urgency */}
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-1.5">
                  <Zap size={15} className="text-amber-600" />
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono">SLA Reaksiyon Hızı</span>
                </div>
                <div className="flex items-center gap-3 mt-1 text-slate-500">
                  <button
                    type="button"
                    onClick={() => setIsExpress(false)}
                    className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold cursor-pointer active:scale-95 transition ${
                      !isExpress
                        ? 'bg-white border-slate-300 text-slate-800 font-bold'
                        : 'border-slate-200 bg-slate-100/50 hover:border-slate-300'
                    }`}
                  >
                    Standart SLA Hızı
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsExpress(true)}
                    className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold cursor-pointer active:scale-95 transition ${
                      isExpress
                        ? 'bg-amber-50 border-amber-300 text-amber-800'
                        : 'border-slate-200 bg-slate-100/50 hover:border-slate-300'
                    }`}
                  >
                    Express SLA (+500 TL)
                  </button>
                </div>
              </div>

              {/* Special Discount Box */}
              <div className="flex flex-col justify-center border-t sm:border-t-0 sm:border-l border-slate-200 pt-4 sm:pt-0 sm:pl-6">
                <div className="flex items-center gap-2 mb-1.5">
                  <Percent size={15} className="text-emerald-600" />
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono">Eğitim Projesi Teşviki</span>
                </div>
                <div 
                  onClick={() => setIsTeacherDiscount(!isTeacherDiscount)}
                  className={`p-2.5 rounded-xl border cursor-pointer flex items-center justify-between transition-colors select-none ${
                    isTeacherDiscount 
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold' 
                      : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                  }`}
                  id="teacher-discount-toggle"
                >
                  <div className="flex items-center gap-2">
                    <div className="shrink-0">
                      {isTeacherDiscount ? (
                        <CheckSquare size={16} className="text-emerald-600" />
                       ) : (
                        <div className="w-4 h-4 rounded border border-slate-300" />
                      )}
                    </div>
                    <span className="text-xs font-medium text-slate-700">Öğretmen / Öğrenciyim</span>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-sm shrink-0 uppercase">İndirim -%10</span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Floating Checkout Panel in Light/Slate Theme */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl sticky top-24 text-slate-800 transition-all">
            <h3 className="text-lg font-bold tracking-tight pb-4 border-b border-slate-100 mb-6 text-slate-900">Mali Özet Raporu</h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Sistem</span>
                <span className="text-slate-800 font-bold font-mono">{deviceNameTurkish}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Uzman Hizmetler</span>
                <span className="text-slate-800 font-mono font-bold">{selectedServices.length} Kalem</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Ek Donanımlar</span>
                <span className="text-slate-800 font-mono font-bold">{hardwareAddons.length} Parça</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Termin Reaksiyonu</span>
                <span className={isExpress ? "text-amber-600 font-bold" : "text-slate-600 font-semibold"}>
                  {isExpress ? "Express (Hızlı Müdahale)" : "Standart Süre"}
                </span>
              </div>

              {isTeacherDiscount && (
                <div className="flex justify-between items-center bg-emerald-50 p-2.5 rounded-xl border border-emerald-200 text-emerald-700">
                  <span className="font-medium">Akademik İndirim (%10)</span>
                  <span className="font-mono font-bold">-{discountAmount} TL</span>
                </div>
              )}

              <hr className="border-slate-100 my-4" />

              <div className="flex flex-col gap-1 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest block font-mono">TAHMİNİ TAMİR TERMINİ</span>
                <div className="flex items-center gap-1.5 text-xs text-indigo-700 font-bold">
                  <Clock size={14} />
                  {durationText}
                </div>
              </div>

              <div className="flex flex-col gap-1 bg-slate-50 p-3 rounded-2xl border border-slate-200 mt-2">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest block font-mono">TOPLAM SERVİS BEDELİ</span>
                <div className="text-3xl font-black font-mono tracking-tight text-slate-900 flex items-baseline gap-1">
                  {finalTotalCost} <span className="text-sm font-semibold text-slate-500">TL</span>
                </div>
                <span className="text-[10px] text-slate-500 leading-normal flex items-center gap-1 pl-0.5">
                  <ShieldCheck size={12} className="text-blue-600" /> Ön arıza tespiti fiyata dâhildir.
                </span>
              </div>

              <button
                onClick={handleBookingCarry}
                className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3.5 px-4 rounded-2xl text-sm shadow-md shadow-blue-500/10 active:scale-98 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                Bu Hesaplamayla Ön Kayıt Yap <ChevronRight size={16} />
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
