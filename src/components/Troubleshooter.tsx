import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, RefreshCw, Cpu, Wind, Droplet, HardDrive, Monitor, ArrowRight, ShieldAlert } from 'lucide-react';
import { TROUBLESHOOTING_STEPS } from '../data';

const IconMapper = ({ name, className }: { name: string; className?: string }) => {
  const props = { className: className || "w-5 h-5", size: 20 };
  switch (name) {
    case 'Cpu': return <Cpu {...props} className="text-blue-600" />;
    case 'Wind': return <Wind {...props} className="text-indigo-600" />;
    case 'Droplet': return <Droplet {...props} className="text-blue-500" />;
    case 'HardDrive': return <HardDrive {...props} className="text-purple-600" />;
    case 'Monitor': return <Monitor {...props} className="text-blue-700" />;
    default: return <Cpu {...props} className="text-blue-600" />;
  }
};

interface TroubleshooterProps {
  setActiveTab: (tab: string) => void;
  onPreselectService: (serviceName: string) => void;
}

export default function Troubleshooter({ setActiveTab, onPreselectService }: TroubleshooterProps) {
  const [currentStepId, setCurrentStepId] = useState<string>('start');
  const [history, setHistory] = useState<string[]>([]);
  const [selectedRec, setSelectedRec] = useState<{
    title: string;
    description: string;
    estimatedCost: string;
    iconName: string;
  } | null>(null);

  // Safely locate current node in TROUBLESHOOTING_STEPS
  // @ts-ignore
  const currentNode = TROUBLESHOOTING_STEPS[currentStepId] || TROUBLESHOOTING_STEPS.start;

  const handleOptionClick = (option: any) => {
    if (option.nextQuestionId) {
      setHistory([...history, currentStepId]);
      setCurrentStepId(option.nextQuestionId);
    } else if (option.recommendation) {
      setHistory([...history, currentStepId]);
      setCurrentStepId(`recommendation_${option.recommendation.title}`);
      setSelectedRec(option.recommendation);
    }
  };

  const handleBack = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory(history.slice(0, -1));
    setCurrentStepId(prev);
    if (prev === 'start' || !prev.startsWith('recommendation')) {
      setSelectedRec(null);
    }
  };

  const handleReset = () => {
    setCurrentStepId('start');
    setHistory([]);
    setSelectedRec(null);
  };

  const handleBookBridge = () => {
    if (!selectedRec) return;
    let serviceMap = 's2'; // default Termal bakım
    if (selectedRec.title.includes('Anakart') || selectedRec.title.includes('Besleme')) serviceMap = 's1';
    if (selectedRec.title.includes('Oksit') || selectedRec.title.includes('Sıvı')) serviceMap = 's3';
    if (selectedRec.title.includes('Harddisk') || selectedRec.title.includes('SSD')) serviceMap = 's4';
    if (selectedRec.title.includes('Virüs') || selectedRec.title.includes('Sistem')) serviceMap = 's5';
    
    onPreselectService(serviceMap);
    setActiveTab('estimator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isRecommendationScreen = currentStepId.startsWith('recommendation_') && selectedRec;

  return (
    <div className="py-16 px-4 bg-slate-50 text-slate-850 min-h-[600px] select-none relative overflow-hidden transition-colors duration-300">
      <div className="max-w-3xl mx-auto relative z-10">
        
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">DİJİTAL ADIM ADIM TEŞHİS</span>
          <h2 className="text-3xl font-extrabold tracking-tight mt-1 mb-3 text-slate-900">Otomatik Arıza Tespit Yazılımı</h2>
          <p className="text-slate-500 text-sm">
            Bilgisayarınızda oluşan belirtileri seçerek, sorunun ne olduğunu ve tahmini tamir bütçesini anında analiz edin.
          </p>
        </div>

        {/* Wizard Main Card */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl relative">
          
          {/* Progress bar info */}
          <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono uppercase tracking-wider mb-6 pb-2.5 border-b border-slate-100">
            <span>Soru Adımı: {history.length + 1}</span>
            {history.length > 0 && (
              <button 
                onClick={handleReset}
                className="text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw size={11} /> BAŞTAN TEŞHİS ET
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            {!isRecommendationScreen ? (
              <motion.div
                key={currentStepId}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Question Row */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-105 shrink-0">
                    <HelpCircle size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">SORULUYOR:</span>
                    <h3 className="text-lg sm:text-xl font-bold mt-0.5 text-slate-900">{currentNode.question}</h3>
                  </div>
                </div>

                {/* Options List */}
                <div className="space-y-3 pt-4">
                  {currentNode.options.map((option: any, index: number) => (
                    <button
                      key={index}
                      onClick={() => handleOptionClick(option)}
                      className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/20 text-xs sm:text-sm font-semibold text-slate-700 hover:text-blue-900 transition duration-200 cursor-pointer flex justify-between items-center group active:scale-99 bg-slate-50"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded bg-white border border-slate-300 text-slate-500 flex items-center justify-center font-mono text-[10px] uppercase font-bold group-hover:border-blue-500 group-hover:text-blue-700 transition-colors">
                          {String.fromCharCode(65 + index)}
                        </span>
                        {option.text}
                      </span>
                      <ArrowRight size={14} className="text-slate-400 group-hover:text-blue-600 transition group-hover:translate-x-1 shrink-0" />
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* Recommendation Screen */
              <motion.div
                key="recommendation"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center pb-4 border-b border-slate-100">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold border border-blue-100 uppercase tracking-widest mb-4">
                    TANI ANALİZİ TAMAMLANDI
                  </span>

                  <div className="w-14 h-14 rounded-full bg-slate-50 border border-slate-200 mx-auto flex items-center justify-center mb-4">
                    <IconMapper name={selectedRec.iconName} className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">{selectedRec.title}</h3>
                </div>

                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2">
                  <div className="font-mono text-[9px] uppercase tracking-wider font-bold text-slate-400 flex items-center gap-1.5 leading-none mb-1">
                    <ShieldAlert size={12} className="text-amber-500 shrink-0" /> Olası Arıza Tanımı ve Detayları:
                  </div>
                  <p>"{selectedRec.description}"</p>
                </div>

                {/* Costs plate */}
                <div className="grid grid-cols-2 gap-4 font-mono">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-center text-center">
                    <span className="text-[9px] text-slate-400 block uppercase tracking-wider font-bold">TAHMİNİ TAMİR BÜTÇESİ</span>
                    <span className="text-blue-600 font-extrabold text-sm sm:text-base mt-1">{selectedRec.estimatedCost}</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-center text-center">
                    <span className="text-[9px] text-slate-400 block uppercase tracking-wider font-bold">ARIZA TESPİT BEDELİ</span>
                    <span className="text-emerald-600 font-extrabold text-xs sm:text-sm mt-1">TAMAMEN ÜCRETSİZ!</span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    onClick={handleBookBridge}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm shadow-md transition active:scale-95 text-center flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Bütçe Hesaplayıcıda Onayla <ArrowRight size={14} />
                  </button>
                  <button
                    onClick={handleReset}
                    className="py-3.5 px-6 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 font-bold text-xs sm:text-sm cursor-pointer transition"
                  >
                    Baştan Analiz Yap
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Back Button Navigation */}
          {history.length > 0 && (
            <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between">
              <button
                type="button"
                onClick={handleBack}
                className="text-xs font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-1 cursor-pointer select-none"
              >
                Geri Dön
              </button>
              
              <span className="text-[10px] text-slate-400 font-mono flex items-center">
                Vektör Otomatik Teşhis v1.1
              </span>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
