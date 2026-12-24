import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { MemoryItem } from '../../types/retrospective';

interface CinematicMediaProps {
  item: MemoryItem;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  onClick?: () => void;
}

export const CinematicMedia: React.FC<CinematicMediaProps> = ({
  item,
  className = '',
  imgClassName = '',
  priority = false,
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
      <div className={`relative overflow-hidden bg-cinema-900 ${className}`}>
        <video
          src={item.src}
          poster={item.poster}
          controls
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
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
