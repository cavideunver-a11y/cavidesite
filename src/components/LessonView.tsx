import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Lightbulb,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { GradeLevel, LessonUnit } from '../types';
import { GRADE_5_LESSONS } from '../data/curriculum5';
import { GRADE_6_LESSONS } from '../data/curriculum6';
import { PORTAL_IMAGES } from '../data/assets';
import { SafeImage } from './SafeImage';
import { LessonInteractiveWidget } from './LessonInteractiveWidget';
import { playClick, playError, playSuccess } from '../utils/sound';

interface LessonViewProps {
  activeGrade: GradeLevel;
  onChangeGrade: (grade: GradeLevel) => void;
  selectedUnitId: string;
  onSelectUnit: (unitId: string) => void;
  completedUnits: string[];
  onToggleComplete: (unitId: string) => void;
}

const THEME_STYLES: Record<
  LessonUnit['accentTheme'],
  { banner: string; button: string; soft: string; text: string }
> = {
  cobalt: {
    banner: 'bg-blue-600 text-white',
    button: 'bg-blue-600 hover:bg-blue-700 text-white',
    soft: 'bg-blue-50 border-blue-200',
    text: 'text-blue-700',
  },
  emerald: {
    banner: 'bg-emerald-600 text-white',
    button: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    soft: 'bg-emerald-50 border-emerald-200',
    text: 'text-emerald-700',
  },
  indigo: {
    banner: 'bg-indigo-600 text-white',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    soft: 'bg-indigo-50 border-indigo-200',
    text: 'text-indigo-700',
  },
  amber: {
    banner: 'bg-amber-600 text-white',
    button: 'bg-amber-600 hover:bg-amber-700 text-white',
    soft: 'bg-amber-50 border-amber-200',
    text: 'text-amber-700',
  },
  teal: {
    banner: 'bg-teal-600 text-white',
    button: 'bg-teal-600 hover:bg-teal-700 text-white',
    soft: 'bg-teal-50 border-teal-200',
    text: 'text-teal-700',
  },
};

export const LessonView: React.FC<LessonViewProps> = ({
  activeGrade,
  onChangeGrade,
  selectedUnitId,
  onSelectUnit,
  completedUnits,
  onToggleComplete,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [openGradeMenu, setOpenGradeMenu] = useState<GradeLevel | 'both'>('both');

  const allLessons = activeGrade === 5 ? GRADE_5_LESSONS : GRADE_6_LESSONS;
  const currentLesson =
    [...GRADE_5_LESSONS, ...GRADE_6_LESSONS].find((u) => u.id === selectedUnitId) ||
    allLessons[0];

  const currentIdx = allLessons.findIndex((u) => u.id === currentLesson.id);
  const prevUnit = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextUnit = currentIdx >= 0 && currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;

  useEffect(() => {
    setAnswers({});
  }, [currentLesson.id]);

  const theme = THEME_STYLES[currentLesson.accentTheme];
  const isCompleted = completedUnits.includes(currentLesson.id);

  const handleAnswer = (qId: string, optionIdx: number, correctIdx: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
    if (optionIdx === correctIdx) {
      playSuccess();
    } else {
      playError();
    }
  };

  const heroImage =
    currentLesson.imageKey === 'hardware'
      ? PORTAL_IMAGES.hardware
      : currentLesson.imageKey === 'coding'
      ? PORTAL_IMAGES.coding
      : currentLesson.imageKey === 'cyber'
      ? PORTAL_IMAGES.cyber
      : PORTAL_IMAGES.classroom;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sol: 5. Sınıf ve 6. Sınıf Ayrı Başlıklarda İçerik Menüsü */}
        <aside className="lg:col-span-4 xl:col-span-3 space-y-4 lg:sticky lg:top-24">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">Ders İçerik Menüsü</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                5. ve 6. sınıf MEB BTY ünitelerini seçin
              </p>
            </div>

            {/* 5. Sınıf Başlığı ve Menüsü */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  onChangeGrade(5);
                  setOpenGradeMenu((prev) => (prev === 5 ? 'both' : 5));
                }}
                className={`w-full min-h-[48px] px-4 py-3 flex items-center justify-between font-semibold text-sm transition-colors ${
                  activeGrade === 5 ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>5. Sınıf BTY Konuları</span>
                <span className="font-mono text-xs tabular-nums">
                  {GRADE_5_LESSONS.filter((u) => completedUnits.includes(u.id)).length}/{GRADE_5_LESSONS.length}
                </span>
              </button>
              {(openGradeMenu === 'both' || openGradeMenu === 5 || activeGrade === 5) && (
                <div className="divide-y divide-slate-100 bg-white">
                  {GRADE_5_LESSONS.map((unit) => {
                    const active = unit.id === currentLesson.id;
                    const done = completedUnits.includes(unit.id);
                    return (
                      <button
                        key={unit.id}
                        type="button"
                        onClick={() => {
                          playClick();
                          onChangeGrade(5);
                          onSelectUnit(unit.id);
                        }}
                        className={`w-full min-h-[48px] px-3.5 py-2.5 text-left text-sm flex items-start gap-2.5 transition-colors ${
                          active ? 'bg-blue-50 text-blue-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="font-mono text-xs text-slate-400 mt-0.5 tabular-nums">
                          0{unit.unitNumber}.
                        </span>
                        <span className="flex-1 leading-snug">{unit.title}</span>
                        {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 6. Sınıf Başlığı ve Menüsü */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  onChangeGrade(6);
                  setOpenGradeMenu((prev) => (prev === 6 ? 'both' : 6));
                }}
                className={`w-full min-h-[48px] px-4 py-3 flex items-center justify-between font-semibold text-sm transition-colors ${
                  activeGrade === 6 ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>6. Sınıf BTY Konuları</span>
                <span className="font-mono text-xs tabular-nums">
                  {GRADE_6_LESSONS.filter((u) => completedUnits.includes(u.id)).length}/{GRADE_6_LESSONS.length}
                </span>
              </button>
              {(openGradeMenu === 'both' || openGradeMenu === 6 || activeGrade === 6) && (
                <div className="divide-y divide-slate-100 bg-white">
                  {GRADE_6_LESSONS.map((unit) => {
                    const active = unit.id === currentLesson.id;
                    const done = completedUnits.includes(unit.id);
                    return (
                      <button
                        key={unit.id}
                        type="button"
                        onClick={() => {
                          playClick();
                          onChangeGrade(6);
                          onSelectUnit(unit.id);
                        }}
                        className={`w-full min-h-[48px] px-3.5 py-2.5 text-left text-sm flex items-start gap-2.5 transition-colors ${
                          active ? 'bg-indigo-50 text-indigo-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="font-mono text-xs text-slate-400 mt-0.5 tabular-nums">
                          0{unit.unitNumber}.
                        </span>
                        <span className="flex-1 leading-snug">{unit.title}</span>
                        {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Sağ: Seçili Ders Anlatımı, Etkileşimli Laboratuvar ve Mini Test */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-6">
          {/* Ünite Başlık Kartı */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span>{currentLesson.grade}. Sınıf Bilişim Teknolojileri ve Yazılım</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentLesson.unitNumber}. Ünite</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentLesson.duration}</span>
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight text-balance">
                    {currentLesson.title}
                  </h1>
                  <p className="text-slate-600 text-base leading-relaxed">{currentLesson.subtitle}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSuccess();
                      onToggleComplete(currentLesson.id);
                    }}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
                      isCompleted
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isCompleted ? 'Ünite Tamamlandı' : 'Üniteyi Tamamlandı İşaretle'}</span>
                  </button>
                </div>
              </div>

              <div className="md:col-span-5 bg-slate-100 min-h-[200px] relative">
                <SafeImage
                  src={heroImage}
                  alt={currentLesson.title}
                  fallbackTitle={currentLesson.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Kazanımlar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Compass className={`w-5 h-5 ${theme.text}`} />
              <h2 className="font-display text-lg font-bold text-slate-900">MEB Ders Kazanımları</h2>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentLesson.objectives.map((obj, idx) => (
                <li key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 flex gap-2.5">
                  <span className="font-mono text-xs font-bold text-slate-400 mt-0.5 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ders Anlatım Bölümleri */}
          {currentLesson.sections.map((section) => (
            <article key={section.title} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">{section.title}</h2>
                <p className="text-slate-600 mt-1.5 leading-relaxed">{section.summary}</p>
              </div>

              <ul className="space-y-3">
                {section.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700 leading-relaxed">
                    <BookOpen className={`w-4 h-4 shrink-0 mt-1.5 ${theme.text}`} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {section.keyTerms.length > 0 && (
                <div className="pt-2 border-t border-slate-100">
                  <div className="text-xs font-semibold text-slate-500 mb-3">Önemli Kavramlar</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {section.keyTerms.map((kt) => (
                      <div key={kt.term} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="font-semibold text-sm text-slate-900">{kt.term}</div>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1">{kt.definition}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {section.exampleNote && (
                <div className={`p-4 rounded-xl border ${theme.soft} text-sm text-slate-800 flex items-start gap-2.5`}>
                  <Lightbulb className={`w-5 h-5 shrink-0 ${theme.text}`} />
                  <span>{section.exampleNote}</span>
                </div>
              )}
            </article>
          ))}

          {/* İmam Hatip Değerler Eğitimi Notu */}
          <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <p className="text-sm sm:text-base text-emerald-950 leading-relaxed">{currentLesson.valuesNote}</p>
          </div>

          {/* Etkileşimli Uygulama / Simülasyon */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div>
              <div className={`inline-block text-xs font-semibold ${theme.text}`}>Etkileşimli Sınıf Etkinliği</div>
              <h2 className="font-display text-xl font-bold text-slate-900 mt-0.5">{currentLesson.widgetTitle}</h2>
              <p className="text-sm text-slate-600 mt-1">{currentLesson.widgetDescription}</p>
            </div>
            <LessonInteractiveWidget widgetType={currentLesson.widgetType} />
          </div>

          {/* Konu Pekiştirme Testi */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <HelpCircle className={`w-5 h-5 ${theme.text}`} />
              <h2 className="font-display text-xl font-bold text-slate-900">Konu Pekiştirme Mini Testi</h2>
            </div>

            <div className="space-y-5">
              {currentLesson.quiz.map((q, qIdx) => {
                const chosen = answers[q.id];
                const isAnswered = chosen !== undefined;
                return (
                  <div key={q.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="font-semibold text-slate-900">
                      {qIdx + 1}. {q.question}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, oIdx) => {
                        const isSelected = chosen === oIdx;
                        const isCorrect = oIdx === q.correctIndex;
                        let btnStyle = 'bg-white border-slate-200 text-slate-800 hover:border-blue-400';
                        if (isAnswered) {
                          if (isCorrect) btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                          else if (isSelected) btnStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                          else btnStyle = 'bg-white border-slate-200 text-slate-400';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleAnswer(q.id, oIdx, q.correctIndex)}
                            className={`min-h-[48px] px-4 py-2.5 rounded-xl border text-left text-sm transition-colors ${btnStyle}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && (
                      <p className="text-xs sm:text-sm text-slate-700 pt-1">
                        {chosen === q.correctIndex ? 'Doğru cevap! ' : 'Açıklama: '}
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Önceki / Sonraki Ünite */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            {prevUnit ? (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  onSelectUnit(prevUnit.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[48px] px-5 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm font-semibold inline-flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Önceki: {prevUnit.title}</span>
              </button>
            ) : (
              <div />
            )}

            {nextUnit && (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  onSelectUnit(nextUnit.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`min-h-[48px] px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 ${theme.button}`}
              >
                <span>Sonraki: {nextUnit.title}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
