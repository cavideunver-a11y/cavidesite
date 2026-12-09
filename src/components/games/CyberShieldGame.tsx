import React, { useState } from 'react';
import { ArrowLeft, Play, RotateCcw, Shield, ShieldAlert, ShieldCheck, Trophy } from 'lucide-react';
import { playClick, playError, playSuccess, playVictory } from '../../utils/sound';

interface CyberShieldGameProps {
  bestScore: number;
  onSaveScore: (score: number) => void;
  onBack: () => void;
}

interface Scenario {
  title: string;
  situation: string;
  isSafe: boolean;
  tip: string;
}

const SCENARIOS: Scenario[] = [
  {
    title: 'Ücretsiz Oyun Altını Bağlantısı',
    situation: 'Tanımadığınız bir hesaptan "Hemen tıkla ve okul şifreni gir, 10.000 altın kazan!" mesajı geldi.',
    isSafe: false,
    tip: 'Bu bir oltalama (phishing) tuzağıdır. Hiçbir güvenilir oyun şifrenizi istemez.',
  },
  {
    title: 'İki Faktörlü Doğrulama (2FA)',
    situation: 'E-posta hesabınıza giriş yaparken şifrenize ek olarak telefonunuza gelen SMS onay kodunu aktif ettiniz.',
    isSafe: true,
    tip: 'Harika karar! 2FA, parolanız çalınsa bile hesabınızı koruyan güçlü bir kalkandır.',
  },
  {
    title: 'Doğum Tarihli Parola',
    situation: 'Tüm hesaplarınızda kolay hatırlamak için "ahmet2014" parolasını kullanıyorsunuz.',
    isSafe: false,
    tip: 'Ad ve doğum yılı içeren parolalar saniyeler içinde tahmin edilebilir; büyük-küçük harf, rakam ve sembol kullanın.',
  },
  {
    title: 'Ödevde Kaynak Gösterme',
    situation: 'Fen projesi ödevinizde EBA ve TÜBİTAK sayfalarından aldığınız bilgilerin altına kaynakça linkini eklediniz.',
    isSafe: true,
    tip: 'Emeğe saygı ve telif bilinci bilişim etiğinin temel kurallarındandır.',
  },
  {
    title: 'Açık Wi-Fi Ağında Şifre İşlemi',
    situation: 'Alışveriş merkezindeki şifresiz herkese açık Wi-Fi ağına bağlanıp kişisel hesap şifrelerinizi değiştiriyorsunuz.',
    isSafe: false,
    tip: 'Şifresiz halka açık ağlarda verileriniz başkaları tarafından dinlenebilir.',
  },
  {
    title: 'Siber Zorbalığa Karşı Kanıt',
    situation: 'Sınıf grubunda kırıcı mesaj atan birini tartışmaya girmeden engellediniz, ekran görüntüsü alıp öğretmeninize ilettiniz.',
    isSafe: true,
    tip: 'Doğru yaklaşım! Siber zorbalıkta karşılık verilmez, kanıt saklanır ve büyüklerden destek alınır.',
  },
  {
    title: 'Korsan Oyun Dosyası (.exe)',
    situation: 'Ücretli bir oyunu bedava indirmek için forumdaki şüpheli bir ".exe" dosyasını bilgisayara kuruyorsunuz.',
    isSafe: false,
    tip: 'Güvenilir olmayan kaynaklardan indirilen dosyalar Truva Atı veya Fidye Yazılımı içerebilir.',
  },
  {
    title: 'HTTPS Kilit Simgesi Kontrolü',
    situation: 'Bir web sitesine bilgi girmeden önce adres çubuğunda "https://" ve kilit simgesi olduğunu kontrol ettiniz.',
    isSafe: true,
    tip: 'HTTPS bağlantısı verilerinizin tarayıcı ile sunucu arasında şifreli iletilmesini sağlar.',
  },
];

export const CyberShieldGame: React.FC<CyberShieldGameProps> = ({ bestScore, onSaveScore, onBack }) => {
  const [gameState, setGameState] = useState<'TITLE_MENU' | 'PLAYING' | 'GAME_OVER'>('TITLE_MENU');
  const [deck, setDeck] = useState<Scenario[]>([]);
  const [idx, setIdx] = useState(0);
  const [shieldHp, setShieldHp] = useState(100);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const startGame = () => {
    playClick();
    setDeck([...SCENARIOS].sort(() => Math.random() - 0.5));
    setIdx(0);
    setShieldHp(100);
    setScore(0);
    setFeedback(null);
    setGameState('PLAYING');
  };

  const answer = (choiceSafe: boolean) => {
    if (feedback) return;
    const item = deck[idx];
    const ok = item.isSafe === choiceSafe;
    if (ok) {
      const nextScore = score + 25;
      setScore(nextScore);
      setFeedback({ ok: true, text: `Doğru Tespit! +25 Puan — ${item.tip}` });
      playSuccess();
    } else {
      const nextHp = Math.max(0, shieldHp - 25);
      setShieldHp(nextHp);
      setFeedback({ ok: false, text: `Kalkan Hasar Aldı (-25%) — ${item.tip}` });
      playError();
      if (nextHp <= 0) {
        onSaveScore(score);
      }
    }
  };

  const next = () => {
    playClick();
    if (shieldHp <= 0 || idx + 1 >= deck.length) {
      onSaveScore(score);
      if (shieldHp > 0) playVictory();
      setGameState('GAME_OVER');
      return;
    }
    setIdx((i) => i + 1);
    setFeedback(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <button
          type="button"
          onClick={() => {
            playClick();
            onBack();
          }}
          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Oyunlara Dön</span>
        </button>

        <div className="flex items-center gap-4 text-sm font-semibold tabular-nums">
          <span className="text-slate-600">En Yüksek: {bestScore}</span>
          {gameState === 'PLAYING' && (
            <>
              <span className="text-teal-700 font-mono">Puan: {score}</span>
              <span className="text-emerald-700 font-mono">Kalkan: %{shieldHp}</span>
            </>
          )}
        </div>
      </div>

      {gameState === 'TITLE_MENU' && (
        <div className="text-center py-6 space-y-5 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-teal-600 text-white flex items-center justify-center mx-auto">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Siber Kalkan — Dijital Dedektif
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Günlük hayattan 8 farklı dijital senaryo karşınıza gelecek. Davranışın Güvenli ve Etik mi yoksa Tehlikeli ve İhlal mi olduğuna karar vererek Siber Kalkanınızı koruyun!
          </p>
          <button
            type="button"
            onClick={startGame}
            className="min-h-[52px] px-8 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-base inline-flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            <span>Dedektifi Başlat</span>
          </button>
        </div>
      )}

      {gameState === 'PLAYING' && deck[idx] && (
        <div className="space-y-6">
          <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
            <div
              style={{ width: `${shieldHp}%` }}
              className={`h-full transition-all duration-300 ${shieldHp > 50 ? 'bg-emerald-500' : 'bg-amber-500'}`}
            />
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 text-white space-y-2">
            <div className="text-xs font-mono text-teal-300 tabular-nums">
              Senaryo {idx + 1} / {deck.length}
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold">{deck[idx].title}</h3>
            <p className="text-slate-200 text-base leading-relaxed">{deck[idx].situation}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              disabled={Boolean(feedback)}
              onClick={() => answer(true)}
              className="min-h-[60px] px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base inline-flex items-center justify-center gap-2.5 disabled:opacity-60"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Güvenli ve Etik</span>
            </button>
            <button
              type="button"
              disabled={Boolean(feedback)}
              onClick={() => answer(false)}
              className="min-h-[60px] px-6 py-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base inline-flex items-center justify-center gap-2.5 disabled:opacity-60"
            >
              <ShieldAlert className="w-5 h-5" />
              <span>Tehlikeli / İhlal</span>
            </button>
          </div>

          {feedback && (
            <div
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                feedback.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              <span className="text-sm font-medium">{feedback.text}</span>
              <button
                type="button"
                onClick={next}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold whitespace-nowrap shrink-0"
              >
                {shieldHp <= 0 || idx + 1 >= deck.length ? 'Sonucu Gör' : 'Sonraki Senaryo'}
              </button>
            </div>
          )}
        </div>
      )}

      {gameState === 'GAME_OVER' && (
        <div className="text-center py-6 space-y-5 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-teal-600 text-white flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8" />
          </div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            {shieldHp > 0 ? 'Siber Kalkan Başarıyla Korundu!' : 'Kalkan Enerjisi Tükendi'}
          </h3>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 font-mono tabular-nums">
            <div className="text-sm text-slate-500">Kazanılan Puan</div>
            <div className="text-3xl font-bold text-teal-700 mt-1">{score}</div>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tekrar Oyna</span>
          </button>
        </div>
      )}
    </div>
  );
};
