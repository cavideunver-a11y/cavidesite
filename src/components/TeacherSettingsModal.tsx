import React, { useState } from 'react';
import { X, Save, RotateCcw, Github } from 'lucide-react';
import { PortalUser } from '../types';
import { playClick, playSuccess } from '../utils/sound';

interface TeacherSettingsModalProps {
  users: PortalUser[];
  onUpdateUsers: (users: PortalUser[]) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export const TeacherSettingsModal: React.FC<TeacherSettingsModalProps> = ({
  users,
  onUpdateUsers,
  onResetProgress,
  onClose,
}) => {
  const teacher = users.find((u) => u.role === 'teacher') || users[0];
  const student = users.find((u) => u.role === 'student') || users[1];

  const [teacherPass, setTeacherPass] = useState(teacher.password);
  const [studentPass, setStudentPass] = useState(student.password);
  const [savedNotice, setSavedNotice] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = users.map((u) => {
      if (u.role === 'teacher') return { ...u, password: teacherPass.trim() || u.password };
      if (u.role === 'student') return { ...u, password: studentPass.trim() || u.password };
      return u;
    });
    onUpdateUsers(updated);
    playSuccess();
    setSavedNotice('Şifreler bu cihazda başarıyla güncellendi.');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 id="settings-title" className="font-display text-xl font-bold text-slate-900">
            Öğretmen ve Sınıf Ayarları
          </h2>
          <button
            type="button"
            onClick={() => {
              playClick();
              onClose();
            }}
            aria-label="Kapat"
            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1">
              Öğretmen Şifresi (Kullanıcı: {teacher.username})
            </label>
            <input
              type="text"
              value={teacherPass}
              onChange={(e) => setTeacherPass(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 font-mono text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1">
              Öğrenci Sınıf Şifresi (Kullanıcı: {student.username})
            </label>
            <input
              type="text"
              value={studentPass}
              onChange={(e) => setStudentPass(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 font-mono text-sm"
            />
          </div>

          {savedNotice && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-900">
              {savedNotice}
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Şifreleri Kaydet</span>
          </button>
        </form>

        <div className="pt-3 border-t border-slate-100 space-y-3">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5">
            <div className="font-semibold text-slate-900 flex items-center gap-1.5">
              <Github className="w-4 h-4" />
              <span>GitHub Pages Yayınlama Bilgisi</span>
            </div>
            <p>
              Bu proje GitHub Pages için hazırlandı. GitHub deponuza yükledikten sonra Settings → Pages → Source kısmından <strong>GitHub Actions</strong> seçeneğini seçmeniz yeterlidir; derlenmiş <code className="font-mono">index.html</code> otomatik yayınlanır.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              playClick();
              onResetProgress();
              setSavedNotice('Tamamlanan üniteler ve oyun yüksek skorları sıfırlandı.');
            }}
            className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-semibold inline-flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ders İlerlemesini ve Skorları Sıfırla</span>
          </button>
        </div>
      </div>
    </div>
  );
};
