import React from 'react';
import { BookOpen, ChevronRight, ExternalLink, Gamepad2, Globe, CheckCircle2 } from 'lucide-react';
import { GRADE_5_LESSONS } from '../data/curriculum5';
import { GRADE_6_LESSONS } from '../data/curriculum6';
import { MEB_PLATFORMS } from '../data/mebLinks';
import { PORTAL_IMAGES } from '../data/assets';
import { SafeImage } from './SafeImage';
import { GradeLevel } from '../types';
import { ActiveTab } from './TopBar';
import { playClick } from '../utils/sound';

interface HomeDashboardProps {
  completedUnits: string[];
  onOpenGradeUnit: (grade: GradeLevel, unitId: string) => void;
  onNavigateTab: (tab: ActiveTab) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  completedUnits,
  onOpenGradeUnit,
  onNavigateTab,
}) => {
  const g5Done = GRADE_5_LESSONS.filter((u) => completedUnits.includes(u.id)).length;
  const g6Done = GRADE_6_LESSONS.filter((u) => completedUnits.includes(u.id)).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Hero Split Section */}
      <section className="bg-white rounded-3xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-xs sm:text-sm font-semibold text-blue-700">
              İmam Hatip Ortaokulu · Bilişim Teknolojileri ve Yazılım
            </div>
            <h1 className="font-display text-3xl sm:text-4xl xl:text-5xl font-bold text-slate-900 leading-[1.12] text-balance">
              Akıllı Tahtada Öğren, Oyna ve Kodla
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              MEB 5. ve 6. sınıf öğretim programına uygun etkileşimli ders anlatımları, sınıf içi oyunlar ve EBA, MEBİ, ÖBA hızlı erişim portalı.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                playClick();
                onOpenGradeUnit(5, GRADE_5_LESSONS[0].id);
              }}
              className="min-h-[50px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              <span>5. Sınıf Derslerine Başla</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playClick();
                onNavigateTab('games');
              }}
              className="min-h-[50px] px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
            >
              <Gamepad2 className="w-5 h-5" />
              <span>Eğitici Oyunları Aç</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-100 min-h-[240px]">
          <SafeImage
            src={PORTAL_IMAGES.classroom}
            alt="Bilişim teknolojileri sınıfında akıllı tahta ve öğrenciler"
            fallbackTitle="5. ve 6. Sınıf BTY Portalı"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 5. Sınıf ve 6. Sınıf Ayrı Ders İçerik Menüleri */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Sınıf Düzeyine Göre Ders İçerikleri
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-1">
            5. ve 6. sınıf ünitelerini doğrudan menüden seçerek konu anlatımına ve etkileşimli etkinliğe geçebilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 5. Sınıf Menüsü Kartı */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="bg-blue-600 text-white p-6 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-blue-100">MEB BTY Müfredatı</div>
                <h3 className="font-display text-2xl font-bold mt-0.5">5. Sınıf Konu Menüsü</h3>
              </div>
              <div className="font-mono tabular-nums text-sm font-semibold bg-blue-700 px-3 py-1.5 rounded-xl">
                {g5Done} / {GRADE_5_LESSONS.length} Tamamlandı
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {GRADE_5_LESSONS.map((unit) => {
                const done = completedUnits.includes(unit.id);
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      onOpenGradeUnit(5, unit.id);
                    }}
                    className="w-full min-h-[56px] px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-blue-50 transition-colors"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="font-mono text-sm font-bold text-blue-600 tabular-nums mt-0.5">
                        0{unit.unitNumber}.
                      </span>
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 text-sm sm:text-base truncate">
                          {unit.title}
                        </div>
                        <div className="text-xs text-slate-500 truncate mt-0.5">{unit.subtitle}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {done && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6. Sınıf Menüsü Kartı */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="bg-indigo-600 text-white p-6 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-indigo-100">MEB BTY Müfredatı</div>
                <h3 className="font-display text-2xl font-bold mt-0.5">6. Sınıf Konu Menüsü</h3>
              </div>
              <div className="font-mono tabular-nums text-sm font-semibold bg-indigo-700 px-3 py-1.5 rounded-xl">
                {g6Done} / {GRADE_6_LESSONS.length} Tamamlandı
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {GRADE_6_LESSONS.map((unit) => {
                const done = completedUnits.includes(unit.id);
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      onOpenGradeUnit(6, unit.id);
                    }}
                    className="w-full min-h-[56px] px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-indigo-50 transition-colors"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="font-mono text-sm font-bold text-indigo-600 tabular-nums mt-0.5">
                        0{unit.unitNumber}.
                      </span>
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 text-sm sm:text-base truncate">
                          {unit.title}
                        </div>
                        <div className="text-xs text-slate-500 truncate mt-0.5">{unit.subtitle}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {done && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Hızlı EBA / MEBİ / ÖBA Erişim Şeridi */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold">
              MEB Dijital Platformlarına Hızlı Erişim
            </h2>
            <p className="text-slate-300 text-sm mt-1">
              EBA, MEBİ, ÖBA ve diğer eğitim araçları tek ekranda.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playClick();
              onNavigateTab('meb');
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold whitespace-nowrap self-start sm:self-auto"
          >
            Tüm Linkleri Gör
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {MEB_PLATFORMS.slice(0, 3).map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-between gap-3 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Globe className="w-5 h-5 text-sky-400 shrink-0" />
                <div className="min-w-0">
                  <div className="font-semibold text-white text-sm truncate">{link.shortTitle}</div>
                  <div className="text-xs text-slate-300 truncate">{link.category}</div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-300 shrink-0" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
