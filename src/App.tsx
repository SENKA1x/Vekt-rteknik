import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesList from './components/ServicesList';
import DiagnosticEstimator from './components/DiagnosticEstimator';
import TicketTracker from './components/TicketTracker';
import BookingForm from './components/BookingForm';
import Troubleshooter from './components/Troubleshooter';
import LiveChat from './components/LiveChat';
import AboutUs from './components/AboutUs';
import CallbackForm from './components/CallbackForm';
import { DEMO_TICKETS } from './data';
import { RepairTicket } from './types';
import { CheckCircle2, ShieldCheck, Heart, Sparkles, MessageSquare, MapPin, Mail, Wrench } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [searchTicketId, setSearchTicketId] = useState<string>('');
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);
  const [showDisclaimer, setShowDisclaimer] = useState<boolean>(true);
  
  // Ensure we are strictly in a clean light theme
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);
  
  const [bookingDraft, setBookingDraft] = useState<{
    deviceType: string;
    services: string[];
    totalCost: number;
    estimatedDays: string;
  } | null>(null);

  // Load or initialize tickets using LocalStorage
  const [tickets, setTickets] = useState<RepairTicket[]>(() => {
    const saved = localStorage.getItem('vektor_tickets');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse tickets', e);
        return DEMO_TICKETS;
      }
    }
    return DEMO_TICKETS;
  });

  // Keep state synced with localStorage on edits
  useEffect(() => {
    localStorage.setItem('vektor_tickets', JSON.stringify(tickets));
  }, [tickets]);

  // Handler to add a new ticket (e.g. from thebooking form)
  const handleAddTicket = (newTicket: RepairTicket) => {
    setTickets(prev => [newTicket, ...prev]);
  };

  // Handler to update a ticket (e.g. quote approval in tracking page)
  const handleUpdateTicket = (updatedTicket: RepairTicket) => {
    setTickets(prev => prev.map(t => t.id === updatedTicket.id ? updatedTicket : t));
  };

  const handlePreselectService = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
  };

  const handleClearBookingDraft = () => {
    setBookingDraft(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      
      {/* Top Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="animate-in fade-in duration-300">
            {/* Hero Main Cover */}
            <Hero setActiveTab={setActiveTab} setSearchTicketId={setSearchTicketId} />
            
            {/* Why Choose Us Section */}
            <section className="py-16 px-4 bg-white border-t border-slate-200 transition-colors duration-300">
              <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">STANDARTLARIMIZ</span>
                  <h2 className="text-3xl font-extrabold tracking-tight mt-2 mb-4 text-slate-900">Neden Vektör Teknik?</h2>
                  <p className="text-slate-500 text-sm">
                    Üstün kalitede, hassas mikro-donanım mühendisliği ve geniş kapsamlı yedek parça güvencesiyle hizmet sunuyoruz.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-md transition duration-300">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Mikro-Elektronik Donanım Onarımı</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Kişisel laptoplardan sunucu ve iş istasyonlarına kadar geniş yelpazede elektrik-besleme devreleri, chipset onarımları ve hassas mikro-lehimleme işlemleri teknik servisimizde çözülür. Kendi bünyemizde giderilemeyen çok ağır fiziksel veya mikro-elektronik hasarlı anakart/parçaları ise İstanbul'daki yüksek donanımlı anlaşmalı laboratuvarımıza sevk ederek çözüme ulaştırıyoruz.
                    </p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-md transition duration-300">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Şeffaf Süreç ve Canlı Takip</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Sürpriz maliyet ve sürpriz müdahaleler ile karşılaşmazsınız. Cihazınız servisimize girdiği andan itibaren bilet sorgulama ekranımızdan adım adım heyecanla takip edilebilir.
                    </p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-md transition duration-300">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Kesintisiz Hızlı Servis</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Kuruyan termal macunlar, tozlanan fanlar veya çöken işletim sistemleri; günlük hayatınızı aksatmayacak şekilde hızla giderilerek aynı gün içinde kararlılık testine alınır.
                    </p>
                  </div>
                </div>
              </div>
            </section>

          </div>
        )}

        {activeTab === 'services' && (
          <div className="animate-in fade-in duration-300">
            <ServicesList 
              onPreselectService={handlePreselectService} 
              setActiveTab={setActiveTab} 
            />
          </div>
        )}

        {activeTab === 'estimator' && (
          <div className="animate-in fade-in duration-300">
            <DiagnosticEstimator 
              preselectedServiceId={preselectedServiceId}
              setPreselectedServiceId={setPreselectedServiceId}
              setActiveTab={setActiveTab}
              setBookingDraft={setBookingDraft}
            />
          </div>
        )}

        {activeTab === 'tracker' && (
          <div className="animate-in fade-in duration-300">
            <TicketTracker 
              searchTicketId={searchTicketId}
              setSearchTicketId={setSearchTicketId}
              tickets={tickets}
              onUpdateTicket={handleUpdateTicket}
            />
          </div>
        )}

        {activeTab === 'troubleshoot' && (
          <div className="animate-in fade-in duration-300">
            <Troubleshooter 
              setActiveTab={setActiveTab}
              onPreselectService={handlePreselectService}
            />
          </div>
        )}

        {activeTab === 'booking' && (
          <div className="animate-in fade-in duration-300">
            <BookingForm 
              bookingDraft={bookingDraft}
              clearBookingDraft={handleClearBookingDraft}
              onAddTicket={handleAddTicket}
              setActiveTab={setActiveTab}
              setSearchTicketId={setSearchTicketId}
            />
          </div>
        )}

        {activeTab === 'about' && (
          <div className="animate-in fade-in duration-300">
            <AboutUs />
          </div>
        )}

        {activeTab === 'callback' && (
          <div className="animate-in fade-in duration-300">
            <CallbackForm />
          </div>
        )}
      </main>

      {/* Floating Technician Chat Helper */}
      <LiveChat />

      {/* Custom Clean Turkish Footer containing Instructor Credentials */}
      <footer className="bg-white border-t border-slate-200 text-slate-600 py-12 px-4 select-none transition-colors duration-300">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
          
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 tech-gradient rounded-lg text-white">
                <Wrench className="w-4 h-4" />
              </div>
              <span className="text-base font-bold tracking-tight text-slate-900 uppercase font-mono">VEKTÖR TEKNİK BİLİŞİM VE SERVİS</span>
            </div>
            
            <p className="text-slate-500 leading-relaxed text-xs">
              Cihaz güvenilirliğini ve kalıcı çözümleri esas alan, Edirne Merkezli bilgisayar teknik servisi. Servisimizde giderilemeyen ağır sıvı teması, mikro-çip ve şematik anakart onarımları İstanbul'daki anlaşmalı laboratuvar grubuna sevk edilerek çözülmektedir.
            </p>

            {/* Academic Information Badge for Visual Programming Teacher */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 max-w-sm">
              <div className="flex items-center gap-1.5 text-rose-600 font-bold uppercase tracking-wider text-[10px] font-mono">
                <Sparkles size={12} className="animate-pulse" /> AKADEMİK PROJE DEMOSU
              </div>
              <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                Bu web portalı, <b>Görsel Programlama</b> dersi final teslimi için öğrencimiz <strong>Semih Arda Kalın</strong> tarafından kodlanan, arayüz etkileşimleri ve dinamik bilet veri akışını barındıran tam işlevsel bir teknik servis web simülasyonu çalışmasıdır.
              </p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3 pt-2">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest font-mono text-blue-600">Hızlı Bağlantılar</h4>
            <ul className="space-y-2 font-medium">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-blue-600 hover:underline transition text-left cursor-pointer">Ana Sayfa</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('services')} className="hover:text-blue-600 hover:underline transition text-left cursor-pointer">Hizmet Kataloğu</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('estimator')} className="hover:text-blue-600 hover:underline transition text-left cursor-pointer">Canlı Fiyat Hesaplayıcı</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('troubleshoot')} className="hover:text-blue-600 hover:underline transition text-left cursor-pointer">Otomatik Arıza Teşhisi</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('tracker')} className="hover:text-blue-600 hover:underline transition text-left cursor-pointer">Bilet/Süreç Sorgulama</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-blue-600 hover:underline transition text-left cursor-pointer font-bold text-indigo-600">Hakkımızda</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('callback')} className="hover:text-blue-600 hover:underline transition text-left cursor-pointer font-bold text-blue-600">Sizi Arayalım</button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 pt-2">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest font-mono text-purple-600">Atölye İletişim</h4>
            <ul className="space-y-2.5 text-slate-500">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-blue-600 shrink-0 mt-0.5" />
                <span className="text-slate-600">Talatpaşa Mh. Eski İstanbul Cd. No:42 D:12, Merkez / Edirne</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-blue-600 shrink-0" />
                <span className="text-slate-600">kalinsemih@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare size={14} className="text-blue-600 shrink-0" />
                <span className="text-slate-600">Teknik Destek: 0850 305 24 53</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-400 font-mono text-[10px]">
          <p>© 2026 Vektör Teknik Servis. Tüm Hakları Saklıdır.</p>
          <div className="flex items-center gap-2 text-slate-400 font-bold uppercase">
            Semih Kalın Proje Ödevi 
          </div>
        </div>
      </footer>

      {showDisclaimer && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200/85 max-w-md w-full p-6 sm:p-8 shadow-2xl animate-in scale-in duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl"></div>
            
            <div className="text-center relative z-10">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4.5">
                <Sparkles size={24} className="animate-pulse" />
              </div>
              
              <h3 className="text-xl font-extrabold text-slate-900 mb-2 tracking-tight">Vektör Teknik Portalına Hoş Geldiniz!</h3>
              
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-5 text-left text-xs text-slate-650 space-y-2.5">
                <p className="font-medium">
                  Bu portal, <strong>Görsel Programlama</strong> dersi final başarım değerlendirmesi kapsamında hazırlanan bilgisayar teknik servis ve dinamik bilet veri akışı simülasyonu çalışmasıdır.
                </p>
                <div className="flex gap-2 items-center text-blue-700 font-bold py-1.5 border-y border-slate-200/60">
                  <span className="text-[10px] uppercase font-mono tracking-wider">Öğrenci / Geliştirici:</span>
                  <span className="text-xs">Semih Arda Kalın</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Akıllı sepetli onarım hesaplayıcı, canlı teknik bilet doğrulamaları, akıllı yapay zeka arıza asistanı ve chat modülleri dâhil olmak üzere sistemdeki tüm özellikler tamamen etkindir.
                </p>
              </div>

              <button
                type="button"
                id="btn-dismiss-disclaimer"
                onClick={() => setShowDisclaimer(false)}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-2xl transition duration-200 shadow-lg shadow-blue-500/20 active:scale-98 cursor-pointer"
              >
                Projeyi Keşfet ve Giriş Yap
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
