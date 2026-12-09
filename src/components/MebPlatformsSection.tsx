import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';
import { MEB_PLATFORMS } from '../data/mebLinks';
import { MebPlatformLink } from '../types';

const ACCENT_MAP: Record<MebPlatformLink['accentColor'], { badge: string; btn: string }> = {
  blue: { badge: 'bg-blue-600 text-white', btn: 'text-blue-700 hover:text-blue-800' },
  emerald: { badge: 'bg-emerald-600 text-white', btn: 'text-emerald-700 hover:text-emerald-800' },
  indigo: { badge: 'bg-indigo-600 text-white', btn: 'text-indigo-700 hover:text-indigo-800' },
  amber: { badge: 'bg-amber-600 text-white', btn: 'text-amber-700 hover:text-amber-800' },
  teal: { badge: 'bg-teal-600 text-white', btn: 'text-teal-700 hover:text-teal-800' },
  rose: { badge: 'bg-rose-600 text-white', btn: 'text-rose-700 hover:text-rose-800' },
};

export const MebPlatformsSection: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
          EBA, MEBİ, ÖBA ve Resmi Eğitim Platformları
        </h1>
        <p className="text-slate-600">
          Derslerde ve bireysel çalışmalarda sık kullanılan Millî Eğitim Bakanlığı dijital portallarına tek dokunuşla erişin.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {MEB_PLATFORMS.map((platform) => {
          const style = ACCENT_MAP[platform.accentColor];
          return (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl border border-slate-200 hover:border-slate-300 p-6 flex flex-col justify-between gap-5 transition-all hover:shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${style.badge}`}>
                    <Globe className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium text-slate-500">{platform.category}</span>
                </div>

                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {platform.name}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{platform.description}</p>
                </div>
              </div>

              <div className={`text-sm font-semibold inline-flex items-center gap-1.5 ${style.btn}`}>
                <span>Platforma Git</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
