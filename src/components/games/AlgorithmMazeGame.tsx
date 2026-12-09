import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  Bot,
  Flag,
  Play,
  RotateCcw,
  RotateCw,
  Trash2,
  Trophy,
  Repeat,
} from 'lucide-react';
import { playClick, playError, playStep, playSuccess, playVictory } from '../../utils/sound';

interface AlgorithmMazeGameProps {
  bestScore: number;
  onSaveScore: (score: number) => void;
  onBack: () => void;
}

type CommandBlock = 'FORWARD' | 'TURN_RIGHT' | 'TURN_LEFT' | 'FORWARD_2';
type Direction = 0 | 1 | 2 | 3; // 0: Up, 1: Right, 2: Down, 3: Left

interface LevelConfig {
  id: number;
  title: string;
  gradeTag: string;
  size: number;
  start: { r: number; c: number; dir: Direction };
  goal: { r: number; c: number };
  walls: string[]; // "r,c"
  maxBlocks: number;
}

const LEVELS: LevelConfig[] = [
  {
    id: 1,
    title: 'Seviye 1: Düz İlerleme',
    gradeTag: '5. Sınıf Başlangıç',
    size: 5,
    start: { r: 4, c: 1, dir: 0 },
    goal: { r: 1, c: 1 },
    walls: ['2,2', '3,0'],
    maxBlocks: 5,
  },
  {
    id: 2,
    title: 'Seviye 2: İlk Dönüş',
    gradeTag: '5. Sınıf Sıralı Algoritma',
    size: 5,
    start: { r: 4, c: 0, dir: 0 },
    goal: { r: 2, c: 3 },
    walls: ['4,1', '3,1', '1,2'],
    maxBlocks: 8,
  },
  {
    id: 3,
    title: 'Seviye 3: Engelli Yol',
    gradeTag: '5. Sınıf Kararlı Yol',
    size: 5,
    start: { r: 4, c: 2, dir: 0 },
    goal: { r: 0, c: 4 },
    walls: ['3,2', '2,2', '1,1', '1,3', '2,4'],
    maxBlocks: 10,
  },
  {
    id: 4,
    title: 'Seviye 4: Çift Adım Döngüsü',
    gradeTag: '6. Sınıf Döngü Mantığı',
    size: 5,
    start: { r: 4, c: 0, dir: 1 },
    goal: { r: 0, c: 4 },
    walls: ['3,0', '3,1', '3,2', '1,2', '1,3'],
    maxBlocks: 8,
  },
  {
    id: 5,
    title: 'Seviye 5: Büyük Labirent',
    gradeTag: '6. Sınıf Usta Kodlayıcı',
    size: 5,
    start: { r: 4, c: 4, dir: 3 },
    goal: { r: 0, c: 0 },
    walls: ['3,4', '3,3', '3,2', '1,0', '1,1', '1,2', '2,4'],
    maxBlocks: 12,
  },
];

const COMMAND_LABELS: Record<CommandBlock, string> = {
  FORWARD: 'İleri Git (1)',
  FORWARD_2: '2x İleri Git',
  TURN_RIGHT: 'Sağa Dön',
  TURN_LEFT: 'Sola Dön',
};

export const AlgorithmMazeGame: React.FC<AlgorithmMazeGameProps> = ({ bestScore, onSaveScore, onBack }) => {
  const [gameState, setGameState] = useState<'TITLE_MENU' | 'PLAYING' | 'GAME_OVER'>('TITLE_MENU');
  const [levelIdx, setLevelIdx] = useState(0);
  const [program, setProgram] = useState<CommandBlock[]>([]);
  const [robot, setRobot] = useState(LEVELS[0].start);
  const [isRunning, setIsRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [statusMsg, setStatusMsg] = useState<string>('Komut bloklarını ekleyip Çalıştır tuşuna basın.');
  const timerRef = useRef<number | null>(null);

  const level = LEVELS[levelIdx];

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const loadLevel = (idx: number) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setLevelIdx(idx);
    setProgram([]);
    setRobot(LEVELS[idx].start);
    setIsRunning(false);
    setStatusMsg('Komut bloklarını ekleyip Çalıştır tuşuna basın.');
  };

  const startGame = () => {
    playClick();
    setScore(0);
    loadLevel(0);
    setGameState('PLAYING');
  };

  const addBlock = (cmd: CommandBlock) => {
    if (isRunning || program.length >= level.maxBlocks) return;
    playClick();
    setProgram((p) => [...p, cmd]);
  };

  const resetPosition = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    playClick();
    setRobot(level.start);
    setIsRunning(false);
    setStatusMsg('Robot başlangıç noktasına döndü.');
  };

  const runProgram = () => {
    if (isRunning || program.length === 0) return;
    setIsRunning(true);
    setRobot(level.start);
    setStatusMsg('Algoritma adım adım çalıştırılıyor...');

    // Expand FORWARD_2 into two single steps for crisp animation
    const steps: Array<'FORWARD' | 'TURN_RIGHT' | 'TURN_LEFT'> = [];
    program.forEach((cmd) => {
      if (cmd === 'FORWARD_2') {
        steps.push('FORWARD', 'FORWARD');
      } else {
        steps.push(cmd);
      }
    });

    let cur = { ...level.start };
    let stepIdx = 0;

    const executeNext = () => {
      if (stepIdx >= steps.length) {
        if (cur.r === level.goal.r && cur.c === level.goal.c) {
          const gained = 100 + Math.max(0, level.maxBlocks - program.length) * 15;
          const total = score + gained;
          setScore(total);
          onSaveScore(total);
          playSuccess();
          setIsRunning(false);
          setStatusMsg(`Harika! Hedefe ulaşıldı (+${gained} puan).`);

          timerRef.current = window.setTimeout(() => {
            if (levelIdx + 1 < LEVELS.length) {
              loadLevel(levelIdx + 1);
            } else {
              playVictory();
              setGameState('GAME_OVER');
            }
          }, 900);
        } else {
          playError();
          setIsRunning(false);
          setStatusMsg('Robot hedef bayrağa ulaşamadı. Komutları düzenleyip tekrar deneyin.');
        }
        return;
      }

      const act = steps[stepIdx];
      if (act === 'TURN_RIGHT') {
        cur = { ...cur, dir: ((cur.dir + 1) % 4) as Direction };
      } else if (act === 'TURN_LEFT') {
        cur = { ...cur, dir: ((cur.dir + 3) % 4) as Direction };
      } else {
        const dr = cur.dir === 0 ? -1 : cur.dir === 2 ? 1 : 0;
        const dc = cur.dir === 1 ? 1 : cur.dir === 3 ? -1 : 0;
        const nr = cur.r + dr;
        const nc = cur.c + dc;
        if (nr < 0 || nr >= level.size || nc < 0 || nc >= level.size || level.walls.includes(`${nr},${nc}`)) {
          playError();
          setIsRunning(false);
          setStatusMsg('Dikkat! Robot engele veya duvara çarptı. Sıfırlayıp düzeltin.');
          return;
        }
        cur = { ...cur, r: nr, c: nc };
      }

      playStep();
      setRobot(cur);
      stepIdx += 1;

      if (cur.r === level.goal.r && cur.c === level.goal.c) {
        stepIdx = steps.length; // Reached goal early!
      }

      timerRef.current = window.setTimeout(executeNext, 340);
    };

    timerRef.current = window.setTimeout(executeNext, 250);
  };

  const rotationDeg = robot.dir * 90;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-5xl mx-auto space-y-6">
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
              <span className="text-indigo-700 font-mono">Puan: {score}</span>
              <span className="text-slate-700 font-mono">
                Seviye {levelIdx + 1}/{LEVELS.length}
              </span>
            </>
          )}
        </div>
      </div>

      {gameState === 'TITLE_MENU' && (
        <div className="text-center py-6 space-y-5 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mx-auto">
            <Bot className="w-8 h-8" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Algoritma ve Kodlama Labirenti
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Sevimli kodlama robotunu engellere çarpmadan kırmızı hedef bayrağa ulaştırın. Blokları sıraya dizin, Çalıştır tuşuna basın ve algoritmanızı test edin!
          </p>
          <button
            type="button"
            onClick={startGame}
            className="min-h-[52px] px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base inline-flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            <span>Labirente Başla</span>
          </button>
        </div>
      )}

      {gameState === 'PLAYING' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Izgara Sahnesi */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-indigo-700">{level.gradeTag}</div>
                <h3 className="font-display text-lg font-bold text-slate-900">{level.title}</h3>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-1.5 p-3 rounded-2xl bg-slate-900 max-w-[380px] mx-auto lg:mx-0">
              {Array.from({ length: level.size * level.size }).map((_, i) => {
                const r = Math.floor(i / level.size);
                const c = i % level.size;
                const isWall = level.walls.includes(`${r},${c}`);
                const isGoal = level.goal.r === r && level.goal.c === c;
                const isRobot = robot.r === r && robot.c === c;

                return (
                  <div
                    key={`${r}-${c}`}
                    className={`aspect-square rounded-xl flex items-center justify-center relative ${
                      isWall ? 'bg-slate-700 border border-slate-600' : 'bg-slate-800 border border-slate-700'
                    }`}
                  >
                    {isGoal && !isRobot && <Flag className="w-6 h-6 text-rose-400" />}
                    {isRobot && (
                      <div
                        style={{ transform: `rotate(${rotationDeg}deg)` }}
                        className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center transition-transform duration-200 shadow"
                      >
                        <ArrowUp className="w-6 h-6 stroke-[2.5]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 text-sm font-medium text-slate-800">
              {statusMsg}
            </div>
          </div>

          {/* Blok Dizme Alanı */}
          <div className="lg:col-span-6 space-y-4">
            <div>
              <div className="text-sm font-semibold text-slate-800 mb-2">Komut Blokları Ekle</div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={isRunning || program.length >= level.maxBlocks}
                  onClick={() => addBlock('FORWARD')}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <ArrowUp className="w-4 h-4" />
                  <span>İleri Git (1)</span>
                </button>
                <button
                  type="button"
                  disabled={isRunning || program.length >= level.maxBlocks}
                  onClick={() => addBlock('FORWARD_2')}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Repeat className="w-4 h-4" />
                  <span>2x İleri Git</span>
                </button>
                <button
                  type="button"
                  disabled={isRunning || program.length >= level.maxBlocks}
                  onClick={() => addBlock('TURN_LEFT')}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Sola Dön</span>
                </button>
                <button
                  type="button"
                  disabled={isRunning || program.length >= level.maxBlocks}
                  onClick={() => addBlock('TURN_RIGHT')}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <RotateCw className="w-4 h-4" />
                  <span>Sağa Dön</span>
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 min-h-[160px] space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Algoritma Dizilimi</span>
                <span className="font-mono tabular-nums">
                  {program.length} / {level.maxBlocks} Blok
                </span>
              </div>

              {program.length === 0 ? (
                <p className="text-sm text-slate-400 py-8 text-center">
                  Yukarıdaki bloklara dokunarak kod sıranızı oluşturun.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2 pt-1">
                  {program.map((cmd, idx) => (
                    <button
                      key={`${cmd}-${idx}`}
                      type="button"
                      disabled={isRunning}
                      onClick={() => {
                        playClick();
                        setProgram((p) => p.filter((_, i) => i !== idx));
                      }}
                      title="Kaldırmak için dokunun"
                      className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-rose-50 hover:border-rose-300 inline-flex items-center gap-1.5"
                    >
                      <span className="font-mono text-slate-400">{idx + 1}.</span>
                      <span>{COMMAND_LABELS[cmd]}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={isRunning || program.length === 0}
                onClick={runProgram}
                className="flex-1 min-h-[50px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Play className="w-4 h-4" />
                <span>Çalıştır</span>
              </button>
              <button
                type="button"
                onClick={resetPosition}
                className="min-h-[50px] px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Sıfırla</span>
              </button>
              <button
                type="button"
                disabled={isRunning || program.length === 0}
                onClick={() => {
                  playClick();
                  setProgram([]);
                  setRobot(level.start);
                }}
                className="min-h-[50px] px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-sm inline-flex items-center gap-2 disabled:opacity-50"
              >
                <Trash2 className="w-4 h-4" />
                <span>Temizle</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {gameState === 'GAME_OVER' && (
        <div className="text-center py-6 space-y-5 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8" />
          </div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Tüm Labirent Seviyelerini Çözdünüz!
          </h3>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 font-mono tabular-nums">
            <div className="text-sm text-slate-500">Toplam Kodlama Puanı</div>
            <div className="text-3xl font-bold text-indigo-700 mt-1">{score}</div>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tekrar Oyna</span>
          </button>
        </div>
      )}
    </div>
  );
};
