import { LessonUnit } from '../types';

export const GRADE_6_LESSONS: LessonUnit[] = [
  {
    id: 'g6-u1',
    grade: 6,
    unitNumber: 1,
    title: 'İşletim Sistemleri ve Bilgisayar Ağları',
    subtitle: 'Açık kaynak yazılımlar, dosya yönetimi ve ağ iletişim temelleri',
    duration: '3 Ders Saati',
    accentTheme: 'indigo',
    imageKey: 'hardware',
    objectives: [
      'İşletim sisteminin donanım ile kullanıcı arasındaki köprü görevini açıklar.',
      'Açık kaynak kodlu ve kapalı kaynak (lisanslı) yazılımları karşılaştırır.',
      'Bilgisayar ağlarının (LAN, WAN) çalışma mantığını, modem, yönlendirici ve IP adresini kavrar.',
    ],
    sections: [
      {
        title: '1. İşletim Sistemleri ve Açık Kaynak Dünyası',
        summary:
          'İşletim sistemi, bilgisayar açıldığı anda donanımları yöneten ve diğer tüm uygulamaların çalışmasını sağlayan ana yazılımdır.',
        points: [
          'Yaygın Masaüstü İşletim Sistemleri: Windows, Pardus (Linux tabanlı yerli sistem), macOS.',
          'Mobil İşletim Sistemleri: Android ve iOS.',
          'Açık Kaynak Yazılım: Kaynak kodları herkesin incelemesine ve geliştirmesine açık, genellikle ücretsiz yazılımlardır (Pardus, LibreOffice, Scratch, GIMP).',
          'Kapalı Kaynak (Ticari) Yazılım: Kaynak kodları gizli olan ve lisans satın alınarak kullanılan yazılımlardır.',
        ],
        keyTerms: [
          { term: 'İşletim Sistemi', definition: 'Donanım ile kullanıcı arasındaki iletişimi kuran temel sistem yazılımıdır.' },
          { term: 'Açık Kaynak', definition: 'Kodları paylaşılabilen, topluluk tarafından geliştirilebilen özgür yazılım modelidir.' },
        ],
      },
      {
        title: '2. Bilgisayar Ağları ve İnternet Altyapısı',
        summary:
          'İki veya daha fazla cihazın bilgi ve kaynak paylaşmak amacıyla birbirine bağlanmasına bilgisayar ağı denir.',
        points: [
          'LAN (Yerel Alan Ağı): Okul bilişim sınıfı veya ev içindeki cihazları birbirine bağlayan ağdır.',
          'WAN (Geniş Alan Ağı): Şehirleri ve ülkeleri birbirine bağlayan ağlardır; İnternet en büyük WAN örneğidir.',
          'IP Adresi: Ağ üzerindeki her cihazın kimlik numarasıdır; verinin doğru adrese ulaşmasını sağlar.',
          'Modem ve Yönlendirici (Router): İnternet sinyalini cihazların anlayacağı dile çevirir ve veri paketlerini doğru cihaza yönlendirir.',
        ],
        keyTerms: [
          { term: 'IP Adresi', definition: 'Ağdaki cihazlara verilen benzersiz sayısal adres (örn. 192.168.1.10).' },
          { term: 'Veri Paketi', definition: 'Ağ üzerinden gönderilirken küçük parçalara bölünen bilgi birimidir.' },
        ],
      },
    ],
    valuesNote:
      'Değerler Eğitimi Bağlantısı: Açık kaynak topluluklarında olduğu gibi bilgiyi paylaşmak, üretken olmak ve millî teknoloji hamlesine katkı sağlamak ortak geleceğimizi güçlendirir.',
    widgetType: 'network-packet',
    widgetTitle: 'Ağ Veri Paketi Yolculuğu Simülatörü',
    widgetDescription:
      'Bilgisayarınızdan çıkan bir veri paketinin Modem ve Yönlendirici üzerinden EBA sunucusuna nasıl ulaştığını adım adım izleyin.',
    quiz: [
      {
        id: 'g6-u1-q1',
        question: 'Bir okulun bilişim sınıfındaki bilgisayarların birbirine ve yazıcıya bağlandığı ağ türü hangisidir?',
        options: ['WAN (Geniş Alan Ağı)', 'LAN (Yerel Alan Ağı)', 'Bluetooth', 'CPU'],
        correctIndex: 1,
        explanation: 'Aynı bina veya sınıf içindeki yerel bağlantılar LAN (Yerel Alan Ağı) olarak adlandırılır.',
      },
      {
        id: 'g6-u1-q2',
        question: 'Aşağıdakilerden hangisi TÜBİTAK tarafından geliştirilen açık kaynaklı işletim sistemidir?',
        options: ['Windows 11', 'macOS', 'Pardus', 'iOS'],
        correctIndex: 2,
        explanation: 'Pardus, ülkemizde geliştirilen Linux tabanlı açık kaynaklı bir işletim sistemidir.',
      },
      {
        id: 'g6-u1-q3',
        question: 'Ağdaki her cihazın birbirini tanımasını sağlayan benzersiz kimlik numarasına ne denir?',
        options: ['Dosya uzantısı', 'Piksel', 'IP Adresi', 'Modem'],
        correctIndex: 2,
        explanation: 'IP adresi, internete veya yerel ağa bağlanan her cihazın ağ üzerindeki adresidir.',
      },
    ],
  },
  {
    id: 'g6-u2',
    grade: 6,
    unitNumber: 2,
    title: 'Siber Tehditler ve Bilinçli Medya Okuryazarlığı',
    subtitle: 'Zararlı yazılımlar, oltalama saldırıları, iki faktörlü doğrulama ve dijital denge',
    duration: '3 Ders Saati',
    accentTheme: 'teal',
    imageKey: 'cyber',
    objectives: [
      'Virüs, solucan, truva atı ve fidye yazılımı gibi zararlı yazılım türlerini ayırt eder.',
      'Oltalama (phishing) tuzaklarını ve sahte web adreslerini fark ederek önlem alır.',
      'İki faktörlü doğrulamanın (2FA) hesap güvenliğindeki önemini açıklar.',
      'Ekran süresi yönetimi ile sağlıklı dijital yaşam dengesi kurar.',
    ],
    sections: [
      {
        title: '1. Zararlı Yazılımlar ve Oltalama (Phishing)',
        summary:
          'İnternette karşımıza çıkan cazip teklifler veya bilinmeyen dosyalar cihazımıza ve hesaplarımıza zarar verebilir.',
        points: [
          'Oltalama (Phishing): Banka, okul veya popüler oyun firması gibi görünerek şifre ve kart bilgilerinizi çalmaya çalışan sahte mesajlardır.',
          'Truva Atı (Trojan): Yararlı bir program veya ücretsiz oyun gibi görünüp arka planda gizlice bilgi çalan zararlı yazılımdır.',
          'Fidye Yazılımı (Ransomware): Bilgisayardaki tüm dosyaları şifreleyerek açmak için para talep eden tehlikeli saldırı türüdür.',
          'Korunma: Antivirüs kullanmak, işletim sistemini güncel tutmak ve HTTPS kilit simgesi olmayan sayfalara şifre girmemek gerekir.',
        ],
        keyTerms: [
          { term: 'Phishing (Oltalama)', definition: 'Sahte e-posta/SMS ile kullanıcıyı kandırıp parola çalma yöntemidir.' },
          { term: '2FA (İki Faktörlü Doğrulama)', definition: 'Parolaya ek olarak telefonunuza gelen tek kullanımlık kod ile giriş güvenliği sağlamaktır.' },
        ],
      },
      {
        title: '2. Medya Okuryazarlığı ve Dijital Denge',
        summary:
          'Teknolojiyi amaçlı kullanmak ve ekran başında geçirdiğimiz zamanı kontrol altında tutmak sağlığımız için şarttır.',
        points: [
          'Yanlış Bilgi (Dezenformasyon): Heyecan verici veya korkutucu başlıklarla tıklama tuzağı (clickbait) kuran içerikleri resmi kaynaklardan doğrulamalıyız.',
          'Dijital Denge: Ders çalışma, uyku, fiziksel hareket ve ailemizle geçirilen vakit ekran süresi yüzünden aksamamalıdır.',
        ],
        keyTerms: [
          { term: 'Tıklama Tuzağı', definition: 'Merak uyandıran abartılı başlıklarla kullanıcıyı siteye çekme tekniğidir.' },
          { term: 'HTTPS', definition: 'Web sitesi ile tarayıcı arasındaki iletişimin şifreli ve güvenli olduğunu gösterir.' },
        ],
      },
    ],
    valuesNote:
      'Değerler Eğitimi Bağlantısı: Zamanın kıymetini bilmek, teknolojiye bağımlı olmak yerine teknolojiyi hayırlı işlerde araç olarak kullanmak irade terbiyesinin temelidir.',
    widgetType: 'phishing-inspector',
    widgetTitle: 'Oltalama (Phishing) E-Posta Müfettişi',
    widgetDescription:
      'Aşağıdaki şüpheli e-posta örneğindeki 3 tehlike işaretini bulup üzerine dokunun.',
    quiz: [
      {
        id: 'g6-u2-q1',
        question: 'Hesabınıza giriş yaparken şifrenize ek olarak telefonunuza SMS kodu gelmesi hangi güvenlik önlemidir?',
        options: ['Sıkıştırma', 'İki Faktörlü Doğrulama (2FA)', 'Vektör Çizim', 'Dosya Yedekleme'],
        correctIndex: 1,
        explanation: 'İki faktörlü doğrulama (2FA), şifreniz ele geçirilse bile ikinci bir onay katmanı sağlar.',
      },
      {
        id: 'g6-u2-q2',
        question: 'Faydalı bir oyun yaması gibi görünüp bilgisayara gizlice zarar veren yazılım türü hangisidir?',
        options: ['Truva Atı (Trojan)', 'Kelime İşlemci', 'Açık Kaynak', 'Tarayıcı'],
        correctIndex: 0,
        explanation: 'Truva atı zararsız bir dosya kılığına girerek sisteme sızar.',
      },
      {
        id: 'g6-u2-q3',
        question: '"Tebrikler! 5000 Altın Kazandınız, hemen şifrenizi girin" mesajı ne tür bir saldırıdır?',
        options: ['Donanım hatası', 'Oltalama (Phishing)', 'Algoritma', 'Yedekleme'],
        correctIndex: 1,
        explanation: 'Sahte ödül veya aciliyet hissi oluşturarak şifre çalmaya çalışan saldırılara oltalama (phishing) denir.',
      },
    ],
  },
  {
    id: 'g6-u3',
    grade: 6,
    unitNumber: 3,
    title: 'Elektronik Tablolama ve Etkili Sunumlar',
    subtitle: 'Hücre adresleme, TOPLA-ORTALAMA formülleri ve grafik oluşturma',
    duration: '3 Ders Saati',
    accentTheme: 'emerald',
    imageKey: 'classroom',
    objectives: [
      'Elektronik tablolama programında satır, sütun ve hücre adresi (A1, B3) mantığını kavrar.',
      '=TOPLA, =ORTALAMA, =MAK, =MİN ve =EĞER fonksiyonlarını gerçek veriler üzerinde kullanır.',
      'Tablo verilerini uygun grafiklere (sütun, pasta, çizgi) dönüştürerek yorumlar.',
    ],
    sections: [
      {
        title: '1. Hücre Adresleri ve Temel Formüller',
        summary:
          'Elektronik tablolama programları (LibreOffice Calc, Excel, Google E-Tablolar) sayılarla hızlı hesaplamalar ve analizler yapmamızı sağlar.',
        points: [
          'Sütunlar harflerle (A, B, C), satırlar rakamlarla (1, 2, 3) gösterilir. Kesiştikleri kutuya Hücre (örn. B2) denir.',
          'Her formül veya fonksiyon mutlaka Eşittir (=) işareti ile başlar.',
          '=TOPLA(B2:B5): B2 ile B5 arasındaki tüm hücreleri toplar.',
          '=ORTALAMA(B2:B5): Seçilen aralıktaki sayıların aritmetik ortalamasını hesaplar.',
          '=MAK(...) en büyük değeri, =MİN(...) en küçük değeri bulur.',
        ],
        keyTerms: [
          { term: 'Hücre Aralığı (B2:B5)', definition: 'İki nokta üst üste kullanılarak belirtilen ardışık hücre grubudur.' },
          { term: '=EĞER(koşul; doğruysa; yanlışsa)', definition: 'Şarta göre hücreye farklı sonuç yazdıran karar fonksiyonudur.' },
        ],
      },
      {
        title: '2. Etkili Sunum Hazırlama İlkeleri',
        summary:
          'Sunum slaytları konuşmacının yerine geçmemeli; az metin ve güçlü görsellerle anlatımı desteklemelidir.',
        points: [
          'Her slaytta tek bir ana fikir olmalı, uzun paragraflar yerine kısa maddeler kullanılmalıdır (6x6 kuralı).',
          'Arka plan ile yazı rengi arasında yüksek kontrast (okunabilirlik) bulunmalıdır.',
          'Karmaşık sayısal veriler tablo yerine Sütun veya Pasta grafiklerle görselleştirilmelidir.',
        ],
        keyTerms: [
          { term: 'Pasta Grafik', definition: 'Bir bütünün yüzdelik dilimlerini göstermek için en uygun grafik türüdür.' },
          { term: 'Sütun Grafik', definition: 'Farklı kategorilerdeki değerleri yan yana karşılaştırmak için kullanılır.' },
        ],
      },
    ],
    valuesNote:
      'Değerler Eğitimi Bağlantısı: Verileri çarpıtmadan, doğru hesaplayarak ve açıkça sunmak bilimsel dürüstlüğün gereğidir.',
    widgetType: 'spreadsheet-lab',
    widgetTitle: 'Canlı Elektronik Tablolama Laboratuvarı',
    widgetDescription:
      'Öğrenci puanlarını değiştirin; =TOPLA, =ORTALAMA, =MAK ve =MİN formüllerinin sonuçları nasıl otomatik güncellediğini görün.',
    quiz: [
      {
        id: 'g6-u3-q1',
        question: 'Elektronik tablolama programında bütün formüller hangi işaretle başlamak zorundadır?',
        options: ['#', '=', '@', '&'],
        correctIndex: 1,
        explanation: 'Tablolama programları hücredeki ifadenin bir formül olduğunu "=" işaretiyle anlar.',
      },
      {
        id: 'g6-u3-q2',
        question: 'C1 hücresinden C6 hücresine kadar olan sayıların ortalamasını bulan doğru formül hangisidir?',
        options: ['ORTALAMA(C1:C6)', '=TOPLA(C1;C6)', '=ORTALAMA(C1:C6)', '=MAK(C1:C6)'],
        correctIndex: 2,
        explanation: 'Başında "=" bulunmalı ve aralık ":" ile belirtilmelidir: =ORTALAMA(C1:C6).',
      },
      {
        id: 'g6-u3-q3',
        question: 'Bir sınıfın kitap okuma oranlarını yüzdelik dilimler halinde göstermek için en uygun grafik hangisidir?',
        options: ['Pasta Grafik', 'Kelime İşlemci', 'Ses Dosyası', 'Akış Şeması'],
        correctIndex: 0,
        explanation: 'Pasta grafik bir bütün içindeki payları ve yüzdeleri net biçimde gösterir.',
      },
    ],
  },
  {
    id: 'g6-u4',
    grade: 6,
    unitNumber: 4,
    title: 'Ses, Video İşleme ve Dijital Hikâye Anlatımı',
    subtitle: 'Çoklu ortam formatları, Creative Commons lisansları ve kurgu temelleri',
    duration: '2 Ders Saati',
    accentTheme: 'amber',
    imageKey: 'classroom',
    objectives: [
      'Ses (.mp3, .wav) ve video (.mp4, .avi) dosya formatlarının kullanım alanlarını ayırt eder.',
      'Creative Commons (CC) telif lisanslarını okuyarak yasal ve ücretsiz medya kaynakları seçer.',
      'Metin, ses ve görselleri birleştirerek eğitici dijital hikâye kurgusu planlar.',
    ],
    sections: [
      {
        title: '1. Ses ve Video Dosya Formatları',
        summary:
          'Çoklu ortam (multimedya) projelerinde kalite ve dosya boyutu dengesi için doğru format seçilir.',
        points: [
          '.MP3: Küçük dosya boyutlu yaygın ses formatıdır; web ve sunumlar için idealdir.',
          '.WAV: Sıkıştırılmamış yüksek kaliteli ses formatıdır; dosya boyutu büyüktür.',
          '.MP4: Hem yüksek görüntü kalitesi sunan hem de dosya boyutunu küçük tutan en yaygın video formatıdır.',
        ],
        keyTerms: [
          { term: 'Çoklu Ortam', definition: 'Metin, görsel, ses ve videonun bir arada kullanıldığı dijital içeriklerdir.' },
          { term: 'Zaman Çizelgesi (Timeline)', definition: 'Video düzenleme programlarında ses ve görüntü katmanlarının sıralandığı alandır.' },
        ],
      },
      {
        title: '2. Creative Commons (CC) Lisansları',
        summary:
          'İnternetteki her ücretsiz içerik sınırsızca kullanılamaz; Creative Commons simgeleri izin koşullarını belirtir.',
        points: [
          'BY (Atıf): Eseri kullanabilirsin ancak sahibinin adını mutlaka belirtmelisin.',
          'NC (Ticari Olmayan): Eseri para kazanma amacı dışında, örneğin okul ödevinde kullanabilirsin.',
          'ND (Türetilemez): Eseri değiştirmeden olduğu gibi kullanmalısın.',
          'SA (Aynı Lisansla Paylaş): Yeni eseri de aynı açık lisansla paylaşmalısın.',
        ],
        keyTerms: [
          { term: 'Public Domain (CC0)', definition: 'Hiçbir kısıtlama olmadan serbestçe kullanılabilen kamu malı eserlerdir.' },
          { term: 'Atıf Yapmak', definition: 'Kullandığımız görsel veya müziğin oluşturucusuna kaynakça ile teşekkür etmektir.' },
        ],
      },
    ],
    valuesNote:
      'Değerler Eğitimi Bağlantısı: Üretilen içeriklerde kul hakkına riayet etmek (lisans kurallarına uymak) ve faydalı, güzel hikâyeler üretmek önemlidir.',
    widgetType: 'cc-license-builder',
    widgetTitle: 'Creative Commons Lisans Rehberi',
    widgetDescription:
      'Lisans koşullarını açıp kapatarak oluşan CC lisans kodunun ne anlama geldiğini keşfedin.',
    quiz: [
      {
        id: 'g6-u4-q1',
        question: 'İnternet ve mobil cihazlarda küçük boyutu ve yüksek uyumu nedeniyle en sık tercih edilen video uzantısı hangisidir?',
        options: ['.docx', '.mp4', '.xlsx', '.png'],
        correctIndex: 1,
        explanation: '.mp4 günümüzde web, akıllı tahta ve telefonlarda en yaygın çalışan video formatıdır.',
      },
      {
        id: 'g6-u4-q2',
        question: 'Creative Commons lisansında "NC" kısaltması ne anlama gelir?',
        options: [
          'İnternetsiz kullanım',
          'Ticari amaçla (para kazanmak için) kullanılamaz',
          'Sadece ses dosyaları',
          'Değişiklik yapılamaz',
        ],
        correctIndex: 1,
        explanation: 'NC (Non-Commercial) eserin ticari olmayan, örneğin eğitim amaçlı kullanılabileceğini gösterir.',
      },
      {
        id: 'g6-u4-q3',
        question: 'Bir videoda ses ve görüntü parçalarının art arda yerleştirildiği düzenleme alanına ne denir?',
        options: ['Hücre adresi', 'Zaman çizelgesi (Timeline)', 'Anakart', 'Tarayıcı'],
        correctIndex: 1,
        explanation: 'Video kurgu programlarında klipler zaman çizelgesi (timeline) üzerinde sıralanır.',
      },
    ],
  },
  {
    id: 'g6-u5',
    grade: 6,
    unitNumber: 5,
    title: 'Blok Tabanlı Programlama ve Oyun Tasarımı',
    subtitle: 'Döngüler, karar yapıları, koordinat düzlemi ve hata ayıklama (debugging)',
    duration: '4 Ders Saati',
    accentTheme: 'cobalt',
    imageKey: 'coding',
    objectives: [
      'Tekrarlayan işlemleri "Sürekli Tekrarla" veya "10 Defa Tekrarla" döngüleriyle kısaltır.',
      'İç içe koşul (Eğer - Değilse) ve operatör bloklarını (ve, veya, değil) kullanarak karar mekanizmaları kurar.',
      'Sahne üzerindeki kuklaları (x, y) koordinat düzlemi ile konumlandırır ve hareket ettirir.',
      'Programdaki mantık veya yazım hatalarını tespit ederek düzeltir (hata ayıklama / debugging).',
    ],
    sections: [
      {
        title: '1. Döngüler, Koşullar ve Olay Tabanlı Kodlama',
        summary:
          'Programlarımızı sadece yukarıdan aşağıya değil, kullanıcının tuşa basmasına veya çarpışma olaylarına tepki verecek şekilde tasarlarız.',
        points: [
          'Döngü (Loop): Aynı komutu 4 kez yazmak yerine "4 Defa Tekrarla" bloğu kullanarak kodu sade ve hatasız yaparız.',
          'Koşul (Eğer - Değilse): "Eğer kukla kenara değdiyse puan azalt, değilse ileri git" gibi oyun kurallarını oluşturur.',
          'Olay Blokları: "Yeşil bayrağa tıklandığında" veya "Boşluk tuşuna basıldığında" kod bloklarını tetikler.',
        ],
        keyTerms: [
          { term: 'Debugging (Hata Ayıklama)', definition: 'Programın beklenmedik şekilde çalışmasına yol açan hataları bulup düzeltmektir.' },
          { term: 'Döngü', definition: 'Belirli komutların belirlenen sayıda veya şart sağlanana kadar tekrar edilmesidir.' },
        ],
      },
      {
        title: '2. Koordinat Düzlemi (X ve Y Eksenleri)',
        summary:
          'Scratch gibi blok kodlama sahnelerinde her noktanın yatay (x) ve dikey (y) bir konumu vardır.',
        points: [
          'Sahnenin tam ortası (0, 0) başlangıç noktasıdır.',
          'Sağa gidildikçe X artar (+), sola gidildikçe X azalır (-).',
          'Yukarı çıkıldıkça Y artar (+), aşağı inildikçe Y azalır (-).',
        ],
        keyTerms: [
          { term: 'X Ekseni', definition: 'Sahne üzerindeki sağ-sol yatay konumu belirler (-240 ile +240 arası).' },
          { term: 'Y Ekseni', definition: 'Sahne üzerindeki yukarı-aşağı dikey konumu belirler (-180 ile +180 arası).' },
        ],
      },
    ],
    valuesNote:
      'Değerler Eğitimi Bağlantısı: Kod yazarken karşılaşılan hatalar başarısızlık değil, öğrenme fırsatıdır; sabır ve azimle hata ayıklamak üretken bir zihin geliştirir.',
    widgetType: 'coordinate-stage',
    widgetTitle: 'Etkileşimli Koordinat Sahnesi (X, Y)',
    widgetDescription:
      'Sahne üzerinde herhangi bir noktaya tıklayın veya yön tuşlarıyla robotu hareket ettirip (X, Y) değerlerini gözlemleyin.',
    quiz: [
      {
        id: 'g6-u5-q1',
        question: 'Bir kuklayı sahnede YUKARI doğru hareket ettirmek için hangi koordinat değeri artırılmalıdır?',
        options: ['X değeri artırılır', 'Y değeri artırılır', 'X değeri azaltılır', 'Y değeri sıfırlanır'],
        correctIndex: 1,
        explanation: 'Y ekseni dikey eksendir; yukarı yönde hareket ettikçe Y değeri artar.',
      },
      {
        id: 'g6-u5-q2',
        question: 'Aynı komutu art arda 10 defa alt alta yazmak yerine hangi programlama yapısını kullanmak daha doğrudur?',
        options: ['Değişken', 'Döngü (Tekrarla)', 'Uzantı', 'Tablo'],
        correctIndex: 1,
        explanation: 'Döngü blokları tekrar eden komutları tek seferde temiz bir şekilde çalıştırır.',
      },
      {
        id: 'g6-u5-q3',
        question: 'Yazdığımız bir oyundaki hataları bulup düzeltme sürecine ne ad verilir?',
        options: ['Hata ayıklama (Debugging)', 'Oltalama', 'Sıkıştırma', 'Biçimlendirme'],
        correctIndex: 0,
        explanation: 'Kodlamada hataları tespit edip gidermeye hata ayıklama (debugging) denir.',
      },
    ],
  },
];
