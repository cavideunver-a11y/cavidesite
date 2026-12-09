import React, { useState } from 'react';
import { Bot, Cpu, Play, Shield, Trophy } from 'lucide-react';
import { GameHighScores, GameId } from '../../types';
import { HardwareHunterGame } from './HardwareHunterGame';
import { AlgorithmMazeGame } from './AlgorithmMazeGame';
import { CyberShieldGame } from './CyberShieldGame';
import { BtyQuizDuelGame } from './BtyQuizDuelGame';
import { playClick } from '../../utils/sound';

interface GamesHubProps {
  highScores: GameHighScores;
  onUpdateHighScore: (gameId: GameId, score: number) => void;
}

export const GamesHub: React.FC<GamesHubProps> = ({ highScores, onUpdateHighScore }) => {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);

  if (activeGame === 'hardware-hunter') {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <HardwareHunterGame
          bestScore={highScores['hardware-hunter']}
          onSaveScore={(s) => onUpdateHighScore('hardware-hunter', s)}
          onBack={() => setActiveGame(null)}
        />
      </section>
    );
  }

  if (activeGame === 'algorithm-maze') {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <AlgorithmMazeGame
          bestScore={highScores['algorithm-maze']}
          onSaveScore={(s) => onUpdateHighScore('algorithm-maze', s)}
          onBack={() => setActiveGame(null)}
        />
      </section>
    );
  }

  if (activeGame === 'cyber-shield') {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <CyberShieldGame
          bestScore={highScores['cyber-shield']}
          onSaveScore={(s) => onUpdateHighScore('cyber-shield', s)}
          onBack={() => setActiveGame(null)}
        />
      </section>
    );
  }

  if (activeGame === 'quiz-duel') {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <BtyQuizDuelGame
          bestScore={highScores['quiz-duel']}
          onSaveScore={(s) => onUpdateHighScore('quiz-duel', s)}
          onBack={() => setActiveGame(null)}
        />
      </section>
    );
  }

  const games: {
    id: GameId;
    title: string;
    meta: string;
    description: string;
    icon: typeof Cpu;
    accentBg: string;
    btnBg: string;
  }[] = [
    {
      id: 'hardware-hunter',
      title: 'Donanım ve Yazılım Avcısı',
      meta: '5. Sınıf · 1. Ünite · Bireysel / Tahta',
      description:
        'Klavye, RAM, CPU, Pardus ve Scratch gibi bileşenleri doğru kategoriye yerleştirerek seri puan toplayın.',
      icon: Cpu,
      accentBg: 'bg-blue-600 text-white',
      btnBg: 'bg-blue-600 hover:bg-blue-700 text-white',
    },
    {
      id: 'algorithm-maze',
      title: 'Algoritma ve Kodlama Labirenti',
      meta: '5. ve 6. Sınıf · 5 Seviye · Blok Kodlama',
      description:
        'İleri, Sağa Dön, Sola Dön ve 2x İleri bloklarını dizerek robotu engellere çarpmadan hedef bayrağa ulaştırın.',
      icon: Bot,
      accentBg: 'bg-indigo-600 text-white',
      btnBg: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    },
    {
      id: 'cyber-shield',
      title: 'Siber Kalkan — Dijital Dedektif',
      meta: '5. ve 6. Sınıf · Güvenlik ve Etik',
      description:
        'Oltalama mesajlarını, zayıf parolaları ve dijital etik kurallarını ayırt ederek kalkanınızı koruyun.',
      icon: Shield,
      accentBg: 'bg-teal-600 text-white',
      btnBg: 'bg-teal-600 hover:bg-teal-700 text-white',
    },
    {
      id: 'quiz-duel',
      title: 'Bilişim Bilgi Yarışması (Takım Düellosu)',
      meta: '5. ve 6. Sınıf · A/B Takımı · Akıllı Tahta',
      description:
        'Sınıfı iki gruba bölerek veya tek başınıza %50 joker hakkıyla 10 soruluk BTY bilgi yarışması oynayın.',
      icon: Trophy,
      accentBg: 'bg-amber-600 text-white',
      btnBg: 'bg-amber-600 hover:bg-amber-700 text-white',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
          Eğitici Bilişim Oyunları
        </h1>
        <p className="text-slate-600 mt-1">
          Akıllı tahta, bilgisayar ve mobil cihazlar için dokunmatik uyumlu MEB BTY ders oyunları.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {games.map((g) => {
          const Icon = g.icon;
          return (
            <div
              key={g.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${g.accentBg}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="font-mono text-xs text-slate-500 tabular-nums">
                    En Yüksek Skor: {highScores[g.id]}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500">{g.meta}</div>
                  <h2 className="font-display text-xl font-bold text-slate-900 mt-1">{g.title}</h2>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{g.description}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  playClick();
                  setActiveGame(g.id);
                }}
                className={`min-h-[48px] px-5 py-3 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors ${g.btnBg}`}
              >
                <Play className="w-4 h-4" />
                <span>Oyunu Aç</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
