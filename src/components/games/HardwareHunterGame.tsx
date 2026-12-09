import React, { useState } from 'react';
import { ArrowLeft, Cpu, Heart, Monitor, Play, RotateCcw, Trophy } from 'lucide-react';
import { playClick, playError, playSuccess, playVictory } from '../../utils/sound';

interface HardwareHunterGameProps {
  bestScore: number;
  onSaveScore: (score: number) => void;
  onBack: () => void;
}

type CategoryKey = 'giris' | 'cikis' | 'islem-depolama' | 'yazilim';

interface CardItem {
  name: string;
  hint: string;
  category: CategoryKey;
  explanation: string;
}

const ITEMS_POOL: CardItem[] = [
  { name: 'Klavye', hint: 'Harf ve sayı tuşlarıyla veri girer', category: 'giris', explanation: 'Klavye bilgisayara komut ve metin gönderdiği için Giriş Birimidir.' },
  { name: 'Monitör', hint: 'Görüntüyü ekrana yansıtır', category: 'cikis', explanation: 'Monitör işlenen bilgiyi kullanıcıya gösterdiği için Çıkış Birimidir.' },
  { name: 'Pardus', hint: 'Yerli açık kaynaklı işletim sistemi', category: 'yazilim', explanation: 'Pardus bir sistem yazılımıdır (işletim sistemi).' },
  { name: 'CPU (İşlemci)', hint: 'Bilgisayarın tüm hesaplamalarını yönetir', category: 'islem-depolama', explanation: 'CPU bilgisayarın beynidir; İşlem ve Depolama grubundadır.' },
  { name: 'Mikrofon', hint: 'Sesi dijital ortama aktarır', category: 'giris', explanation: 'Mikrofon dışarıdan ses verisi aldığı için Giriş Birimidir.' },
  { name: 'Yazıcı (Printer)', hint: 'Belgeleri kâğıda basar', category: 'cikis', explanation: 'Yazıcı dijital bilgiyi kâğıt çıktısına dönüştürdüğü için Çıkış Birimidir.' },
  { name: 'LibreOffice Writer', hint: 'Metin belgesi hazırlama programı', category: 'yazilim', explanation: 'LibreOffice Writer bir uygulama yazılımıdır.' },
  { name: 'SSD Disk', hint: 'Dosyaları kalıcı olarak depolar', category: 'islem-depolama', explanation: 'SSD kalıcı depolama yapan iç donanım birimidir.' },
  { name: 'Tarayıcı (Scanner)', hint: 'Kâğıttaki resmi bilgisayara aktarır', category: 'giris', explanation: 'Tarayıcı fiziksel belgeyi bilgisayara aktardığı için Giriş Birimidir.' },
  { name: 'Hoparlör', hint: 'Ses dalgalarını dışarı verir', category: 'cikis', explanation: 'Hoparlör bilgisayar sesini kullanıcıya ileten Çıkış Birimidir.' },
  { name: 'RAM Bellek', hint: 'Açık programları geçici ve hızlı tutar', category: 'islem-depolama', explanation: 'RAM geçici bellek olarak işlem ve depolama grubundadır.' },
  { name: 'Scratch', hint: 'Blok tabanlı kodlama programı', category: 'yazilim', explanation: 'Scratch oyun ve animasyon geliştirmek için kullanılan bir yazılımdır.' },
];

const CATEGORIES: { key: CategoryKey; label: string; color: string }[] = [
  { key: 'giris', label: 'Giriş Birimi', color: 'bg-blue-600 hover:bg-blue-700 text-white' },
  { key: 'cikis', label: 'Çıkış Birimi', color: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
  { key: 'islem-depolama', label: 'İşlem / Depolama', color: 'bg-indigo-600 hover:bg-indigo-700 text-white' },
  { key: 'yazilim', label: 'Yazılım (Program)', color: 'bg-amber-600 hover:bg-amber-700 text-white' },
];

type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

export const HardwareHunterGame: React.FC<HardwareHunterGameProps> = ({ bestScore, onSaveScore, onBack }) => {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [deck, setDeck] = useState<CardItem[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const startGame = () => {
    playClick();
    const shuffled = [...ITEMS_POOL].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setIndex(0);
    setScore(0);
    setLives(3);
    setStreak(0);
    setFeedback(null);
    setGameState('PLAYING');
  };

  const handleGuess = (chosen: CategoryKey) => {
    if (feedback || gameState !== 'PLAYING') return;
    const current = deck[index];
    const isCorrect = current.category === chosen;

    if (isCorrect) {
      const gained = 20 + streak * 5;
      const newScore = score + gained;
      setScore(newScore);
      setStreak((s) => s + 1);
      setFeedback({ ok: true, text: `Doğru! +${gained} puan — ${current.explanation}` });
      playSuccess();
    } else {
      const nextLives = lives - 1;
      setLives(nextLives);
      setStreak(0);
      setFeedback({ ok: false, text: `Yanlış! ${current.explanation}` });
      playError();
      if (nextLives <= 0) {
        onSaveScore(score);
      }
    }
  };

  const nextCard = () => {
    playClick();
    if (lives <= 0 || index + 1 >= deck.length) {
      onSaveScore(score);
      if (lives > 0) playVictory();
      setGameState('GAME_OVER');
      return;
    }
    setIndex((i) => i + 1);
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
              <span className="text-blue-700 font-mono">Puan: {score}</span>
              <span className="inline-flex items-center gap-1 text-rose-600">
                <Heart className="w-4 h-4 fill-rose-600" />
                <span>Can: {lives}</span>
              </span>
            </>
          )}
        </div>
      </div>

      {gameState === 'TITLE_MENU' && (
        <div className="text-center py-6 space-y-5 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center mx-auto">
            <Cpu className="w-8 h-8" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Donanım ve Yazılım Avcısı
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Ekrana gelen bilgisayar bileşeninin veya programın Giriş Birimi, Çıkış Birimi, İşlem/Depolama mı yoksa Yazılım mı olduğunu seçin. Art arda doğru yanıtlar seri bonus puan kazandırır!
          </p>
          <button
            type="button"
            onClick={startGame}
            className="min-h-[52px] px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base inline-flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            <span>Oyunu Başlat</span>
          </button>
        </div>
      )}

      {gameState === 'PLAYING' && deck[index] && (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 tabular-nums">
            <span>Kart {index + 1} / {deck.length}</span>
            <span>Seri Kombo: {streak}x</span>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900 text-white text-center space-y-2">
            <Monitor className="w-8 h-8 text-sky-400 mx-auto mb-2" />
            <div className="font-display text-2xl sm:text-3xl font-bold">{deck[index].name}</div>
            <p className="text-slate-300 text-sm sm:text-base">{deck[index].hint}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                disabled={Boolean(feedback)}
                onClick={() => handleGuess(cat.key)}
                className={`min-h-[56px] px-5 py-3.5 rounded-xl font-semibold text-base transition-transform active:scale-[0.99] disabled:opacity-60 ${cat.color}`}
              >
                {cat.label}
              </button>
            ))}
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
                onClick={nextCard}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold whitespace-nowrap shrink-0"
              >
                {lives <= 0 || index + 1 >= deck.length ? 'Sonucu Gör' : 'Sonraki Kart'}
              </button>
            </div>
          )}
        </div>
      )}

      {gameState === 'GAME_OVER' && (
        <div className="text-center py-6 space-y-5 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-amber-500 text-white flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8" />
          </div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            {lives > 0 ? 'Tebrikler, Tüm Kartları Tamamladınız!' : 'Oyun Bitti'}
          </h3>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 font-mono tabular-nums">
            <div className="text-sm text-slate-500">Toplam Puanınız</div>
            <div className="text-3xl font-bold text-blue-700 mt-1">{score}</div>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tekrar Oyna</span>
          </button>
        </div>
      )}
    </div>
  );
};
