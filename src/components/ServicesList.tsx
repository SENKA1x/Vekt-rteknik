import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Wind, Droplet, HardDrive, Monitor, Database, Clock, Tag, ChevronRight, CheckCircle2 } from 'lucide-react';
import { SERVICES_DATA } from '../data';
import { ServiceItem } from '../types';

// Map icon string to component
const IconMapper = ({ name, className }: { name: string; className?: string }) => {
  const props = { className: className || "w-6 h-6", size: 24 };
  switch (name) {
    case 'Cpu': return <Cpu {...props} />;
    case 'Wind': return <Wind {...props} />;
    case 'Droplet': return <Droplet {...props} />;
    case 'HardDrive': return <HardDrive {...props} />;
    case 'Monitor': return <Monitor {...props} />;
    case 'Database': return <Database {...props} />;
    default: return <Cpu {...props} />;
  }
};

interface ServicesListProps {
  onPreselectService: (serviceName: string) => void;
  setActiveTab: (tab: string) => void;
}

export default function ServicesList({ onPreselectService, setActiveTab }: ServicesListProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleCalculateBridge = (service: ServiceItem) => {
    // Pass to bridging logic
    onPreselectService(service.id);
    setActiveTab('estimator');
    // Scroll smoothly to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-16 px-4 bg-slate-50 text-slate-800 min-h-[600px]" id="hizmetlerimiz">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">DENEYİMLİ TEKNİK EKİP</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 mb-4 text-slate-900">Size Nasıl Yardımcı Olabiliriz?</h2>
          <p className="text-slate-500 text-sm sm:text-base">
            Cihaz çeşidi fark etmeksizin tüm masaüstü, dizüstü, oyuncu bilgisayarı ve iMac/MacBook tamir işlemlerini Edirne Merkez'deki donanımlı servisimizde ve İstanbul'daki anlaşmalı laboratuvar ekibimizle koordineli şekilde yapıyoruz.
          </p>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, index) => {
            const isSelected = selectedService?.id === service.id;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedService(isSelected ? null : service)}
                className={`p-6 rounded-2xl border cursor-pointer select-none transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-[230px] shadow-sm ${
                  isSelected 
                    ? 'border-blue-500 bg-white ring-2 ring-blue-500/10' 
                    : 'border-slate-200 bg-white hover:bg-slate-50 hover:border-blue-300'
                }`}
                id={`service-card-${service.id}`}
              >
                {/* Accent line */}
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${
                  isSelected ? 'from-blue-600 to-purple-600' : 'from-transparent to-transparent'
                }`} />

                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-xl ${
                      isSelected ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'bg-blue-50 text-blue-600 border border-blue-100'
                    }`}>
                      <IconMapper name={service.iconName} />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-slate-400 tracking-wider">
                      #0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-800 mb-2">{service.name}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2">{service.description}</p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-4 text-xs font-mono">
                  <span className="text-blue-600 font-bold">{service.basePrice} TL'den başlayan</span>
                  <span className="text-slate-500 flex items-center gap-1">
                    <Clock size={12} className="text-amber-500" />
                    {service.duration}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Advanced Slider / Modal Display (Eye Candy) */}
        <AnimatePresence mode="wait">
          {selectedService && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-12 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 relative overflow-hidden shadow-lg"
              id="service-detail-panel"
            >
              {/* Pulsing Light Accent */}
              <div className="absolute -top-10 -right-10 w-44 h-44 bg-blue-500/5 rounded-full blur-3xl"></div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg border border-blue-100">
                      <IconMapper name={selectedService.iconName} className="w-5 h-5" />
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight text-slate-900">{selectedService.name} Detayları</h3>
                  </div>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                    {selectedService.longDescription}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex flex-col justify-center">
                      <span className="text-slate-400 text-[10px] block uppercase tracking-wider">MİNİMUM FİYAT</span>
                      <span className="text-blue-600 font-bold text-base mt-0.5">{selectedService.basePrice} TL</span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex flex-col justify-center">
                      <span className="text-slate-400 text-[10px] block uppercase tracking-wider font-medium">TAHMİNİ TAMİR SÜRESİ</span>
                      <span className="text-amber-600 font-semibold text-sm mt-0.5">{selectedService.duration}</span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex flex-col justify-center">
                      <span className="text-slate-400 text-[10px] block uppercase tracking-wider font-medium">İŞÇİLİK GARANTİSİ</span>
                      <span className="text-purple-600 font-semibold text-sm mt-0.5">6 Ay Boyunca Geçerli</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col gap-4">
                  <h4 className="text-sm font-bold text-slate-800">Hizmet Kapsamına Neler Dahil?</h4>
                  <ul className="text-xs space-y-2.5 text-slate-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-blue-600 shrink-0" />
                      Profesyonel Ücretsiz Arıza Tespiti
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-blue-600 shrink-0" />
                      Anti-statik ESD Korumalı Montaj/Müdahale
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-blue-600 shrink-0" />
                      Garantili Orijinal / A Sınıfı Yedek Parça
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-blue-600 shrink-0" />
                      Isı, Kararlılık ve Stres Test Ölçümleri
                    </li>
                  </ul>

                  <button
                    onClick={() => handleCalculateBridge(selectedService)}
                    className="w-full mt-2 tech-gradient hover:opacity-95 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm shadow-md shadow-blue-500/15 active:scale-98 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Fiyatı Hesapla & Randevu Al <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
