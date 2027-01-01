import { useState, useEffect } from 'react';
import { GraduationCap, Building2 } from 'lucide-react';

interface DriveImageProps {
  urls: string[];
  alt: string;
  className?: string;
  variant?: 'cover' | 'logo';
}

export function DriveImage({ urls, alt, className = '', variant = 'cover' }: DriveImageProps) {
  const [attemptIndex, setAttemptIndex] = useState(0);
  const urlKey = urls.join('|');

  useEffect(() => {
    setAttemptIndex(0);
  }, [urlKey]);

  const currentUrl = urls[attemptIndex];

  if (!currentUrl) {
    if (variant === 'logo') {
      return (
        <div
          className={`flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 text-[#1D63ED] ${className}`}
          aria-label={alt}
        >
          <GraduationCap className="w-5 h-5" />
        </div>
      );
    }
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50/70 to-slate-200/80 text-slate-400 ${className}`}
        aria-label={alt}
      >
        <Building2 className="w-9 h-9 text-blue-300 mb-1.5" />
        <span className="text-[11px] font-medium text-slate-500 px-3 text-center line-clamp-1">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => {
        setAttemptIndex((prev) => prev + 1);
      }}
      className={className}
    />
  );
}
