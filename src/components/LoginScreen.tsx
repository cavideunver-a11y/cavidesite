import React, { useState } from 'react';
import { Eye, EyeOff, GraduationCap, KeyRound, Lock, User } from 'lucide-react';
import { PortalUser } from '../types';
import { PORTAL_IMAGES } from '../data/assets';
import { SafeImage } from './SafeImage';
import { playClick, playError, playSuccess } from '../utils/sound';

interface LoginScreenProps {
  users: PortalUser[];
  onLogin: (user: PortalUser, remember: boolean) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ users, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUser = username.trim().toLowerCase();
    const matched = users.find(
      (u) => u.username.toLowerCase() === trimmedUser && u.password === password
    );

    if (!matched) {
      playError();
      setErrorMsg('Kullanıcı adı veya şifre hatalı. Aşağıdaki varsayılan bilgilerden yararlanabilirsiniz.');
      return;
    }

    playSuccess();
    setErrorMsg('');
    onLogin(matched, remember);
  };

  const quickFill = (u: string, p: string) => {
    playClick();
    setUsername(u);
    setPassword(p);
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl bg-white rounded-3xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm">
        {/* Sol Görsel Alanı */}
        <div className="lg:col-span-6 bg-slate-900 text-white flex flex-col justify-between">
          <div className="p-6 sm:p-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-sky-300 text-sm font-semibold">
              <GraduationCap className="w-5 h-5" />
              <span>İmam Hatip Ortaokulu · MEB BTY Portalı</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-balance">
              İHO Bilişim Akademisi’ne Hoş Geldiniz
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              5. ve 6. sınıf Bilişim Teknolojileri ve Yazılım dersi konu anlatımları, etkileşimli etkinlikler ve eğitici oyunlar akıllı tahta, bilgisayar ve telefonlarla tam uyumlu.
            </p>
          </div>

          <div className="relative h-56 sm:h-64 lg:h-72 bg-slate-800">
            <SafeImage
              src={PORTAL_IMAGES.classroom}
              alt="Bilişim teknolojileri sınıfı"
              fallbackTitle="İHO Bilişim Akademisi"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Sağ Giriş Formu */}
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">Portal Girişi</h2>
            <p className="text-sm text-slate-600 mt-1">
              Devam etmek için öğretmen veya öğrenci hesabınızla giriş yapın.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-username" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Kullanıcı Adı
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-username"
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Örn: ogretmen veya ogrenci"
                  className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-base focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div>
              <label htmlFor="login-password" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Şifre
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Şifrenizi girin"
                  className="w-full min-h-[48px] pl-10 pr-12 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-base focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-slate-500 hover:text-slate-800"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-slate-700 min-h-[40px]">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 accent-blue-600 rounded"
              />
              <span>Bu cihazda oturumumu açık tut</span>
            </label>

            {errorMsg && (
              <div role="alert" className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[50px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base transition-colors"
            >
              Giriş Yap
            </button>
          </form>

          {/* Sınıf / Akıllı Tahta Hızlı Giriş Yardımcısı */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <KeyRound className="w-4 h-4 text-blue-600" />
              <span>Varsayılan Sınıf Giriş Bilgileri (Doldurmak için dokunun)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {users.slice(0, 2).map((u) => (
                <button
                  key={u.username}
                  type="button"
                  onClick={() => quickFill(u.username, u.password)}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-400 text-left text-xs transition-colors"
                >
                  <div className="font-semibold text-slate-900">{u.displayName}</div>
                  <div className="font-mono text-slate-500 mt-0.5">
                    {u.username} / {u.password}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
