import React, { useState } from 'react';
import { ImageOff, Play } from 'lucide-react';
import type { MemoryItem } from '../../types/retrospective';

interface CinematicMediaProps {
  item: MemoryItem;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  compact?: boolean;
  onClick?: () => void;
}

export const CinematicMedia: React.FC<CinematicMediaProps> = ({
  item,
  className = '',
  imgClassName = '',
  priority = false,
  compact = false,
  onClick,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-cinema-800/90 text-ivory-500 p-6 ${className}`}
      >
        <ImageOff className="w-6 h-6 text-rosewood-400/70" strokeWidth={1.5} />
        <span className="text-xs tracking-wide uppercase">Mídia indisponível</span>
      </div>
    );
  }

  if (item.type === 'video') {
    return (
      <div
        onClick={onClick}
        className={`relative overflow-hidden bg-cinema-900 ${onClick ? 'cursor-zoom-in' : ''} ${className}`}
      >
        <video
          src={`${item.src}#t=0.1`}
          poster={item.poster}
          muted
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover pointer-events-none ${imgClassName}`}
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-cinema-950/20">
          <span
            className={`rounded-full bg-cinema-950/70 backdrop-blur-md border border-ivory-100/25 flex items-center justify-center text-ivory-100 shadow-lg ${
              compact ? 'w-7 h-7' : 'w-12 h-12'
            }`}
          >
            <Play className={compact ? 'w-3 h-3 ml-0.5' : 'w-5 h-5 ml-0.5'} fill="currentColor" />
          </span>
        </div>
        {!compact && (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-cinema-950/75 backdrop-blur-md border border-ivory-100/20 px-2.5 py-1 text-[10px] tracking-[0.2em] uppercase text-champagne-300">
            Vídeo
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden bg-cinema-900 ${onClick ? 'cursor-zoom-in' : ''} ${className}`}
    >
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-cinema-800 via-cinema-900 to-wine-900/20 animate-pulse" />
      )}
      <img
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${item.objectPosition ?? 'object-center'} transition-all duration-700 ease-out ${
          loaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-[1.03] blur-sm'
        } ${imgClassName}`}
      />
    </div>
  );
};
