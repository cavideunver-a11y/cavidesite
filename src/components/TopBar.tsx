import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { playClick } from '../utils/sound';

export type ActiveTab = 'home' | 'grade5' | 'grade6' | 'games' | 'meb';

interface TopBarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onLogout: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'home', label: 'Ana Sayfa' },
  { id: 'grade5', label: '5. Sınıf' },
  { id: 'grade6', label: '6. Sınıf' },
  { id: 'games', label: 'Oyunlar' },
  { id: 'meb', label: 'MEB Linkleri' },
];

export const TopBar: React.FC<TopBarProps> = ({ activeTab, onSelectTab, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (tab: ActiveTab) => {
    playClick();
    onSelectTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          İHO Bilişim Akademisi
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Ana menü" className="hidden md:flex items-center gap-6 text-sm font-semibold">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-blue-600 text-blue-700'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              playClick();
              onLogout();
            }}
            className="hidden md:inline-flex min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            Çıkış Yap
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Menüyü aç veya kapat"
            className="md:hidden min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobil Açılır Menü */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full min-h-[44px] px-4 py-2 rounded-xl text-left text-sm font-semibold transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              playClick();
              onLogout();
            }}
            className="w-full min-h-[44px] px-4 py-2 rounded-xl text-left text-sm font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100"
          >
            Çıkış Yap
          </button>
        </div>
      )}
    </header>
  );
};
