import React, { useState } from 'react';
import { ArrowLeft, Play, RotateCcw, Sparkles, Trophy, Users, User } from 'lucide-react';
import { GRADE_5_LESSONS } from '../../data/curriculum5';
import { GRADE_6_LESSONS } from '../../data/curriculum6';
import { QuizQuestion } from '../../types';
import { playClick, playError, playSuccess, playVictory } from '../../utils/sound';

interface BtyQuizDuelGameProps {
  bestScore: number;
  onSaveScore: (score: number) => void;
  onBack: () => void;
}

type GradeFilter = 'all' | '5' | '6';
type PlayMode = 'solo' | 'duel';

interface TaggedQuestion extends QuizQuestion {
  gradeLabel: string;
}

const ALL_QUESTIONS: TaggedQuestion[] = [
  ...GRADE_5_LESSONS.flatMap((u) =>
    u.quiz.map((q) => ({ ...q, gradeLabel: `5. Sınıf · ${u.unitNumber}. Ünite` }))
  ),
  ...GRADE_6_LESSONS.flatMap((u) =>
    u.quiz.map((q) => ({ ...q, gradeLabel: `6. Sınıf · ${u.unitNumber}. Ünite` }))
  ),
];

export const BtyQuizDuelGame: React.FC<BtyQuizDuelGameProps> = ({ bestScore, onSaveScore, onBack }) => {
  const [gameState, setGameState] = useState<'TITLE_MENU' | 'PLAYING' | 'GAME_OVER'>('TITLE_MENU');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [playMode, setPlayMode] = useState<PlayMode>('duel');
  const [questions, setQuestions] = useState<TaggedQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [turn, setTurn] = useState<'A' | 'B'>('A');
  const [scores, setScores] = useState({ A: 0, B: 0 });
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [hiddenOptions, setHiddenOptions] = useState<number[]>([]);
  const [jokerUsed, setJokerUsed] = useState({ A: false, B: false });

  const startQuiz = () => {
    playClick();
    const pool = ALL_QUESTIONS.filter((q) => {
      if (gradeFilter === '5') return q.gradeLabel.startsWith('5.');
      if (gradeFilter === '6') return q.gradeLabel.startsWith('6.');
      return true;
    });
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 10);
    setQuestions(shuffled);
    setQIndex(0);
    setTurn('A');
    setScores({ A: 0, B: 0 });
    setSelectedOpt(null);
    setHiddenOptions([]);
    setJokerUsed({ A: false, B: false });
    setGameState('PLAYING');
  };

  const handleSelect = (optIdx: number) => {
    if (selectedOpt !== null) return;
    const current = questions[qIndex];
    setSelectedOpt(optIdx);

    if (optIdx === current.correctIndex) {
      playSuccess();
      setScores((prev) => {
        const updated = { ...prev, [turn]: prev[turn] + 20 };
        onSaveScore(Math.max(updated.A, updated.B));
        return updated;
      });
    } else {
      playError();
    }
  };

  const useHalfJoker = () => {
    if (selectedOpt !== null || jokerUsed[turn]) return;
    playClick();
    const current = questions[qIndex];
    const wrongIndices = current.options
      .map((_, i) => i)
      .filter((i) => i !== current.correctIndex)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    setHiddenOptions(wrongIndices);
    setJokerUsed((prev) => ({ ...prev, [turn]: true }));
  };

  const nextQuestion = () => {
    playClick();
    if (qIndex + 1 >= questions.length) {
      playVictory();
      onSaveScore(Math.max(scores.A, scores.B));
      setGameState('GAME_OVER');
      return;
    }
    setQIndex((i) => i + 1);
    setSelectedOpt(null);
    setHiddenOptions([]);
    if (playMode === 'duel') {
      setTurn((t) => (t === 'A' ? 'B' : 'A'));
    }
  };

  const currentQ = questions[qIndex];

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

        <div className="text-sm font-semibold text-slate-600 tabular-nums">
          En Yüksek Skor: {bestScore}
        </div>
      </div>

      {gameState === 'TITLE_MENU' && (
        <div className="py-4 space-y-6 max-w-2xl mx-auto">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-amber-500 text-white flex items-center justify-center mx-auto">
              <Trophy className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Bilişim Bilgi Yarışması
            </h2>
            <p className="text-slate-600">
              Akıllı tahtada sınıfı iki gruba bölerek takım düellosu yapın veya bireysel olarak bilginizi test edin.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="text-xs font-semibold text-slate-500">Sınıf Seviyesi</div>
              <div className="flex flex-col gap-2">
                {[
                  { id: 'all', label: '5. ve 6. Sınıf Karma' },
                  { id: '5', label: 'Sadece 5. Sınıf' },
                  { id: '6', label: 'Sadece 6. Sınıf' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      setGradeFilter(opt.id as GradeFilter);
                    }}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold text-left ${
                      gradeFilter === opt.id ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="text-xs font-semibold text-slate-500">Oyun Modu</div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setPlayMode('duel');
                  }}
                  className={`min-h-[48px] px-4 py-2 rounded-xl text-sm font-semibold text-left flex items-center gap-2 ${
                    playMode === 'duel' ? 'bg-amber-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
                  }`}
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Sınıf Düellosu (A Takımı vs B Takımı)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setPlayMode('solo');
                  }}
                  className={`min-h-[48px] px-4 py-2 rounded-xl text-sm font-semibold text-left flex items-center gap-2 ${
                    playMode === 'solo' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
                  }`}
                >
                  <User className="w-4 h-4 shrink-0" />
                  <span>Bireysel Yarışma (Tek Oyuncu)</span>
                </button>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={startQuiz}
              className="min-h-[52px] px-8 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-base inline-flex items-center gap-2"
            >
              <Play className="w-5 h-5" />
              <span>Yarışmayı Başlat (10 Soru)</span>
            </button>
          </div>
        </div>
      )}

      {gameState === 'PLAYING' && currentQ && (
        <div className="space-y-5">
          {/* Skor Tablosu */}
          <div className="grid grid-cols-2 gap-3">
            <div
              className={`p-4 rounded-xl border transition-colors ${
                turn === 'A' ? 'bg-blue-600 text-white border-blue-700' : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <div className="text-xs font-semibold">
                {playMode === 'duel' ? 'A Takımı' : 'Öğrenci Puanı'} {playMode === 'duel' && turn === 'A' ? '(Sıra Sizde)' : ''}
              </div>
              <div className="font-mono tabular-nums text-2xl font-bold mt-1">{scores.A}</div>
            </div>

            {playMode === 'duel' ? (
              <div
                className={`p-4 rounded-xl border transition-colors ${
                  turn === 'B' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <div className="text-xs font-semibold">
                  B Takımı {turn === 'B' ? '(Sıra Sizde)' : ''}
                </div>
                <div className="font-mono tabular-nums text-2xl font-bold mt-1">{scores.B}</div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-semibold text-slate-500">İlerleme</div>
                <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 mt-1">
                  {qIndex + 1} / {questions.length}
                </div>
              </div>
            )}
          </div>

          {/* Soru Alanı */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{currentQ.gradeLabel}</span>
              <span className="font-mono tabular-nums">Soru {qIndex + 1}/{questions.length}</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug">{currentQ.question}</h3>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={selectedOpt !== null || jokerUsed[turn]}
              onClick={useHalfJoker}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-40"
            >
              <Sparkles className="w-4 h-4" />
              <span>%50 Yarı Yarıya Joker {jokerUsed[turn] ? '(Kullanıldı)' : ''}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQ.options.map((opt, oIdx) => {
              if (hiddenOptions.includes(oIdx)) {
                return (
                  <div
                    key={opt}
                    className="min-h-[56px] px-4 py-3 rounded-xl border border-dashed border-slate-200 bg-slate-50 text-slate-300 text-sm flex items-center"
                  >
                    Elendi
                  </div>
                );
              }
              const answered = selectedOpt !== null;
              const isCorrect = oIdx === currentQ.correctIndex;
              const isChosen = oIdx === selectedOpt;

              let style = 'bg-white border-slate-200 hover:border-blue-500 text-slate-900';
              if (answered) {
                if (isCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                else if (isChosen) style = 'bg-rose-50 border-rose-500 text-rose-950';
                else style = 'bg-white border-slate-200 text-slate-400';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelect(oIdx)}
                  className={`min-h-[56px] px-4 py-3 rounded-xl border text-left text-sm sm:text-base transition-colors ${style}`}
                >
                  <span className="font-mono font-bold mr-2">{String.fromCharCode(65 + oIdx)})</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {selectedOpt !== null && (
            <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-slate-800">{currentQ.explanation}</p>
              <button
                type="button"
                onClick={nextQuestion}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold whitespace-nowrap shrink-0"
              >
                {qIndex + 1 >= questions.length ? 'Sonuçları Gör' : 'Sonraki Soru'}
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
            {playMode === 'duel'
              ? scores.A > scores.B
                ? 'A Takımı Kazandı!'
                : scores.B > scores.A
                ? 'B Takımı Kazandı!'
                : 'Berabere Bitti!'
              : 'Yarışma Tamamlandı!'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono tabular-nums">
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
              <div className="text-xs text-blue-700">{playMode === 'duel' ? 'A Takımı' : 'Toplam Puan'}</div>
              <div className="text-2xl font-bold text-blue-900 mt-1">{scores.A}</div>
            </div>
            {playMode === 'duel' && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="text-xs text-emerald-700">B Takımı</div>
                <div className="text-2xl font-bold text-emerald-900 mt-1">{scores.B}</div>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={startQuiz}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Yeni Yarışma Başlat</span>
          </button>
        </div>
      )}
    </div>
  );
};
