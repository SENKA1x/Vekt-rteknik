import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Cpu, Clock, Award, Search, ChevronRight } from 'lucide-react';

interface HeroProps {
  setActiveTab: (tab: string) => void;
  setSearchTicketId: (id: string) => void;
}

export default function Hero({ setActiveTab, setSearchTicketId }: HeroProps) {
  const [biletInput, setBiletInput] = useState('');

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!biletInput.trim()) return;
    setSearchTicketId(biletInput.toUpperCase());
    setActiveTab('tracker');
  };

  const handleDemoClick = (id: string) => {
    setBiletInput(id);
    setSearchTicketId(id);
    setActiveTab('tracker');
  };

  return (
    <div className="relative overflow-hidden bg-slate-50 text-slate-800 py-16 px-4 border-b border-slate-200 transition-colors duration-300">
      {/* Background Radial Glow */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 mb-6 antialiased">
              <ShieldCheck size={14} className="text-blue-600" /> Profesyonel SLA Güvencesi &amp; 6 Ay Parça Garantisi
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-6 text-slate-900"
          >
            Donanımınız Güvende, <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Cihazınız Kesintisiz!
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-600 text-sm sm:text-base max-w-xl mb-8 leading-relaxed"
          >
            Şahsi bilgisayarlarınızdan şirket sunucularına ve iş istasyonlarına kadar tüm donanım ve yazılım arızalarını Edirne Merkez'deki teknik servisimizde onarıyoruz. Kendi bünyemizde giderilemeyen ileri düzey anakart veya mikro-işlemci arızalarını ise İstanbul'daki anlaşmalı yetkili laboratuvarımıza güvenle sevk ederek çözüme ulaştırıyoruz.
          </motion.p>

          {/* Quick Ticket Tracker Hero Form */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white glass-card p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-200/20 max-w-xl"
          >
            <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
              <Search size={16} className="text-blue-600" />
              Sistem Durumu ve Teknik Bilet Sorgulama
            </h3>
            <form onSubmit={handleQuickSearch} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Örn: TS-1004"
                value={biletInput}
                onChange={(e) => setBiletInput(e.target.value)}
                className="flex-1 bg-white border border-slate-250 focus:border-blue-500 rounded-xl px-4 py-3 text-sm focus:outline-none font-mono text-blue-600 uppercase tracking-widest placeholder-slate-400 focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="tech-gradient hover:opacity-95 font-semibold text-white px-6 py-3 rounded-xl text-sm transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
              >
                Sorgula <ChevronRight size={16} />
              </button>
            </form>

            {/* Teacher Demo Shortcuts */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-slate-500">Sistem Örnekleri:</span>
              <button
                type="button"
                onClick={() => handleDemoClick('TS-1004')}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-600 border border-slate-200 hover:border-blue-300 transition shadow-sm cursor-pointer"
              >
                TS-1004 (Teklif Onayı Bekliyor)
              </button>
              <button
                type="button"
                onClick={() => handleDemoClick('TS-1005')}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-600 border border-slate-200 hover:border-blue-300 transition shadow-sm cursor-pointer"
              >
                TS-1005 (Onarım / Test Aşamasında)
              </button>
              <button
                type="button"
                onClick={() => handleDemoClick('TS-1006')}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-600 border border-slate-200 hover:border-blue-300 transition shadow-sm cursor-pointer"
              >
                TS-1006 (Teslime Hazır)
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Side Cards / Interactive Eye Candy */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-blue-200 transition shadow-sm hover:shadow-md group">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Cpu size={20} />
              </div>
              <h4 className="text-3xl font-bold tracking-tight mb-1 font-mono text-blue-600">12K+</h4>
              <p className="text-xs text-slate-500 font-medium">Onarılan Cihazlar</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-blue-200 transition shadow-sm hover:shadow-md group">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Clock size={20} />
              </div>
              <h4 className="text-3xl font-bold tracking-tight mb-1 font-mono text-amber-600">Aynı Gün</h4>
              <p className="text-xs text-slate-500 font-medium">Hızlı Müdahale</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-blue-200 transition shadow-sm hover:shadow-md group">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <ShieldCheck size={20} />
              </div>
              <h4 className="text-3xl font-bold tracking-tight mb-1 font-mono text-purple-600 font-semibold font-sans">6 Ay</h4>
              <p className="text-xs text-slate-500 font-medium">Yedek Parça Garantisi</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-blue-200 transition shadow-sm hover:shadow-md group">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Award size={20} />
              </div>
              <h4 className="text-2xl font-bold tracking-tight mb-2 font-mono text-rose-500 leading-none">İstanbul</h4>
              <p className="text-xs text-slate-500 font-medium">Laboratuvar Sevk Desteği</p>
            </div>
          </motion.div>

          {/* Quick Highlights Band */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gradient-to-r from-blue-50 to-purple-50 p-5 rounded-2xl border border-blue-100 text-xs text-slate-605 space-y-2 shadow-sm"
          >
            <div className="font-bold text-blue-700 uppercase tracking-widest text-[10px] font-mono">NASIL ÇALIŞIYORUZ?</div>
            <div className="flex justify-between gap-4 mt-2 font-medium">
              <div className="flex-1">
                <span className="text-slate-900 block font-bold font-mono">1. Cihaz Kabul</span>
                Ücretsiz arıza tespiti ve bilet kodu oluşturma.
              </div>
              <div className="flex-1">
                <span className="text-slate-900 block font-bold font-mono">2. Şeffaf Teklif</span>
                Bilet sorgulama ekranı veya e-posta ile onaylama.
              </div>
              <div className="flex-1">
                <span className="text-slate-900 block font-bold font-mono">3. Onarım & Test</span>
                Orijinal yedek parça ve 18 noktalı kalite testi.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
