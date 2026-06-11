import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Award, Users, CheckCircle2, Zap, Sparkles, Wrench, ShieldCheck } from 'lucide-react';

export default function AboutUs() {
  const milestones = [
    {
      year: '2016',
      title: 'Kuruluş ve Altyapı',
      desc: 'Edirne Merkez ofisimizin kuruluşuyla Trakya bölgesindeki profesyonel bilişim ve donanım mühendisliği faaliyetlerimize başladık.'
    },
    {
      year: '2019',
      title: 'Endüstriyel Laboratuvar',
      desc: 'Mikro-elektronik test istasyonları ve endüstriyel BGA onarım altyapısını devreye alarak teknik SLA anlaşmalı hizmetlerimizi başlattık.'
    },
    {
      year: '2023',
      title: 'Yapay Zeka & B2B Entegrasyonu',
      desc: 'Yapay zeka destekli otomatik donanım analizörleri ve anlık bilet takip sistemimiz ile tam dijital teknik bilgi sistemleri dönemini başlattık.'
    },
    {
      year: '2026',
      title: 'Trakya Bölge Liderliği',
      desc: 'Edirne genelinde 12.000+ başarılı teknik müdahale ve yüksek hizmet seviyesi güvencesiyle bölgenin önde gelen teknik bilişim servisi konumuna ulaştık.'
    }
  ];

  return (
    <div className="py-16 px-4 bg-slate-50 text-slate-800 min-h-[600px] transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">BİLİŞİM PROFİLİ</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 mb-4 text-slate-900">
            Vektör Teknik Bilişim'in Güvencesi
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Şirketinizin, cihazlarınızın ve iş süreçlerinizin kesintisiz devam etmesi için profesyonel bilgi işlem entegrasyonu, sunucu optimizasyonları ve mikro-elektronik donanım onarımı hizmetleri sunuyoruz.
          </p>
        </div>

        {/* Focus on Edirne Talatpaşa Location */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
              <MapPin size={14} /> Edirne Talatpaşa Teknik Servis Merkezi
            </div>
            <h3 className="text-2xl font-bold text-slate-900 leading-tight">
              Yüksek Standartlarda Bilgisayar Teknik Servisi
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Vektör Teknik, <strong>Edirne Merkez Talatpaşa Caddesi</strong> üzerindeki modern ve yüksek güvenlikli altyapısında, bireysel kullanıcılar ve kurumsal işletmelerin donanım, sunucu, iş istasyonu (workstation) ve taşınabilir iş sistemleri için profesyonel teknik destek sağlar.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Statik elektriğe (ESD) karşı tam korumalı servis alanımız, mikroskobik anakart analiz ünitelerimiz ve gelişmiş test araçlarımız ile varlığınızın güvenliğini ve gizliliğini uluslararası standartlarda garanti altına alıyoruz. Edirne servisimizde parça düzeyinde giderilemeyecek kadar ağır fiziksel/mikro-elektronik hasarlı kartları ise İstanbul'daki anlaşmalı yüksek donanımlı laboratuvar grubuna sevk ederek onarmaktayız.
            </p>
            
            <div className="p-4.5 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-3">
              <div className="flex gap-3 items-start">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">Teknik SLA ve Şeffaf Raporlama</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Servisimize kabul edilen tüm iş donanımları, benzersiz bilet kimlik numaralarıyla sitemiz üzerinden canlı olarak aşama aşama raporlanır. Onay alınmadan hiçbir operasyon gerçekleştirilmez.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl"></div>
              
              <h4 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Wrench size={18} className="text-blue-600" />
                Gelişmiş Servis Standartlarımız
              </h4>

              <div className="space-y-4">
                {[
                  'Mikrokapsül düzeyinde SMD ve PMIC devre arıza analizörü',
                  'Profesyonel endüstriyel BGA Reballing ve kızılötesi lehimleme istasyonları',
                  'Hassas ESD (Electrostatic Discharge) korumalı, antistatik servis tezgahları',
                  'Garantili yedek parça temini ve esnek SLA hizmet güvencesi',
                  '18 noktalı donanımsal ve yazılımsal stabilite ve dayanıklılık test bandı',
                  'Teknik operasyonlarda iş sürekliliğini kesintisiz sürdürme protokolü'
                ].map((item, index) => (
                  <div key={index} className="flex gap-2.5 items-start text-xs text-slate-650">
                    <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Timeline / Milestones */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-slate-900 mb-8 text-center font-mono uppercase tracking-wider text-purple-600">
            Kilometre Taşlarımız & Sektörel Gelişim
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {milestones.map((ms, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative group hover:border-blue-300 transition duration-300">
                <span className="text-2xl font-black font-mono text-blue-600 block mb-2">{ms.year}</span>
                <h4 className="text-sm font-bold text-slate-900 mb-2">{ms.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{ms.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Project Note */}
        <div className="mt-16 p-6 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border border-blue-100 rounded-3xl text-center space-y-3 max-w-2xl mx-auto shadow-sm">
          <div className="inline-flex items-center gap-1 text-rose-600 font-bold uppercase tracking-wider text-[11px] font-mono">
            <Sparkles size={14} className="animate-pulse" /> Akademik Proje Beyanı
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-sans">
            Bu portal, <b>Görsel Programlama</b> ders başarımı değerlendirmesi amacıyla öğrencimiz tarafından projelendirilmiş akademik bir bilgisayar teknik servis / profesyonel bilişim simülasyonudur. Sitedeki unvanlar ve süreç simülasyonları eğitim senaryosundan ibarettir.
          </p>
        </div>

      </div>
    </div>
  );
}
