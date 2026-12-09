import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Cpu,
  HardDrive,
  Keyboard,
  Monitor,
  Play,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Search,
  ShieldCheck,
  Wifi,
  Router,
  Server,
} from 'lucide-react';
import { InteractiveWidgetType } from '../types';
import { playClick, playStep, playSuccess, playError } from '../utils/sound';

interface LessonInteractiveWidgetProps {
  widgetType: InteractiveWidgetType;
}

export const LessonInteractiveWidget: React.FC<LessonInteractiveWidgetProps> = ({ widgetType }) => {
  switch (widgetType) {
    case 'hardware-explorer':
      return <HardwareExplorerWidget />;
    case 'password-meter':
      return <PasswordMeterWidget />;
    case 'search-operators':
      return <SearchOperatorsWidget />;
    case 'pixel-canvas':
      return <PixelCanvasWidget />;
    case 'flowchart-stepper':
      return <FlowchartStepperWidget />;
    case 'network-packet':
      return <NetworkPacketWidget />;
    case 'phishing-inspector':
      return <PhishingInspectorWidget />;
    case 'spreadsheet-lab':
      return <SpreadsheetLabWidget />;
    case 'cc-license-builder':
      return <CcLicenseBuilderWidget />;
    case 'coordinate-stage':
      return <CoordinateStageWidget />;
  }
};

/* 1. Donanım & Veri Birimi Laboratuvarı (5. Sınıf - 1. Ünite) */
const HardwareExplorerWidget: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<'giris' | 'cikis' | 'islem' | 'depolama'>('giris');
  const [mbValue, setMbValue] = useState<number>(2048);

  const categories = {
    giris: {
      label: 'Giriş Birimleri',
      icon: Keyboard,
      color: 'bg-blue-600 text-white',
      items: [
        { name: 'Klavye', desc: 'Harf, sayı ve komutları bilgisayara girer.' },
        { name: 'Fare (Mouse)', desc: 'Ekrandaki imleci yönetir ve seçim yapar.' },
        { name: 'Mikrofon', desc: 'Ses dalgalarını dijital veriye dönüştürür.' },
        { name: 'Tarayıcı (Scanner)', desc: 'Kâğıttaki belge ve fotoğrafları bilgisayara aktarır.' },
      ],
    },
    cikis: {
      label: 'Çıkış Birimleri',
      icon: Monitor,
      color: 'bg-emerald-600 text-white',
      items: [
        { name: 'Monitör / Akıllı Tahta', desc: 'İşlenen verileri görsel olarak ekrana yansıtır.' },
        { name: 'Yazıcı (Printer)', desc: 'Dijital belgeleri kâğıt çıktısı haline getirir.' },
        { name: 'Hoparlör', desc: 'Ses verilerini dış ortama duyulur şekilde verir.' },
        { name: 'Projeksiyon', desc: 'Görüntüyü büyük perde veya duvara yansıtır.' },
      ],
    },
    islem: {
      label: 'İşlem & Bellek',
      icon: Cpu,
      color: 'bg-indigo-600 text-white',
      items: [
        { name: 'İşlemci (CPU)', desc: 'Bilgisayarın beynidir; tüm hesaplamaları yürütür.' },
        { name: 'Anakart', desc: 'Tüm iç ve dış donanımları birbirine bağlayan ana karttır.' },
        { name: 'RAM Bellek', desc: 'Açık programları geçici ve hızlı şekilde tutar.' },
        { name: 'Ekran Kartı (GPU)', desc: 'Görüntü ve grafik hesaplamalarını işler.' },
      ],
    },
    depolama: {
      label: 'Kalıcı Depolama',
      icon: HardDrive,
      color: 'bg-amber-600 text-white',
      items: [
        { name: 'SSD Disk', desc: 'Yüksek hızlı, sessiz ve kalıcı veri depolama birimidir.' },
        { name: 'Sabit Disk (HDD)', desc: 'Manyetik plakalarla büyük verileri kalıcı saklar.' },
        { name: 'USB Bellek', desc: 'Taşınabilir, tak-çalıştır flash depolama aracıdır.' },
        { name: 'Hafıza Kartı (SD)', desc: 'Kamera, tablet ve telefonlarda ek alan sağlar.' },
      ],
    },
  };

  const active = categories[selectedCat];
  const kbValue = mbValue * 1024;
  const gbValue = (mbValue / 1024).toFixed(2);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(categories) as Array<keyof typeof categories>).map((key) => {
          const Icon = categories[key].icon;
          const isActive = selectedCat === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                playClick();
                setSelectedCat(key);
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                isActive
                  ? categories[key].color
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{categories[key].label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {active.items.map((item) => (
          <div key={item.name} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-semibold text-slate-900">{item.name}</div>
            <p className="text-sm text-slate-600 mt-1">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-slate-900 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-slate-200">Veri Boyutu Dönüştürücü</div>
            <p className="text-xs text-slate-400">Kaydırıcıyı hareket ettirerek MB, KB ve GB ilişkisini gözlemleyin.</p>
          </div>
          <div className="font-mono tabular-nums text-lg font-semibold text-amber-300">
            {mbValue} MB
          </div>
        </div>
        <input
          type="range"
          min={256}
          max={8192}
          step={256}
          value={mbValue}
          onChange={(e) => setMbValue(Number(e.target.value))}
          aria-label="Megabyte değeri"
          className="w-full mt-4 accent-amber-400 cursor-pointer h-3"
        />
        <div className="grid grid-cols-3 gap-3 mt-4 text-center">
          <div className="p-2.5 rounded-lg bg-slate-800">
            <div className="text-xs text-slate-400">Kilobyte (KB)</div>
            <div className="font-mono tabular-nums text-sm sm:text-base font-semibold text-sky-300 mt-0.5">
              {kbValue.toLocaleString('tr-TR')} KB
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-800">
            <div className="text-xs text-slate-400">Megabyte (MB)</div>
            <div className="font-mono tabular-nums text-sm sm:text-base font-semibold text-white mt-0.5">
              {mbValue.toLocaleString('tr-TR')} MB
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-800">
            <div className="text-xs text-slate-400">Gigabyte (GB)</div>
            <div className="font-mono tabular-nums text-sm sm:text-base font-semibold text-emerald-300 mt-0.5">
              {gbValue} GB
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 2. Güçlü Parola Ölçer (5. Sınıf - 2. Ünite) */
const PasswordMeterWidget: React.FC = () => {
  const [sample, setSample] = useState('Bty5!Kalkan');

  const checks = [
    { label: 'En az 8 karakter uzunluğunda', ok: sample.length >= 8 },
    { label: 'Büyük harf içeriyor (A-Z)', ok: /[A-ZÇĞİÖŞÜ]/.test(sample) },
    { label: 'Küçük harf içeriyor (a-z)', ok: /[a-zçğıöşü]/.test(sample) },
    { label: 'Rakam içeriyor (0-9)', ok: /[0-9]/.test(sample) },
    { label: 'Özel sembol içeriyor (!@#$*)', ok: /[^A-Za-z0-9ÇĞİÖŞÜçğıöşü]/.test(sample) },
  ];

  const score = checks.filter((c) => c.ok).length;
  const strengthLabel =
    score <= 2 ? 'Zayıf Parola' : score <= 4 ? 'Orta Düzey Parola' : 'Güçlü Parola';
  const strengthClass =
    score <= 2 ? 'text-rose-700 bg-rose-50 border-rose-200' : score <= 4 ? 'text-amber-800 bg-amber-50 border-amber-200' : 'text-emerald-800 bg-emerald-50 border-emerald-200';

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={sample}
          onChange={(e) => setSample(e.target.value)}
          placeholder="Örnek parola deneyin..."
          aria-label="Örnek parola"
          className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white font-mono text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <div className={`min-h-[48px] px-4 py-2.5 rounded-xl border font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap ${strengthClass}`}>
          {score >= 5 ? <ShieldCheck className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
          <span>{strengthLabel} ({score}/5)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {checks.map((c) => (
          <div
            key={c.label}
            className={`p-3 rounded-xl border text-sm flex items-center gap-2.5 ${
              c.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <CheckCircle2 className={`w-4 h-4 shrink-0 ${c.ok ? 'text-emerald-600' : 'text-slate-300'}`} />
            <span>{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 3. Akıllı Arama Operatörü Oluşturucu (5. Sınıf - 3. Ünite) */
const SearchOperatorsWidget: React.FC = () => {
  const [keyword, setKeyword] = useState('bilişim etiği');
  const [exactMatch, setExactMatch] = useState(true);
  const [siteFilter, setSiteFilter] = useState('eba.gov.tr');
  const [fileFilter, setFileFilter] = useState('pdf');

  const queryParts = [
    exactMatch ? `"${keyword.trim() || 'algoritma'}"` : keyword.trim() || 'algoritma',
    siteFilter ? `site:${siteFilter}` : '',
    fileFilter ? `filetype:${fileFilter}` : '',
  ].filter(Boolean);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Aranacak Konu</label>
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Site Kısıtlaması (site:)</label>
          <select
            value={siteFilter}
            onChange={(e) => {
              playClick();
              setSiteFilter(e.target.value);
            }}
            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="">Tüm Web Siteleri</option>
            <option value="eba.gov.tr">eba.gov.tr (EBA)</option>
            <option value="meb.gov.tr">meb.gov.tr (MEB)</option>
            <option value="edu.tr">edu.tr (Üniversiteler)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Dosya Türü (filetype:)</label>
          <select
            value={fileFilter}
            onChange={(e) => {
              playClick();
              setFileFilter(e.target.value);
            }}
            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="">Tüm Türler</option>
            <option value="pdf">PDF Belgesi (.pdf)</option>
            <option value="pptx">Sunu Dosyası (.pptx)</option>
            <option value="docx">Kelime İşlemci (.docx)</option>
          </select>
        </div>
      </div>

      <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-slate-700 min-h-[40px]">
        <input
          type="checkbox"
          checked={exactMatch}
          onChange={(e) => {
            playClick();
            setExactMatch(e.target.checked);
          }}
          className="w-4 h-4 accent-blue-600 rounded"
        />
        <span>Tam ifade araması için tırnak işareti (&quot;...&quot;) kullan</span>
      </label>

      <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Search className="w-5 h-5 text-sky-400 shrink-0" />
          <code className="font-mono text-sm sm:text-base text-sky-200 break-all">
            {queryParts.join(' ')}
          </code>
        </div>
        <span className="text-xs text-slate-400 whitespace-nowrap">Oluşturulan Sorgu</span>
      </div>
    </div>
  );
};

/* 4. 8x8 Piksel Çizim Tahtası (5. Sınıf - 4. Ünite) */
const PixelCanvasWidget: React.FC = () => {
  const palette = ['#0F172A', '#2563EB', '#059669', '#D97706', '#DC2626', '#FFFFFF'];
  const [activeColor, setActiveColor] = useState('#2563EB');
  const [pixels, setPixels] = useState<string[]>(() => {
    const arr = Array(64).fill('#FFFFFF');
    // Başlangıçta küçük gülen yüz deseni
    [18, 21, 34, 43, 44, 37, 42, 45].forEach((idx) => {
      arr[idx] = '#2563EB';
    });
    return arr;
  });

  const paintCell = (index: number) => {
    playStep();
    setPixels((prev) => {
      const next = [...prev];
      next[index] = activeColor;
      return next;
    });
  };

  const clearCanvas = () => {
    playClick();
    setPixels(Array(64).fill('#FFFFFF'));
  };

  const coloredCount = pixels.filter((c) => c !== '#FFFFFF').length;

  return (
    <div className="flex flex-col md:flex-row gap-6 items-start">
      <div
        className="grid grid-cols-8 gap-1 p-2.5 bg-slate-200 rounded-xl border border-slate-300 shrink-0"
        role="grid"
        aria-label="8x8 piksel ızgarası"
      >
        {pixels.map((color, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => paintCell(idx)}
            style={{ backgroundColor: color }}
            aria-label={`Piksel ${idx + 1}`}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded border border-slate-300 transition-transform active:scale-95"
          />
        ))}
      </div>

      <div className="flex-1 space-y-4">
        <div>
          <div className="text-sm font-semibold text-slate-800 mb-2">Renk Paleti Seçin</div>
          <div className="flex flex-wrap gap-2">
            {palette.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => {
                  playClick();
                  setActiveColor(hex);
                }}
                style={{ backgroundColor: hex }}
                aria-label={`Renk ${hex}`}
                className={`w-11 h-11 rounded-xl border-2 transition-transform ${
                  activeColor === hex ? 'border-slate-900 scale-105 ring-2 ring-blue-500' : 'border-slate-300'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 space-y-1">
          <div className="font-mono tabular-nums font-semibold text-slate-900">
            Çözünürlük: 8 × 8 = 64 Piksel · Boyalı: {coloredCount} piksel
          </div>
          <p className="text-xs text-slate-600">
            Her kare tek bir renk bilgisi taşır. Gerçek bir HD fotoğraf 1920 × 1080 = 2.073.600 pikselden oluşur!
          </p>
        </div>

        <button
          type="button"
          onClick={clearCanvas}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold inline-flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Tahtayı Temizle</span>
        </button>
      </div>
    </div>
  );
};

/* 5. Akış Şeması İnceleyici (5. Sınıf - 5. Ünite) */
const FlowchartStepperWidget: React.FC = () => {
  const [step, setStep] = useState(0);
  const [isRaining, setIsRaining] = useState(true);

  const steps = [
    { shape: 'Elips', title: '1. BAŞLA', desc: 'Okula çıkmak için algoritma başlar.' },
    { shape: 'Paralelkenar', title: '2. GİRDİ: Pencereden Bak', desc: 'Hava durumunu kontrol et.' },
    {
      shape: 'Eşkenar Dörtgen',
      title: '3. KARAR: Yağmur yağıyor mu?',
      desc: isRaining ? 'Cevap EVET → Şemsiye alma dalına git.' : 'Cevap HAYIR → Doğrudan çıkışa geç.',
    },
    {
      shape: 'Dikdörtgen',
      title: isRaining ? '4. İŞLEM: Şemsiyeni Al' : '4. İŞLEM: Çantanı Tak',
      desc: isRaining ? 'Yağmur olduğu için şemsiye çantaya eklendi.' : 'Güneşli hava; doğrudan ayakkabılarını giy.',
    },
    { shape: 'Elips', title: '5. BİTİR', desc: 'Algoritma başarıyla tamamlandı!' },
  ];

  const nextStep = () => {
    playStep();
    setStep((prev) => (prev + 1) % steps.length);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playClick();
              setIsRaining(true);
              setStep(0);
            }}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold ${
              isRaining ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Senaryo: Hava Yağmurlu
          </button>
          <button
            type="button"
            onClick={() => {
              playClick();
              setIsRaining(false);
              setStep(0);
            }}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold ${
              !isRaining ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Senaryo: Hava Güneşli
          </button>
        </div>
        <button
          type="button"
          onClick={nextStep}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center gap-2"
        >
          <Play className="w-4 h-4" />
          <span>Sonraki Adım ({step + 1}/{steps.length})</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {steps.map((s, idx) => {
          const active = idx === step;
          return (
            <button
              key={s.title}
              type="button"
              onClick={() => {
                playClick();
                setStep(idx);
              }}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className={`text-xs font-mono ${active ? 'text-indigo-200' : 'text-slate-500'}`}>
                {s.shape}
              </div>
              <div className="font-semibold text-sm mt-1">{s.title}</div>
            </button>
          );
        })}
      </div>

      <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-950">
        <div className="text-xs font-semibold text-indigo-700">Aktif Adım Açıklaması ({steps[step].shape})</div>
        <div className="font-semibold mt-1">{steps[step].title}</div>
        <p className="text-sm mt-0.5 text-indigo-900">{steps[step].desc}</p>
      </div>
    </div>
  );
};

/* 6. Ağ Veri Paketi Yolculuğu (6. Sınıf - 1. Ünite) */
const NetworkPacketWidget: React.FC = () => {
  const [hop, setHop] = useState(0);

  const hops = [
    {
      name: 'Okul Bilgisayarı',
      ip: '192.168.1.24',
      icon: Monitor,
      detail: 'Kullanıcı tarayıcıya eba.gov.tr yazar. İstek veri paketine bölünür.',
    },
    {
      name: 'Yönlendirici (Router)',
      ip: '192.168.1.1',
      icon: Router,
      detail: 'Yerel ağdaki (LAN) paketi alır ve dış ağa yönlendirir.',
    },
    {
      name: 'Modem & İnternet (WAN)',
      ip: '85.105.42.11',
      icon: Wifi,
      detail: 'Sinyaller fiber veya bakır kablolarla internet omurgasına iletilir.',
    },
    {
      name: 'EBA Sunucusu',
      ip: '212.174.10.5',
      icon: Server,
      detail: 'Sunucu isteği karşılar ve ders sayfasını tekrar paketleyerek geri gönderir.',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {hops.map((h, idx) => {
          const Icon = h.icon;
          const active = idx === hop;
          return (
            <button
              key={h.name}
              type="button"
              onClick={() => {
                playStep();
                setHop(idx);
              }}
              className={`p-4 rounded-xl border text-left transition-colors ${
                active
                  ? 'bg-blue-600 text-white border-blue-700'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Icon className={`w-6 h-6 mb-2 ${active ? 'text-white' : 'text-blue-600'}`} />
              <div className="font-semibold text-sm">{h.name}</div>
              <div className={`font-mono text-xs tabular-nums mt-1 ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                IP: {h.ip}
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-900 text-white">
        <p className="text-sm text-slate-200">{hops[hop].detail}</p>
        <button
          type="button"
          onClick={() => {
            playStep();
            setHop((prev) => (prev + 1) % hops.length);
          }}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold whitespace-nowrap shrink-0"
        >
          Paketi İlerlet ({hop + 1}/4)
        </button>
      </div>
    </div>
  );
};

/* 7. Oltalama E-Posta Müfettişi (6. Sınıf - 2. Ünite) */
const PhishingInspectorWidget: React.FC = () => {
  const [foundFlags, setFoundFlags] = useState<string[]>([]);

  const flags = [
    {
      id: 'sender',
      text: 'Gönderen: destek@oyun-odul-merkezi.xyz',
      reason: 'Resmi olmayan garip alan adı (.xyz) ve şüpheli gönderici adresi!',
    },
    {
      id: 'urgency',
      text: 'ACİL UYARI: 15 dakika içinde tıklamazsanız hesabınız silinecek!',
      reason: 'Panik ve acele ettirerek düşünmenizi engellemeye çalışıyor.',
    },
    {
      id: 'password',
      text: 'Hediye 5000 elmas için şifrenizi ve okul numaranızı hemen girin.',
      reason: 'Hiçbir resmi kurum veya güvenilir platform şifrenizi e-postayla istemez.',
    },
  ];

  const toggleFlag = (id: string) => {
    if (foundFlags.includes(id)) return;
    playSuccess();
    setFoundFlags((prev) => [...prev, id]);
  };

  return (
    <div className="space-y-4">
      <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-300 space-y-3">
        <div className="text-xs font-semibold text-slate-500">ŞÜPHELİ E-POSTA ÖRNEĞİ (İpuçlarının üzerine dokunun)</div>
        {flags.map((f) => {
          const found = foundFlags.includes(f.id);
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => toggleFlag(f.id)}
              className={`w-full text-left p-3.5 rounded-xl border transition-colors ${
                found
                  ? 'bg-rose-50 border-rose-300 text-rose-950'
                  : 'bg-slate-50 border-slate-200 hover:border-amber-400 text-slate-800'
              }`}
            >
              <div className="font-semibold text-sm">{f.text}</div>
              {found && (
                <div className="text-xs text-rose-800 mt-1.5 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>Tespit Edildi: {f.reason}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
        <span>Tespit Edilen Tehlike İşareti: {foundFlags.length} / {flags.length}</span>
        {foundFlags.length === flags.length && (
          <button
            type="button"
            onClick={() => {
              playClick();
              setFoundFlags([]);
            }}
            className="text-blue-600 hover:underline"
          >
            Yeniden İncele
          </button>
        )}
      </div>
    </div>
  );
};

/* 8. Canlı Elektronik Tablolama Laboratuvarı (6. Sınıf - 3. Ünite) */
const SpreadsheetLabWidget: React.FC = () => {
  const [scores, setScores] = useState([85, 90, 75, 100]);

  const updateScore = (index: number, val: string) => {
    const num = Math.max(0, Math.min(100, Number(val) || 0));
    setScores((prev) => prev.map((s, i) => (i === index ? num : s)));
  };

  const sum = scores.reduce((a, b) => a + b, 0);
  const avg = (sum / scores.length).toFixed(1);
  const max = Math.max(...scores);
  const min = Math.min(...scores);
  const names = ['Zeynep', 'Ömer', 'Elif', 'Yusuf'];

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-slate-300 bg-white">
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-600 font-mono text-xs border-b border-slate-300">
              <th className="p-3 border-r border-slate-200 w-12 text-center">#</th>
              <th className="p-3 border-r border-slate-200">A (Öğrenci)</th>
              <th className="p-3 border-r border-slate-200">B (Sınav Puanı)</th>
              <th className="p-3">C (Durum: =EĞER)</th>
            </tr>
          </thead>
          <tbody>
            {names.map((name, idx) => (
              <tr key={name} className="border-b border-slate-200">
                <td className="p-3 border-r border-slate-200 text-center font-mono text-slate-500">{idx + 2}</td>
                <td className="p-3 border-r border-slate-200 font-medium text-slate-900">{name}</td>
                <td className="p-2 border-r border-slate-200">
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={scores[idx]}
                    onChange={(e) => updateScore(idx, e.target.value)}
                    aria-label={`${name} puanı`}
                    className="w-24 min-h-[40px] px-2.5 py-1 rounded-lg border border-slate-300 font-mono tabular-nums text-slate-900 focus:ring-2 focus:ring-blue-600"
                  />
                </td>
                <td className="p-3 font-medium">
                  {scores[idx] >= 50 ? (
                    <span className="text-emerald-700">Geçti</span>
                  ) : (
                    <span className="text-rose-700">Geliştirilmeli</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-slate-900 text-white">
          <div className="font-mono text-xs text-slate-400">=TOPLA(B2:B5)</div>
          <div className="font-mono tabular-nums text-xl font-bold text-sky-300 mt-1">{sum}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 text-white">
          <div className="font-mono text-xs text-slate-400">=ORTALAMA(B2:B5)</div>
          <div className="font-mono tabular-nums text-xl font-bold text-emerald-300 mt-1">{avg}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 text-white">
          <div className="font-mono text-xs text-slate-400">=MAK(B2:B5)</div>
          <div className="font-mono tabular-nums text-xl font-bold text-amber-300 mt-1">{max}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 text-white">
          <div className="font-mono text-xs text-slate-400">=MİN(B2:B5)</div>
          <div className="font-mono tabular-nums text-xl font-bold text-rose-300 mt-1">{min}</div>
        </div>
      </div>
    </div>
  );
};

/* 9. Creative Commons Lisans Seçici (6. Sınıf - 4. Ünite) */
const CcLicenseBuilderWidget: React.FC = () => {
  const [nonCommercial, setNonCommercial] = useState(true);
  const [noDerivatives, setNoDerivatives] = useState(false);

  const code = `CC BY${nonCommercial ? '-NC' : ''}${noDerivatives ? '-ND' : '-SA'}`;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            playClick();
            setNonCommercial((v) => !v);
          }}
          className={`min-h-[48px] p-4 rounded-xl border text-left transition-colors ${
            nonCommercial ? 'bg-amber-50 border-amber-300 text-amber-950' : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}
        >
          <div className="font-semibold text-sm">NC (Ticari Olmayan): {nonCommercial ? 'Açık' : 'Kapalı'}</div>
          <p className="text-xs mt-1">Eser sadece eğitim/kişisel amaçla kullanılabilir; satılamaz.</p>
        </button>
        <button
          type="button"
          onClick={() => {
            playClick();
            setNoDerivatives((v) => !v);
          }}
          className={`min-h-[48px] p-4 rounded-xl border text-left transition-colors ${
            noDerivatives ? 'bg-indigo-50 border-indigo-300 text-indigo-950' : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}
        >
          <div className="font-semibold text-sm">ND (Türetilemez): {noDerivatives ? 'Açık' : 'Kapalı'}</div>
          <p className="text-xs mt-1">Eser üzerinde değişiklik yapılmadan aynen paylaşılmalıdır.</p>
        </button>
      </div>

      <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="text-xs text-slate-400">Oluşan Creative Commons Lisansı</div>
          <div className="font-mono text-lg font-bold text-amber-300 mt-0.5">{code}</div>
        </div>
        <div className="text-xs sm:text-sm text-slate-200">
          Atıf (BY) zorunludur · {nonCommercial ? 'Ticari amaç yasak' : 'Ticari kullanıma açık'} ·{' '}
          {noDerivatives ? 'Değiştirilemez' : 'Aynı lisansla uyarlanabilir'}
        </div>
      </div>
    </div>
  );
};

/* 10. Koordinat Sahnesi (6. Sınıf - 5. Ünite) */
const CoordinateStageWidget: React.FC = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const move = (dx: number, dy: number) => {
    const nextX = Math.max(-200, Math.min(200, pos.x + dx));
    const nextY = Math.max(-140, Math.min(140, pos.y + dy));
    if (nextX === pos.x && nextY === pos.y) {
      playError();
      return;
    }
    playStep();
    setPos({ x: nextX, y: nextY });
  };

  return (
    <div className="flex flex-col md:flex-row gap-5 items-center">
      <div className="relative w-full max-w-[360px] h-[240px] rounded-xl bg-slate-900 border border-slate-700 overflow-hidden shrink-0">
        {/* Eksen çizgileri */}
        <div className="absolute inset-x-0 top-1/2 h-px bg-slate-600" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-slate-600" />
        <div className="absolute top-2 left-1/2 translate-x-2 text-xs font-mono text-slate-400">+Y</div>
        <div className="absolute bottom-2 left-1/2 translate-x-2 text-xs font-mono text-slate-400">-Y</div>
        <div className="absolute top-1/2 right-2 -translate-y-5 text-xs font-mono text-slate-400">+X</div>
        <div className="absolute top-1/2 left-2 -translate-y-5 text-xs font-mono text-slate-400">-X</div>

        {/* Kukla */}
        <div
          style={{
            transform: `translate(${pos.x * 0.7}px, ${-pos.y * 0.65}px)`,
          }}
          className="absolute top-1/2 left-1/2 -ml-5 -mt-5 w-10 h-10 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center shadow-md transition-transform duration-150"
        >
          BOT
        </div>
      </div>

      <div className="flex-1 space-y-4 w-full">
        <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 font-mono tabular-nums text-base text-slate-900 flex items-center justify-between">
          <span>Konum:</span>
          <span className="font-bold text-blue-700">
            (x: {pos.x}, y: {pos.y})
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 max-w-[220px] mx-auto md:mx-0">
          <div />
          <button
            type="button"
            onClick={() => move(0, 20)}
            aria-label="Yukarı git (+Y)"
            className="min-h-[48px] rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
          <div />
          <button
            type="button"
            onClick={() => move(-20, 0)}
            aria-label="Sola git (-X)"
            className="min-h-[48px] rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => {
              playClick();
              setPos({ x: 0, y: 0 });
            }}
            aria-label="Merkeze sıfırla"
            className="min-h-[48px] rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold"
          >
            (0,0)
          </button>
          <button
            type="button"
            onClick={() => move(20, 0)}
            aria-label="Sağa git (+X)"
            className="min-h-[48px] rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
          <div />
          <button
            type="button"
            onClick={() => move(0, -20)}
            aria-label="Aşağı git (-Y)"
            className="min-h-[48px] rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
          <div />
        </div>
      </div>
    </div>
  );
};
