import { LessonUnit } from '../types';

export const GRADE_5_LESSONS: LessonUnit[] = [
  {
    id: 'g5-u1',
    grade: 5,
    unitNumber: 1,
    title: 'Bilişim Teknolojileri ve Bilgisayar Sistemleri',
    subtitle: 'Donanım, yazılım, giriş-çıkış birimleri ve veri ölçü birimleri',
    duration: '3 Ders Saati',
    accentTheme: 'cobalt',
    imageKey: 'hardware',
    objectives: [
      'Bilişim teknolojilerinin günlük yaşamdaki (eğitim, sağlık, ulaşım, iletişim) yerini kavrar.',
      'Bilgisayarı oluşturan donanım (giriş, çıkış, işlem, depolama) ve yazılım bileşenlerini sınıflandırır.',
      'Dosya, klasör ve temel dosya uzantılarını (.docx, .jpg, .mp3, .pdf) tanıyarak düzenli arşivleme yapar.',
      'Veri depolama birimlerini (Bit, Byte, KB, MB, GB, TB) büyüklük sırasına göre karşılaştırır.',
    ],
    sections: [
      {
        title: '1. Donanım ve Yazılım Nedir?',
        summary:
          'Bir bilgisayar sistemi ancak donanım (fiziksel parçalar) ve yazılım (programlar) uyum içinde çalıştığında görevini yerine getirir.',
        points: [
          'Donanım (Hardware): Bilgisayarın elimizle dokunabildiğimiz, gözümüzle görebildiğimiz tüm fiziksel parçalarıdır. İç donanım (Anakart, İşlemci, RAM, Sabit Disk) ve dış donanım (Klavye, Fare, Monitör, Yazıcı) olarak ikiye ayrılır.',
          'Giriş Birimleri: Bilgisayara veri veya komut göndermemizi sağlar (Klavye, Fare, Mikrofon, Tarayıcı, Kamera).',
          'Çıkış Birimleri: İşlenen bilginin bize sunulmasını sağlar (Monitör, Hoparlör, Yazıcı, Akıllı Tahta Projeksiyonu).',
          'Yazılım (Software): Donanımlara ne yapacağını söyleyen komutlar bütünüdür. Sistem yazılımları (Windows, Pardus, Android) ve uygulama yazılımları (Kelime işlemci, tarayıcı, oyunlar) olarak gruplanır.',
        ],
        keyTerms: [
          { term: 'CPU (İşlemci)', definition: 'Bilgisayarın beynidir; tüm hesaplama ve mantıksal işlemleri yürütür.' },
          { term: 'RAM (Geçici Bellek)', definition: 'Açık programların verilerini elektrik kesilene kadar hızlıca tutar.' },
          { term: 'SSD / Sabit Disk', definition: 'Dosya, fotoğraf ve işletim sistemini kalıcı olarak depolayan birimdir.' },
          { term: 'Pardus', definition: 'TÜBİTAK tarafından geliştirilen yerli ve açık kaynak kodlu işletim sistemidir.' },
        ],
        exampleNote:
          'Sınıf Örneği: Akıllı tahtaya dokunduğumuzda dokunmatik ekran giriş birimi, görüntüyü gördüğümüz ekran ise çıkış birimi olarak görev yapar.',
      },
      {
        title: '2. Dosya, Klasör ve Veri Ölçü Birimleri',
        summary:
          'Bilgisayardaki her bilgi bir dosya olarak saklanır; düzenli çalışmak için klasörler ve anlamlı dosya isimleri kullanırız.',
        points: [
          'Dosya adının sonundaki nokta ve harfler (.docx, .pdf, .png, .mp4) dosya uzantısıdır ve dosyanın hangi programla açılacağını gösterir.',
          'En küçük veri birimi Bit (0 veya 1) iken, 8 Bit bir araya gelerek 1 Byte oluşturur.',
          '1 Kilobyte (KB) = 1024 Byte · 1 Megabyte (MB) = 1024 KB · 1 Gigabyte (GB) = 1024 MB · 1 Terabyte (TB) = 1024 GB.',
        ],
        keyTerms: [
          { term: '.pdf', definition: 'Taşınabilir belge formatı; her cihazda aynı düzende açılır.' },
          { term: '.jpg / .png', definition: 'Sıkıştırılmış görsel ve fotoğraf dosya uzantılarıdır.' },
          { term: 'Bit & Byte', definition: 'Bilgisayarların elektrik sinyallerini 0 ve 1 olarak işlediği temel ölçü birimleridir.' },
        ],
      },
    ],
    valuesNote:
      'Değerler Eğitimi Bağlantısı: Bilgisayar ve akıllı tahta gibi okul araçlarımızı temiz kullanmak, ortak kullanıma saygı göstermek ve kamu malını korumak (emanet bilinci) dijital sorumluluğumuzun bir parçasıdır.',
    widgetType: 'hardware-explorer',
    widgetTitle: 'Etkileşimli Donanım ve Birim Keşif Laboratuvarı',
    widgetDescription:
      'Aşağıdaki kategorilerden birini seçerek donanım parçalarının görevlerini inceleyin ve veri boyutlarını dönüştürün.',
    quiz: [
      {
        id: 'g5-u1-q1',
        question: 'Aşağıdakilerden hangisi bilgisayara dışarıdan bilgi aktarmamızı sağlayan bir GİRİŞ birimidir?',
        options: ['Hoparlör', 'Yazıcı', 'Mikrofon', 'Monitör'],
        correctIndex: 2,
        explanation: 'Mikrofon sesimizi bilgisayara aktardığı için giriş birimidir. Diğerleri çıktı verir.',
      },
      {
        id: 'g5-u1-q2',
        question: 'Bilgisayar kapatıldığında içindeki bilgilerin silindiği geçici ve hızlı bellek hangisidir?',
        options: ['SSD Disk', 'RAM Bellek', 'USB Bellek', 'Anakart'],
        correctIndex: 1,
        explanation: 'RAM geçici bellektir; elektrik kesildiğinde veya bilgisayar kapatıldığında içeriği temizlenir.',
      },
      {
        id: 'g5-u1-q3',
        question: '1024 Megabyte (MB) veri depolama alanı aşağıdakilerden hangisine eşittir?',
        options: ['1 Kilobyte', '1 Terabyte', '1 Gigabyte', '8 Byte'],
        correctIndex: 2,
        explanation: 'Veri birimleri 1024 kat artar: 1024 MB = 1 GB olur.',
      },
    ],
  },
  {
    id: 'g5-u2',
    grade: 5,
    unitNumber: 2,
    title: 'Dijital Vatandaşlık, Etik ve Siber Güvenlik',
    subtitle: 'Bilişim etiği, güçlü parola, telif hakları ve siber zorbalıktan korunma',
    duration: '3 Ders Saati',
    accentTheme: 'emerald',
    imageKey: 'cyber',
    objectives: [
      'İnternet ortamında uyulması gereken bilişim etiği ve dijital nezaket kurallarını uygular.',
      'Kişisel verilerin gizliliğini korur ve tahmin edilmesi zor güçlü parolalar oluşturur.',
      'Siber zorbalık durumlarında nasıl davranması gerektiğini ve kimlerden destek alacağını bilir.',
      'Başkalarının ürettiği eserlere saygı gösterir, telif haklarını ihlal etmez.',
    ],
    sections: [
      {
        title: '1. Bilişim Etiği ve Dijital Ayak İzi',
        summary:
          'Gerçek hayatta nasıl dürüst, nazik ve saygılı davranıyorsak dijital dünyada da aynı ahlaki ilkelere uymalıyız.',
        points: [
          'Dijital Ayak İzi: İnternette yaptığımız aramalar, paylaştığımız fotoğraflar ve yorumlar geride kalıcı izler bırakır.',
          'Bilişim Etiği: Başkasının şifresini izinsiz kullanmamak, kaynak göstermeden ödev kopyalamamak ve kırıcı yorumlar yazmamak temel kurallardır.',
          'Telif Hakkı: Bir kişinin ürettiği yazı, resim, müzik veya yazılımı sahibinin izni olmadan kendi eserimiz gibi paylaşamayız.',
        ],
        keyTerms: [
          { term: 'Dijital Ayak İzi', definition: 'Çevrimiçi ortamda yaptığımız her işlemin bıraktığı veri izidir.' },
          { term: 'Telif Hakkı', definition: 'Eser sahibinin ürettiği içerik üzerindeki yasal haklarıdır.' },
        ],
      },
      {
        title: '2. Güçlü Parola ve Siber Zorbalığa Karşı Tutum',
        summary:
          'Hesaplarımızı korumanın ilk adımı güçlü parolalar kullanmak ve kişisel bilgilerimizi yabancılarla paylaşmamaktır.',
        points: [
          'Güçlü parola en az 8-12 karakter uzunluğunda olmalı; büyük harf, küçük harf, rakam ve özel sembol (!, ?, #, *) içermelidir.',
          'Adımız, doğum tarihimiz, okul numaramız veya "123456" gibi kolay tahmin edilen ifadeler parola olarak seçilmemelidir.',
          'Siber zorbalıkla karşılaştığınızda yanıt vermeyin, ekran görüntüsü alarak kanıt saklayın, kullanıcıyı engelleyin ve mutlaka öğretmeniniz veya ailenizle paylaşın.',
        ],
        keyTerms: [
          { term: 'Siber Zorbalık', definition: 'Dijital araçlar üzerinden bir kişiyi tehdit etmek, alay etmek veya dışlamaktır.' },
          { term: 'Kişisel Veri', definition: 'T.C. kimlik numarası, ev adresi, telefon, okul adı ve fotoğraf gibi bizi tanımlayan bilgilerdir.' },
        ],
      },
    ],
    valuesNote:
      'Değerler Eğitimi Bağlantısı: "Gıybet etmemek, başkalarının mahremiyetini korumak ve güzel söz söylemek" ilkeleri sosyal medya ve sınıf içi mesajlaşma gruplarında da geçerlidir.',
    widgetType: 'password-meter',
    widgetTitle: 'Güçlü Parola Laboratuvarı',
    widgetDescription:
      'Örnek bir parola yazarak hangi güvenlik kurallarını karşıladığını anında test edin (yazdıklarınız kaydedilmez).',
    quiz: [
      {
        id: 'g5-u2-q1',
        question: 'Aşağıdaki parolalardan hangisi güvenlik açısından EN GÜÇLÜ yapıdadır?',
        options: ['ahmet2014', '12345678', 'Bty!5_Kalkan#9', 'imamhatip'],
        correctIndex: 2,
        explanation: 'Büyük-küçük harf, rakam ve özel karakter içeren uzun parolalar tahmin edilemez.',
      },
      {
        id: 'g5-u2-q2',
        question: 'Çevrimiçi bir oyunda tanımadığınız biri size kırıcı mesajlar atarsa ne yapmalısınız?',
        options: [
          'Aynı şekilde karşılık vermelisiniz',
          'Ekran görüntüsü alıp kişiyi engellemeli, ailenize veya öğretmeninize söylemelisiniz',
          'Şifrenizi değiştirip oyuna devam etmelisiniz',
          'Adresinizi yazıp uyarmalısınız',
        ],
        correctIndex: 1,
        explanation: 'Siber zorbalıkta tartışmaya girilmez; kanıt alınır, engellenir ve güvendiğimiz yetişkinlerden destek alınır.',
      },
      {
        id: 'g5-u2-q3',
        question: 'Ödevimizde internetten aldığımız bir bilginin kaynağını yazmamız hangi kavrama saygıdır?',
        options: ['Veri sıkıştırma', 'Telif hakkı ve bilişim etiği', 'Hız aşımı', 'Algoritma'],
        correctIndex: 1,
        explanation: 'Başkalarının emeğine kaynak göstererek saygı duymak telif hakkı ve bilişim etiğinin gereğidir.',
      },
    ],
  },
  {
    id: 'g5-u3',
    grade: 5,
    unitNumber: 3,
    title: 'İletişim Teknolojileri ve Etkili Arama',
    subtitle: 'Arama motoru operatörleri, bilgi doğrulama ve e-posta kuralları',
    duration: '2 Ders Saati',
    accentTheme: 'teal',
    imageKey: 'classroom',
    objectives: [
      'Arama motorlarında tırnak işareti, site: ve filetype: operatörlerini kullanarak doğru sonuca hızlı ulaşır.',
      'İnternetteki her bilginin doğru olmadığını fark eder; güvenilir kaynakları (.gov.tr, .edu.tr) ayırt eder.',
      'E-posta adresinin yapısını ve resmi e-posta yazım kurallarını uygular.',
    ],
    sections: [
      {
        title: '1. Arama Motorlarını Akıllıca Kullanma',
        summary:
          'İnternette milyonlarca sayfa arasından aradığımız doğru bilgiyi bulmak için özel arama teknikleri kullanırız.',
        points: [
          'Tam İfade Arama ("..."): Aradığınız kelimelerin tam olarak aynı sırayla geçmesini sağlar. Örnek: "Türkiye Yüzyılı Maarif Modeli".',
          'Site İçi Arama (site:): Yalnızca belirli bir web sitesinde arama yapar. Örnek: kesirler site:eba.gov.tr.',
          'Dosya Türü Arama (filetype:): Yalnızca PDF veya sunum dosyalarını bulur. Örnek: algoritma filetype:pdf.',
          'Hariç Tutma (-): İstenmeyen kelimeleri sonuçlardan çıkarır. Örnek: elma -telefon.',
        ],
        keyTerms: [
          { term: '.gov.tr', definition: 'Devlet kurumlarına ait resmi web sitelerinin alan adı uzantısıdır.' },
          { term: '.edu.tr', definition: 'Üniversite ve yükseköğretim kurumlarına ait güvenilir uzantıdır.' },
          { term: '.k12.tr', definition: 'Türkiye’deki ilk, orta ve lise düzeyindeki okulların resmi uzantısıdır.' },
        ],
      },
      {
        title: '2. E-Posta ve Çevrimiçi İletişim Kuralları',
        summary:
          'Elektronik posta (e-posta), dijital ortamda belge ve mesaj göndermenin en yaygın ve resmi yollarından biridir.',
        points: [
          'Bir e-posta adresi kullanıcı_adı @ servis_sağlayıcı şeklinde oluşur. Örnek: ogrenci@okul.k12.tr.',
          'Konu (Subject) satırı mutlaka doldurulmalı, mesaj kısa, anlaşılır ve saygılı bir selamlama ile yazılmalıdır.',
          'Tanımadığımız kişilerden gelen eklenti (.exe, .zip) veya bağlantılara kesinlikle tıklanmamalıdır.',
        ],
        keyTerms: [
          { term: 'Kime (To)', definition: 'E-postanın gönderileceği ana alıcı adresinin yazıldığı bölümdür.' },
          { term: 'Ek (Attachment)', definition: 'E-posta ile birlikte gönderilen belge, sunu veya görsel dosyasıdır.' },
        ],
      },
    ],
    valuesNote:
      'Değerler Eğitimi Bağlantısı: Kaynağı belli olmayan haberleri araştırmadan paylaşmamak (teyit bilinci), doğru bilgiyi yaymak açısından hem dini hem insani bir sorumluluktur.',
    widgetType: 'search-operators',
    widgetTitle: 'Akıllı Arama Sorgusu Oluşturucu',
    widgetDescription:
      'Konu, site kısıtlaması ve dosya türünü seçerek profesyonel arama motoru sorgusunun nasıl oluştuğunu inceleyin.',
    quiz: [
      {
        id: 'g5-u3-q1',
        question: 'Sadece EBA web sitesi içinde "donanım" kelimesini aramak için hangi ifade yazılmalıdır?',
        options: ['donanım +eba', 'donanım site:eba.gov.tr', 'donanım filetype:eba', '"eba donanım"'],
        correctIndex: 1,
        explanation: 'site: operatörü aramayı yalnızca belirtilen alan adı içinde sınırlar.',
      },
      {
        id: 'g5-u3-q2',
        question: 'Aşağıdaki web sitesi uzantılarından hangisi resmi bir devlet kurumunu gösterir?',
        options: ['.com', '.net', '.gov.tr', '.org'],
        correctIndex: 2,
        explanation: '.gov.tr (Government) devlet kurumlarına ait resmi uzantıdır.',
      },
      {
        id: 'g5-u3-q3',
        question: 'E-posta gönderirken mesajın ne hakkında olduğunu özetleyen kısım hangisidir?',
        options: ['Ek Dosya', 'Konu', 'Şifre', 'İmza'],
        correctIndex: 1,
        explanation: 'Konu satırı alıcının e-postayı açmadan önce içeriğini anlamasını sağlar.',
      },
    ],
  },
  {
    id: 'g5-u4',
    grade: 5,
    unitNumber: 4,
    title: 'Görsel İşleme ve Kelime İşlemci Programları',
    subtitle: 'Piksel, çözünürlük, vektör görseller ve metin belgesi biçimlendirme',
    duration: '3 Ders Saati',
    accentTheme: 'amber',
    imageKey: 'classroom',
    objectives: [
      'Dijital görsellerin piksel adı verilen küçük renkli karelerden oluştuğunu açıklar.',
      'Bitmap (piksel tabanlı) ve vektörel görseller arasındaki farkı örneklerle gösterir.',
      'Kelime işlemci programında yazı tipi, hizalama, tablo ve görsel ekleme araçlarını kullanır.',
    ],
    sections: [
      {
        title: '1. Piksel, Çözünürlük ve Görsel Türleri',
        summary:
          'Ekranlarda gördüğümüz her fotoğraf aslında binlerce küçük renkli noktanın yan yana dizilmesiyle oluşur.',
        points: [
          'Piksel: Dijital görüntüyü oluşturan en küçük renkli kare birimidir. Piksel sayısı arttıkça çözünürlük ve netlik artar.',
          'Bitmap (Piksel Tabanlı) Görseller (.jpg, .png): Çok büyütüldüğünde kareler belirginleşir ve görüntü bulanıklaşır.',
          'Vektörel Görseller (.svg): Matematiksel çizgilerle tanımlanır; ne kadar büyütülürse büyütülsün kalitesi bozulmaz (logolar için idealdir).',
        ],
        keyTerms: [
          { term: 'Piksel', definition: 'Picture Element sözcüklerinden türetilen en küçük görüntü birimidir.' },
          { term: 'Çözünürlük', definition: 'Bir ekrandaki veya görseldeki toplam piksel sayısıdır (örn. 1920x1080).' },
        ],
      },
      {
        title: '2. Kelime İşlemci (Metin Belgesi) Düzenleme',
        summary:
          'Ödevlerimizi, dilekçelerimizi ve afişlerimizi kelime işlemci yazılımlarıyla (LibreOffice Writer, Microsoft Word vb.) düzenli hazırlarız.',
        points: [
          'Biçimlendirme: Başlıkları belirgin yapmak için Kalın (K), vurgular için İtalik (T) ve okunaklı yazı tipi boyutları kullanılır.',
          'Kısayollar: Ctrl+C (Kopyala), Ctrl+V (Yapıştır), Ctrl+Z (Geri Al), Ctrl+S (Kaydet) çalışmayı hızlandırır.',
          'Sayfa Düzeni: Kenar boşlukları, tablo ekleme ve madde işaretleri belgenin anlaşılırlığını artırır.',
        ],
        keyTerms: [
          { term: 'Ctrl + Z', definition: 'Yapılan son işlemi geri almak için kullanılan evrensel klavye kısayoludur.' },
          { term: 'Hizalama', definition: 'Metni sola, sağa, ortaya veya iki yana yaslama düzenidir.' },
        ],
      },
    ],
    valuesNote:
      'Değerler Eğitimi Bağlantısı: Hazırladığımız belgelerde tertipli, özenli ve anlaşılır olmak estetik zevkimizi ve işimize verdiğimiz değeri yansıtır.',
    widgetType: 'pixel-canvas',
    widgetTitle: 'Etkileşimli 8x8 Piksel Çizim Tahtası',
    widgetDescription:
      'Karelere dokunarak kendi piksel sanatınızı çizin ve bilgisayarın görselleri nasıl hücrelere ayırdığını görün.',
    quiz: [
      {
        id: 'g5-u4-q1',
        question: 'Dijital bir fotoğrafı çok fazla büyüttüğümüzde karşımıza çıkan küçük renkli karelere ne ad verilir?',
        options: ['Vektör', 'Piksel', 'Tablo', 'Klasör'],
        correctIndex: 1,
        explanation: 'Görselleri oluşturan en küçük renkli kare birimlere piksel denir.',
      },
      {
        id: 'g5-u4-q2',
        question: 'Kelime işlemcide yanlışlıkla sildiğimiz bir yazıyı geri getirmek için hangi kısayol tuşlarını kullanırız?',
        options: ['Ctrl + C', 'Ctrl + P', 'Ctrl + Z', 'Ctrl + X'],
        correctIndex: 2,
        explanation: 'Ctrl + Z kısayolu son yapılan işlemi geri alır.',
      },
      {
        id: 'g5-u4-q3',
        question: 'Ne kadar büyütülürse büyütülsün kenarları bozulmayan görsel türü hangisidir?',
        options: ['Vektörel görsel', 'Düşük çözünürlüklü JPEG', 'Ekran görüntüsü', 'GIF animasyon'],
        correctIndex: 0,
        explanation: 'Vektörel görseller matematiksel çizgilerle saklandığı için büyütünce piksellenme olmaz.',
      },
    ],
  },
  {
    id: 'g5-u5',
    grade: 5,
    unitNumber: 5,
    title: 'Problem Çözme ve Algoritma Temelleri',
    subtitle: 'Algoritma adımları, akış şeması sembolleri ve blok kodlamaya giriş',
    duration: '4 Ders Saati',
    accentTheme: 'indigo',
    imageKey: 'coding',
    objectives: [
      'Günlük hayatta karşılaştığı problemleri küçük adımlara ayırarak çözer (bilgi işlemsel düşünme).',
      'Belirli bir işi gerçekleştirmek için adım adım sıralı algoritma yazar.',
      'Akış şemalarındaki Başla/Bitir, İşlem, Girdi/Çıktı ve Karar sembollerini tanır.',
      'Sabit ve değişken kavramlarını günlük örneklerle açıklar.',
    ],
    sections: [
      {
        title: '1. Algoritma Nedir?',
        summary:
          'Algoritma, bir problemi çözmek veya bir amaca ulaşmak için izlenen mantıklı, sıralı ve net adımlar bütünüdür.',
        points: [
          'Her algoritmanın mutlaka bir Başlangıç ve bir Bitiş adımı vardır.',
          'Adımlar açık ve net olmalıdır; sıralama değişirse sonuç da değişebilir (örn. önce çorap, sonra ayakkabı giyilir).',
          'Günlük hayattaki yemek tarifleri, abdest alma sırası veya okula hazırlanma adımları birer algoritmadır.',
        ],
        keyTerms: [
          { term: 'Algoritma', definition: 'Bir problemi çözmek için izlenen başı ve sonu belli adım dizisidir.' },
          { term: 'Değişken', definition: 'Program çalışırken içinde farklı değerler saklayabilen veri kutusudur (örn. Puan, Skor).' },
        ],
      },
      {
        title: '2. Akış Şeması Sembolleri',
        summary:
          'Algoritmanın görsel sembollerle ifade edilmesine akış şeması (flowchart) denir.',
        points: [
          'Elips (Başla / Bitir): Algoritmanın başlangıç ve bitiş noktasını gösterir.',
          'Dikdörtgen (İşlem): Toplama, çıkarma veya bir eylemi gerçekleştirme adımını gösterir.',
          'Paralelkenar (Girdi / Çıktı): Kullanıcıdan veri alma veya ekrana sonuç yazdırma işlemidir.',
          'Eşkenar Dörtgen (Karar / Koşul): Evet/Hayır şeklinde iki yöne ayrılan karar noktasıdır (örn. "Yağmur yağıyor mu?").',
        ],
        keyTerms: [
          { term: 'Akış Şeması', definition: 'Algoritma adımlarının standart geometrik şekiller ve oklarla gösterimidir.' },
          { term: 'Koşul (Eğer)', definition: 'Bir şartın doğru olup olmamasına göre akışın yönünü belirleyen yapıdır.' },
        ],
      },
    ],
    valuesNote:
      'Değerler Eğitimi Bağlantısı: Planlı hareket etmek, işleri sıraya koymak ve sabırla adım adım ilerlemek hem yazılım geliştirmede hem de günlük hayatımızda başarıyı getirir.',
    widgetType: 'flowchart-stepper',
    widgetTitle: 'Adım Adım Akış Şeması İnceleyici',
    widgetDescription:
      'Örnek bir günlük problemin akış şemasında nasıl adım adım işlediğini ileri tuşuna basarak gözlemleyin.',
    quiz: [
      {
        id: 'g5-u5-q1',
        question: 'Akış şemalarında "Başla" ve "Bitir" adımları hangi geometrik şekille gösterilir?',
        options: ['Kare', 'Elips (Oval)', 'Eşkenar Dörtgen', 'Üçgen'],
        correctIndex: 1,
        explanation: 'Algoritmanın başlangıcı ve bitişi her zaman elips (oval) şekliyle gösterilir.',
      },
      {
        id: 'g5-u5-q2',
        question: '"Sınav notu 50’den büyük mü?" gibi Evet/Hayır cevabı aranan karar sorularında hangi şekil kullanılır?',
        options: ['Eşkenar Dörtgen (Baklava)', 'Elips', 'Dikdörtgen', 'Daire'],
        correctIndex: 0,
        explanation: 'Karar ve koşul karşılaştırmaları eşkenar dörtgen (baklava dilimi) ile gösterilir.',
      },
      {
        id: 'g5-u5-q3',
        question: 'Bir oyunda oyuncunun topladığı puanın saklandığı ve sürekli güncellenen kavrama ne denir?',
        options: ['Sabit', 'Uzantı', 'Değişken', 'Modem'],
        correctIndex: 2,
        explanation: 'Değişkenler oyun veya program boyunca değeri değişebilen verileri (puan, can, süre) tutar.',
      },
    ],
  },
];
