import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Cpu, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasNewBadge, setHasNewBadge] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Initial welcome messages with clean customer orientation (Bireysel ve Kurumsal)
    setMessages([
      {
        id: 'init-1',
        sender: 'agent',
        text: 'Merhaba. Vektör Teknik Destek ve Hizmet Merkezine hoş geldiniz. Ben Entegrasyon ve Destek Uzmanı Hakan.',
        timestamp: new Date()
      },
      {
        id: 'init-2',
        sender: 'agent',
        text: 'İster şahsi bilgisayarlarınızın bakımı ve onarımı, ister şirketiniz bünyesindeki sunucu ve envanter yönetimi olsun; dilediğiniz konuda bana sorularınızı iletebilirsiniz.',
        timestamp: new Date()
      }
    ]);
  }, []);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleOpenToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setHasNewBadge(false);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    const userMsg: ChatMessage = {
      id: `m-usr-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = '';
      const textLower = userText.toLowerCase();

      if (textLower.includes('ısın') || textLower.includes('sıcak') || textLower.includes('fan') || textLower.includes('ses')) {
        botResponse = 'Cihazınızın sağlığı için profesyonel termal macun yenileme ve fan temizliği yapıyoruz. Fan üniteleri tamamen arındırılarak uzun ömürlü üstün performanslı termal macun uygulaması gerçekleştirilir. Bu işlem bilgisayarın ömrünü uzatır.';
      } 
      else if (textLower.includes('mavi ekran') || textLower.includes('çökt') || textLower.includes('res') || textLower.includes('kapan')) {
        botResponse = 'Sistemdeki donma ve mavi ekran hataları donanımsal disk arızalarından, ram stabilite kayıplarından veya yazılımsal hatalardan kaynaklanabilir. Laboratuvarımızda yapılacak kapsamlı arıza tespit çalışması tamamen ücretsizdir.';
      } 
      else if (textLower.includes('sıvı') || textLower.includes('su dök') || textLower.includes('çay') || textLower.includes('kahve')) {
        botResponse = 'Sıvı teması alan cihazın derhal enerjisini kesin ve bataryasını çıkartın (veya şarjdan çekin). Laboratuvarımızda oksitlenmeyi engelleyen mikroskobik özel solüsyon temizliği ve devre onarımları uygulamaktayız.';
      } 
      else if (textLower.includes('yavaş') || textLower.includes('kasıyor') || textLower.includes('hızlan') || textLower.includes('ssd')) {
        botResponse = 'Cihazlarınızı canlandırmak için eski yavaş diskler yerine yüksek hızlı yeni nesil SSD disk uygulamaları gerçekleştiriyoruz. Üstelik kişisel belgelerinizi ve işletim sisteminizi kaybetmeden güvenle aktarıyoruz.';
      } 
      else if (textLower.includes('fiyat') || textLower.includes('üret') || textLower.includes('para') || textLower.includes('ne kadar')) {
        botResponse = 'Laboratuvarımızda ön inceleme ve arıza tespiti tamamen ücretsizdir! Genel fan/termal bakımları, format veya parça değişim bütçelerinize üst menüdeki "Ücret Hesaplama" sekmesinden anlık olarak ulaşabilirsiniz.';
      } 
      else if (textLower.includes('nerede') || textLower.includes('adres') || textLower.includes('konum') || textLower.includes('ulaşım') || textLower.includes('tel')) {
        botResponse = 'Adresimiz: Talatpaşa Mahallesi, Eski İstanbul Caddesi No:42, Merkez / Edirne. İletişim numaramız: 0850 305 24 53.';
      } 
      else {
        botResponse = 'Mesajınızı aldım. Bilgisayarınızla ilgili her türlü sorun için ücretsiz arıza tespitini Edirne Talatpaşa adresimizdeki teknik merkezimizde gerçekleştirebiliriz. İlgili takip durumunu sitemizdeki "Arıza Takibi" ekranından izleyebilirsiniz.';
      }

      const botMsg: ChatMessage = {
        id: `m-bot-${Date.now()}`,
        sender: 'agent',
        text: botResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const handleShortcutClick = (text: string) => {
    setInputValue(text);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans select-none">
      
      {/* Support floating bubble */}
      {!isOpen && (
        <button
          onClick={handleOpenToggle}
          className="relative bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 group border border-blue-500/10 cursor-pointer animate-in fade-in duration-300"
          id="chat-floating-trigger"
        >
          <span className="absolute inset-0 rounded-full bg-blue-500/10 animate-ping opacity-60"></span>
          <MessageSquare className="w-5 h-5" />

          {hasNewBadge && (
            <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
          )}
        </button>
      )}

      {/* Expanded Chat Box console in Light Theme */}
      {isOpen && (
        <div 
          className="bg-white border border-slate-250 rounded-2xl overflow-hidden shadow-2xl w-[350px] sm:w-[380px] h-[480px] flex flex-col relative z-50 animate-in fade-in slide-in-from-bottom-4 duration-200"
          id="chat-expanded-widget"
        >
          {/* Header */}
          <div className="bg-slate-900 p-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="p-1.5 bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/20">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-slate-900 animate-pulse"></span>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold flex items-center gap-1">
                  Vektör Teknik Destek <Sparkles size={11} className="text-blue-450" />
                </h4>
                <p className="text-[9px] text-emerald-400 font-medium">Bilişim Danışmanı Çevrimiçi</p>
              </div>
            </div>
            
            <button
              onClick={handleOpenToggle}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>

          {/* Messages Logs Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 text-xs scrollbar-thin">
            {messages.map((msg) => {
              const isAgent = msg.sender === 'agent';
              return (
                <div key={msg.id} className={`flex ${isAgent ? 'justify-start' : 'justify-end'} items-end gap-2`}>
                  {isAgent && (
                    <div className="w-5 h-5 bg-white border border-slate-200 text-blue-600 rounded flex items-center justify-center shrink-0 shadow-sm">
                      <Cpu size={10} />
                    </div>
                  )}

                  <div 
                    className={`max-w-[80%] rounded-xl p-3 leading-relaxed text-xs shadow-sm ${
                      isAgent 
                        ? 'bg-white text-slate-800 border border-slate-200' 
                        : 'bg-blue-600 text-white font-medium'
                    }`}
                  >
                    {msg.text}
                    <span className={`block text-[9px] mt-1 text-right ${isAgent ? 'text-slate-400' : 'text-blue-100'}`}>
                      {msg.timestamp.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-white border border-slate-200 text-blue-600 rounded flex items-center justify-center shrink-0 shadow-sm">
                  <Cpu size={10} />
                </div>
                <div className="bg-white text-slate-400 border border-slate-200 rounded-xl py-1.5 px-3 flex items-center gap-1 text-[10px] shadow-sm">
                  <span>Destek temsilcisi yanıt hazırlıyor</span>
                  <span className="dot animate-bounce">.</span>
                  <span className="dot animate-bounce delay-100">.</span>
                  <span className="dot animate-bounce delay-200">.</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Suggestion Chips without emojis */}
          <div className="p-2 border-t border-slate-100 bg-white flex flex-wrap gap-1 justify-center">
            {[
              'Sistem Isınması',
              'Donanımsal Mavi Ekran',
              'Sıvı Teması Revizyonu',
              'Fiyat Listesi ve SLA'
            ].map((chipText) => (
              <button
                key={chipText}
                onClick={() => handleShortcutClick(chipText)}
                className="text-[9px] bg-slate-50 hover:bg-blue-50 hover:text-blue-600 rounded-full border border-slate-200 hover:border-blue-300 px-2.5 py-0.5 text-slate-600 font-medium cursor-pointer transition-colors"
              >
                {chipText}
              </button>
            ))}
          </div>

          {/* Input field */}
          <form 
            onSubmit={handleSendMessage} 
            className="p-3 border-t border-slate-200 bg-slate-50/50 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Mesajınızı yazın..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 bg-white border border-slate-250 focus:border-blue-500 focus:ring-1 focus:ring-blue-550 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none placeholder-slate-400"
            />
            <button
              type="submit"
              className="p-2 bg-blue-600 rounded-lg text-white shadow shadow-blue-600/10 hover:bg-blue-700 cursor-pointer active:scale-95 transition"
            >
              <Send size={12} />
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
