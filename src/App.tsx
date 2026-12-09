import React, { useState, useEffect } from 'react';
import { Maximize2, Minimize2, Monitor, Settings, Volume2, VolumeX } from 'lucide-react';
import { DEFAULT_USERS } from './data/users';
import { GRADE_5_LESSONS } from './data/curriculum5';
import { GRADE_6_LESSONS } from './data/curriculum6';
import { GameHighScores, GameId, GradeLevel, PortalUser } from './types';
import { LoginScreen } from './components/LoginScreen';
import { ActiveTab, TopBar } from './components/TopBar';
import { HomeDashboard } from './components/HomeDashboard';
import { LessonView } from './components/LessonView';
import { GamesHub } from './components/games/GamesHub';
import { MebPlatformsSection } from './components/MebPlatformsSection';
import { TeacherSettingsModal } from './components/TeacherSettingsModal';
import { isSoundMuted, playClick, setSoundMuted } from './utils/sound';

const USERS_KEY = 'iho_bty_users_v1';
const SESSION_KEY = 'iho_bty_session_user_v1';
const COMPLETED_KEY = 'iho_bty_completed_units_v1';
const SCORES_KEY = 'iho_bty_high_scores_v1';

const DEFAULT_SCORES: GameHighScores = {
  'hardware-hunter': 0,
  'algorithm-maze': 0,
  'cyber-shield': 0,
  'quiz-duel': 0,
};

export default function App() {
  const [users, setUsers] = useState<PortalUser[]>(() => {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_USERS;
  });

  const [currentUser, setCurrentUser] = useState<PortalUser | null>(() => {
    try {
      const localRaw = localStorage.getItem(SESSION_KEY);
      const sessRaw = sessionStorage.getItem(SESSION_KEY);
      const raw = localRaw || sessRaw;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.username === 'string' && typeof parsed.role === 'string') {
          return parsed as PortalUser;
        }
      }
    } catch {
      // ignore storage errors
    }
    return null;
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [activeGrade, setActiveGrade] = useState<GradeLevel>(5);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(GRADE_5_LESSONS[0].id);

  const [completedUnits, setCompletedUnits] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(COMPLETED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed as string[];
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [highScores, setHighScores] = useState<GameHighScores>(() => {
    try {
      const raw = localStorage.getItem(SCORES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return { ...DEFAULT_SCORES, ...parsed };
        }
      }
    } catch {
      // ignore
    }
    return DEFAULT_SCORES;
  });

  const [smartboardMode, setSmartboardMode] = useState(false);
  const [muted, setMuted] = useState(() => isSoundMuted());
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (smartboardMode) {
      html.classList.add('smartboard-mode');
    } else {
      html.classList.remove('smartboard-mode');
    }
  }, [smartboardMode]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleLogin = (user: PortalUser, remember: boolean) => {
    setCurrentUser(user);
    try {
      if (remember) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      } else {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
      }
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSettingsOpen(false);
    try {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const handleUpdateUsers = (updated: PortalUser[]) => {
    setUsers(updated);
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleToggleComplete = (unitId: string) => {
    setCompletedUnits((prev) => {
      const next = prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId];
      try {
        localStorage.setItem(COMPLETED_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleUpdateHighScore = (gameId: GameId, score: number) => {
    setHighScores((prev) => {
      if (score <= prev[gameId]) return prev;
      const next = { ...prev, [gameId]: score };
      try {
        localStorage.setItem(SCORES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleResetProgress = () => {
    setCompletedUnits([]);
    setHighScores(DEFAULT_SCORES);
    try {
      localStorage.removeItem(COMPLETED_KEY);
      localStorage.removeItem(SCORES_KEY);
    } catch {
      // ignore
    }
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab === 'grade5') {
      setActiveGrade(5);
      if (!selectedUnitId.startsWith('g5-')) {
        setSelectedUnitId(GRADE_5_LESSONS[0].id);
      }
    } else if (tab === 'grade6') {
      setActiveGrade(6);
      if (!selectedUnitId.startsWith('g6-')) {
        setSelectedUnitId(GRADE_6_LESSONS[0].id);
      }
    }
  };

  const handleOpenGradeUnit = (grade: GradeLevel, unitId: string) => {
    setActiveGrade(grade);
    setSelectedUnitId(unitId);
    setActiveTab(grade === 5 ? 'grade5' : 'grade6');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFullscreen = () => {
    playClick();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) playClick();
  };

  if (!currentUser) {
    return <LoginScreen users={users} onLogin={handleLogin} />;
  }

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar activeTab={activeTab} onSelectTab={handleSelectTab} onLogout={handleLogout} />

      {/* Çalışma Alanı Araç Çubuğu: Akıllı Tahta Modu, Ses ve Öğretmen Ayarları */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="text-slate-600 font-medium">
            Hoş geldiniz, <span className="font-semibold text-slate-900">{currentUser.displayName}</span>
            <span aria-hidden="true"> · </span>
            <span>{currentUser.role === 'teacher' ? 'Öğretmen Yetkisi' : 'Öğrenci Görünümü'}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playClick();
                setSmartboardMode((v) => !v);
              }}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                smartboardMode
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>{smartboardMode ? 'Akıllı Tahta Modu Açık' : 'Akıllı Tahta Modu'}</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="hidden sm:inline-flex min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold items-center gap-1.5 whitespace-nowrap"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span>{isFullscreen ? 'Tam Ekrandan Çık' : 'Tam Ekran'}</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Sesi aç' : 'Sesi kapat'}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{muted ? 'Ses Kapalı' : 'Ses Açık'}</span>
            </button>

            {currentUser.role === 'teacher' && (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setSettingsOpen(true);
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Settings className="w-4 h-4" />
                <span>Şifre & Ayarlar</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Ana İçerik Alanı */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeDashboard
            completedUnits={completedUnits}
            onOpenGradeUnit={handleOpenGradeUnit}
            onNavigateTab={handleSelectTab}
          />
        )}

        {(activeTab === 'grade5' || activeTab === 'grade6') && (
          <LessonView
            activeGrade={activeGrade}
            onChangeGrade={(g) => {
              setActiveGrade(g);
              setActiveTab(g === 5 ? 'grade5' : 'grade6');
              const firstId = g === 5 ? GRADE_5_LESSONS[0].id : GRADE_6_LESSONS[0].id;
              setSelectedUnitId(firstId);
            }}
            selectedUnitId={selectedUnitId}
            onSelectUnit={(id) => setSelectedUnitId(id)}
            completedUnits={completedUnits}
            onToggleComplete={handleToggleComplete}
          />
        )}

        {activeTab === 'games' && (
          <GamesHub highScores={highScores} onUpdateHighScore={handleUpdateHighScore} />
        )}

        {activeTab === 'meb' && <MebPlatformsSection />}
      </main>

      {/* Sade ve Kurumsal Alt Bilgi (Footer) */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <div>
            İHO Bilişim Akademisi · İmam Hatip Ortaokulu 5. ve 6. Sınıf Bilişim Teknolojileri ve Yazılım Portalı
          </div>
          <div className="flex items-center gap-5 font-medium">
            <a
              href="https://www.eba.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              EBA
            </a>
            <a
              href="https://mebi.eba.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              MEBİ
            </a>
            <a
              href="https://www.oba.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              ÖBA
            </a>
          </div>
        </div>
      </footer>

      {settingsOpen && (
        <TeacherSettingsModal
          users={users}
          onUpdateUsers={handleUpdateUsers}
          onResetProgress={handleResetProgress}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </div>
  );
}
