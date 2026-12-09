import React, { useState } from 'react';
import { Monitor } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'İHO Bilişim Akademisi',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full min-h-[180px] bg-gradient-to-br from-blue-600 via-indigo-600 to-slate-900 text-white flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-3">
          <Monitor className="w-7 h-7 text-sky-200" />
        </div>
        <div className="font-display font-bold text-base sm:text-lg text-white">{fallbackTitle}</div>
        <div className="text-xs text-sky-100 mt-1">5. ve 6. Sınıf Bilişim Teknolojileri</div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
