import { ServiceItem, RepairTicket } from './types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 's1',
    name: 'Anakart ve Çip Onarımı',
    description: 'Mikro-lehimleme ile kısa devre, entegre ve besleme devresi tamirleri.',
    basePrice: 1800,
    duration: '2-4 İş Günü',
    iconName: 'Cpu',
    category: 'hardware',
    longDescription: 'Laptop veya masaüstü bilgisayarlarınızın tetiklememe, açılmama, şarj almama ve görüntü vermeme gibi donanımsal arızalarını profesyonel mikroskop altında, kızılötesi BGA istasyonlarımızla onarıyoruz. Yapılan parça değişimleri 6 ay garantilidir.'
  },
  {
    id: 's2',
    name: 'Termal Bakım ve Fan Temizliği',
    description: 'Isınma ve gürültülü çalışma sorunlarına donanımsal çözüm.',
    basePrice: 500,
    duration: 'Aynı Gün / 2 Saat',
    iconName: 'Wind',
    category: 'maintenance',
    longDescription: 'Isınan bilgisayarınız yavaşlar ve ömrü kısalır. Cihazınızı tamamen söküyor, toz bloklarını temizliyor, fan motorunu yağlıyor ve fabrika çıkışı standartlarında yüksek iletkenlikli Arctic MX-6 termal macun uyguluyoruz.'
  },
  {
    id: 's3',
    name: 'Sıvı Teması Temizliği & Onarım',
    description: 'Su, çay veya kahve dökülen cihazlar için acil kurtarma müdahalesi.',
    basePrice: 1500,
    duration: '1-3 İş Günü',
    iconName: 'Droplet',
    category: 'hardware',
    longDescription: 'Sıvı teması durumunda anakartta oluşan korozyon ve oksitlenmeyi önlemek için cihazı özel ultrasonik solüsyon banyolarımızda temizliyor, mikroskop ile hasarlı yolları tespit edip bypass hatları çekerek anakartı kurtarıyoruz.'
  },
  {
    id: 's4',
    name: 'SSD ve RAM Donanım Yükseltme',
    description: 'Yavaş açılan bilgisayarlara yeni nesil NVMe disk yükseltmesi.',
    basePrice: 400,
    duration: '1-3 Saat',
    iconName: 'HardDrive',
    category: 'hardware',
    longDescription: 'Eski nesil mekanik disklerinizi (HDD) yüksek performanslı SSD sürücüleri ile değiştirip RAM kapasitenizi artırarak, sisteminizin 10 kata kadar daha hızlı çalışmasını sağlıyoruz. İşletim sistemi göçürme işlemi dahildir.'
  },
  {
    id: 's5',
    name: 'Sistem Kurulumu & Yazılım Bakım',
    description: 'Windows 10/11 veya macOS temiz kurulumu ve virüs temizleme.',
    basePrice: 600,
    duration: 'Aynı Gün / 3 Saat',
    iconName: 'Monitor',
    category: 'software',
    longDescription: 'Yavaşlayan, kilitlenen veya virüs bulaşan cihazlarınıza verilerinizi kaybetmeden en kararlı Windows veya macOS sürümünü kuruyor, gerekli tüm güvenlik ayarlarını, sürücü güncellemelerini ve performans optimizasyonlarını gerçekleştiriyoruz.'
  },
  {
    id: 's6',
    name: 'Profesyonel Veri Kurtarma',
    description: 'Çöken disklerden ve silinen depolama birimlerinden dosya kurtarma.',
    basePrice: 1200,
    duration: '1-5 İş Günü',
    iconName: 'Database',
    category: 'recovery',
    longDescription: 'Biçimlendirilmiş, çökmüş, elektrik dalgalanmasıyla bozulmuş veya silinmiş hard disklerden, SSD kartlardan, USB belleklerden ve SD kartlardan yüksek başarı oranıyla fotoğraf, video ve değerli dosyalarınızı geri çıkartıyoruz.'
  }
];

export const DEMO_TICKETS: RepairTicket[] = [
  {
    id: 'TS-1004',
    customerName: 'Enes Yılmaz',
    deviceName: 'Asus ROG Strix G15',
    deviceType: 'laptop',
    issueDescription: 'Oyun oynarken aniden kapanıyor, kasa altı el yakacak kadar ısınıyor ve fanlardan traktör gibi ses geliyor.',
    status: 'diagnosed',
    currentStep: 1,
    estimatedCost: 1250,
    costApproved: false,
    createdAt: '10.06.2026',
    serviceType: 'individual',
    notes: [
      'Cihazın fan çıkış ızgaraları tamamen toz keçesi haline gelmiş, hava sirkülasyonu sıfır seviyesinde.',
      'Orijinal işlemci likit metali kurumuş ve sızmış durumda, GPU termal macunu kurumuş.',
      'Arıza Tanımı: Termal Macun yenileme, fan temizliği / rulman yağlaması ve likit metal yenilemesi gerekiyor.',
      'Müşteri onayı bekleniyor. Onaylandığı takdirde hemen işleme başlanacak.'
    ]
  },
  {
    id: 'TS-1005',
    customerName: 'Selin Kaya',
    deviceName: 'MacBook Air M1 (2020)',
    deviceType: 'mac',
    issueDescription: 'Ekranı açıp kapatırken tıkırtı sesi geliyor, ekran serbest kalıp arkaya doğru kontrolsüzce yatıyor.',
    status: 'repairing',
    currentStep: 2,
    estimatedCost: 2200,
    costApproved: true,
    createdAt: '09.06.2026',
    serviceType: 'individual',
    notes: [
      'Fiziksel incelemede sol ve sağ menteşe koruyucularının çatladığı, iç menteşe vidalarının yuvadan söküldüğü gözlemlendi.',
      'Cihaz sahibi aranarak 2200 TL yedek parça + işçilik fiyatı için onay alındı.',
      'Menteşe seti tedarik dükkanından çekildi, kasa içi temizliği ve menteşe hizalaması üzerinde çalışılıyor.',
      'Süreç devam ediyor, gün sonuna kadar tamammanması hedeflenmektedir.'
    ]
  },
  {
    id: 'TS-1006',
    customerName: 'Teknoloji Limited (Ahmet Demir)',
    deviceName: 'Dell PowerEdge T440 Sunucu',
    deviceType: 'desktop',
    issueDescription: 'Günde 2-3 kez mavi ekran veriyor, sunucu aşırı ağır açılıyor ve bazen RAID disklerden birini görmüyor.',
    status: 'ready',
    currentStep: 4,
    estimatedCost: 2950,
    costApproved: true,
    createdAt: '08.06.2026',
    serviceType: 'corporate',
    notes: [
      'Yazılımsal ve donanımsal SAS/SATA testinde, 2. diskin yazma hızının düştüğü ve RAID yapısında uyarı verdiği anlaşıldı.',
      'Kurumsal SLA kapsamında yedek kurumsal disk hazırlandı ve RAID yapısı yeniden senkronize edildi.',
      'Sürücüler ve iDRAC firmware güncellendi, kararlılık testine bırakıldı.',
      'Sunucu 6 saat kesintisiz stres testinden başarıyla geçti. Cihaz teslime hazırdır!'
    ]
  }
];

export const TROUBLESHOOTING_STEPS = {
  start: {
    id: 'start',
    question: 'Bilgisayarınızdaki ana şikayet nedir?',
    options: [
      { text: 'Elektrik almıyor / Hiç tepki yok', nextQuestionId: 'no_power' },
      { text: 'Açılıyor ama ekrana görüntü gelmiyor', nextQuestionId: 'no_display' },
      { text: 'Çok yavaş çalışıyor / Kasılıyor', nextQuestionId: 'slow_pc' },
      { text: 'Aşırı ısınıyor ve kapanıyor', nextQuestionId: 'hot_pc' },
      { text: 'Sıvı döküldü (Su, çay, kahve)', nextQuestionId: 'liquid_spill' }
    ]
  },
  no_power: {
    id: 'no_power',
    question: 'Priz / Şarj adaptörü bağlantısından emin misiniz?',
    options: [
      {
        text: 'Evet, denedim ama kesinlikle tepki yok',
        recommendation: {
          title: 'Anakart Besleme / Şarj Entegresi Arızası',
          description: 'Cihazınızın voltaj kontrol ünitelerinde, giriş soketinde veya gücü dağıtan anakart entegrelerinde kısa devre oluşmuş olabilir. Bu arıza genellikle adaptör dalgalanmalarından kaynaklanır.',
          estimatedCost: '1800 TL - 3500 TL',
          iconName: 'Cpu'
        }
      },
      {
        text: 'Şarj ışıkları yanıyor ama güç tuşu basmıyor',
        recommendation: {
          title: 'Güç Tuşu veya I/O Entegresi Arızası',
          description: 'Klavye altındaki güç butonunun oksitlenmesi veya anakart üzerindeki I/O (Girdi/Çıktı) çipinin kilitlenmesi muhtemeldir. Nispeten daha kolay bir tamir gerektirir.',
          estimatedCost: '800 TL - 1500 TL',
          iconName: 'Cpu'
        }
      }
    ]
  },
  no_display: {
    id: 'no_display',
    question: 'Bilgisayar açıldığında ses veya fan çalışması var mı?',
    options: [
      {
        text: 'Evet, sesler var, ışıklar yanıyor ama ekran kapkara',
        nextQuestionId: 'display_beep'
      },
      {
        text: 'Hayır, fanlar dahi dönmüyor, sadece disk tıkırtısı var',
        recommendation: {
          title: 'RAM / Bellek Temassızlığı Arızası',
          description: 'Bilgisayarınızın RAM modüllerinin ayakları zamanla oksitlenmiş veya darbe sebebiyle yuvasından oynamış olabilir. RAM sökülüp temizlenerek takılmalıdır.',
          estimatedCost: '400 TL - 600 TL',
          iconName: 'Dribbble'
        }
      }
    ]
  },
  display_beep: {
    id: 'display_beep',
    question: 'Kasadan dıt-dıt şeklinde bir uyarı bip sesi geliyor mu?',
    options: [
      {
        text: 'Evet, 3 kısa veya sürekli bip sesi duyuluyor',
        recommendation: {
          title: 'RAM veya Ekran Kartı Donanım Hatası',
          description: 'Anakartın donanım denetimi (POST) sırasında RAM bellekleri veya ekran kartını tanımadığını belirten sesli kodlardır. Genellikle RAM temizliği veya GPU besleme onarımı ile halledilir.',
          estimatedCost: '500 TL - 1200 TL',
          iconName: 'Monitor'
        }
      },
      {
        text: 'Hayır, ses yok ama harici monitöre bağlayınca görüntü geliyor',
        recommendation: {
          title: 'LCD Ekran veya Flex Kablo Arızası',
          description: 'Bilgisayarınız aslında çalışıyor ancak görüntüyü ana panele ileten ultra ince LCD flex kablosu kırılmış veya ekran panelinin kendisi bozulmuş. Panel veya kablo değişimi gerekir.',
          estimatedCost: '1500 TL - 3500 TL (Ekran modeline göre değişir)',
          iconName: 'Monitor'
        }
      }
    ]
  },
  slow_pc: {
    id: 'slow_pc',
    question: 'Cihazınızda eski nesil mekanik disk (HDD) mi var?',
    options: [
      {
        text: 'Evet, yavaşlık diskin tıkırtılı çalışma sesleriyle eşlik ediyor',
        recommendation: {
          title: 'Mekanik Harddisk (HDD) Yoğun Aşınması',
          description: 'Mekanik disklerin ömürleri dolduğunda okuma/yazma hızları 1MB/s değerlerine kadar çakılır. Bilgisayarınıza SSD (Sıfır Mekanik Parça) takıldığında hızı inanılmaz derecede artacaktır.',
          estimatedCost: '1400 TL - 2200 TL (SSD Dahil)',
          iconName: 'HardDrive'
        }
      },
      {
        text: 'Hayır, SSD var ama yine de dosya açarken çok kilitleniyor',
        recommendation: {
          title: 'Yoğun Virüs / İşletim Sistemi Bozulması',
          description: 'Sistem dosyaları zarar görmüş, arka planda madencilik (mining) virüsleri çalışıyor veya gereksiz tonlarca servis belleği işgal ediyor olabilir. Verileriniz tamamen yedeklenerek temiz format atılması önerilir.',
          estimatedCost: '600 TL',
          iconName: 'Monitor'
        }
      }
    ]
  },
  hot_pc: {
    id: 'hot_pc',
    question: 'Bilgisayardan sıcak hava çıkışı var mı ve en son ne zaman temizlendi?',
    options: [
      {
        text: 'Hava üflemiyor, çok ısınıp 10-15 dklık oyunda direkt kapanıyor',
        recommendation: {
          title: 'Kilitlenmiş/Arızalı Kasa Fanı veya Tıkanmış Izgara',
          description: 'Cihazınızın fanı toz ve saç kıllarıyla tamamen kilitlenmiş veya fan motoru bozulmuş. İşlemci aşırı sıcaklığa ulaşınca (100°C) yanmamak için kendini korumaya alıp kapatır. Komple bakım gerekir.',
          estimatedCost: '500 TL - 800 TL',
          iconName: 'Wind'
        }
      },
      {
        text: 'Hava üflüyor ama üflediği hava çok aşırı sıcak ve ses çok fazla',
        recommendation: {
          title: 'Korumasını Yetirmiş Termal Macun & Padler',
          description: 'Cihazın fanları çalışıyor ancak işlemciden soğutucu bakır boruya ısı transferini sağlayan silikon bazlı termal macun kurumuş ve mukavvaya dönmüştür. Arctic MX-6 ile garantili yenileme yapılması gerekir.',
          estimatedCost: '500 TL (Hediye Fan Yağlama)',
          iconName: 'Wind'
        }
      }
    ]
  },
  liquid_spill: {
    id: 'liquid_spill',
    question: 'Sıvı döküldükten sonra hemen bilgisayarı kapattınız mı?',
    options: [
      {
        text: 'Her şeyi prizden çekip hemen kapattım ve bir daha açmadım',
        recommendation: {
          title: 'Acil Oksitlenme ve Temizlik Müdahalesi',
          description: 'Harika bir hamle! Kısa devre oluşma ihtimali çok düşük. Ancak sıvı kalıntıları asidik korozyon yapabileceğinden, cihaz sökülüp alkol bazlı kimyasallarla temizlenmeli ve kurutulmalıdır.',
          estimatedCost: '700 TL - 1200 TL',
          iconName: 'Droplet'
        }
      },
      {
        text: 'Çalışıyordu, kurulamaya çalıştım ama sonra aniden kapandı ve açılmıyor',
        recommendation: {
          title: 'Donanımsal Kısa Devre ve Anakart Hasarı',
          description: 'Maalesef sıvı akımı anakart açıkken tetiklemiş ve kritik besleme entegrelerinde, ram yollarında veya çip altında kısa devreler oluşturmuş. Cihaza kesinlikle elektrik vermeden en yakın zamanda bize getirmelisiniz.',
          estimatedCost: '1500 TL - 4000 TL (Parça arızasına göre değişir)',
          iconName: 'Droplet'
        }
      }
    ]
  }
};
