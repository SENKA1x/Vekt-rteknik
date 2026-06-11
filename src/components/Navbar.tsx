import React from 'react';
import { Wrench, Phone, Clock, ShieldCheck, MapPin } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Ana Sayfa' },
    { id: 'services', label: 'Hizmetlerimiz' },
    { id: 'estimator', label: 'Ücret Hesaplama' },
    { id: 'tracker', label: 'Arıza Takibi' },
    { id: 'troubleshoot', label: 'Akıllı Arıza Teşhis' },
    { id: 'about', label: 'Hakkımızda' },
    { id: 'callback', label: 'Sizi Arayalım' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 text-slate-800 shadow-sm transition-colors duration-300">
      {/* Top Utility Bar */}
      <div className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs py-2 px-4 font-medium transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 align-middle">
              <Phone size={13} className="text-blue-600" />
              <span>0850 305 24 53</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <MapPin size={13} className="text-purple-600" />
              <span>Talatpaşa Mh. Eski İstanbul Cd. No:42, Merkez / Edirne</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Clock size={13} className="text-amber-600" />
              <span>Pzt - Cmt: 09:00 - 19:30</span>
            </span>
            {/* Live Open Indicator */}
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-200 uppercase tracking-widest">
              AÇIK
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col xl:flex-row justify-between items-center gap-4">
        <div 
          onClick={() => setActiveTab('home')} 
          className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 select-none group"
          id="nav-logo"
        >
          <div className="p-2 tech-gradient rounded-xl shadow-lg shadow-blue-500/10 group-hover:scale-105 transition-transform duration-300">
            <Wrench className="text-white w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-xl font-bold tracking-tight text-slate-900">
                VEKTÖR<span className="text-blue-600">TEKNİK</span>
              </span>
            </div>
            <p className="text-[9px] text-slate-400 tracking-wider font-mono">EDİRNE BİLİŞİM VE TEKNİK SERVİSİ</p>
          </div>
        </div>

        <nav className="flex items-center flex-wrap justify-center gap-1.5 sm:gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg text-xs font-semibold transition-all duration-200 select-none ${
                activeTab === item.id
                  ? 'tech-gradient text-white shadow-md shadow-blue-500/15'
                  : 'text-slate-600 hover:text-blue-500 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}

          <button
            id="nav-booking-action"
            onClick={() => setActiveTab('booking')}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 text-xs rounded-full font-bold transition-all duration-300 select-none border cursor-pointer ${
              activeTab === 'booking'
                ? 'bg-purple-600 text-white border-purple-550 shadow-md'
                : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-550 shadow-md shadow-blue-100'
            }`}
          >
            Sanal Randevu
          </button>
        </nav>
      </div>
    </header>
  );
}
