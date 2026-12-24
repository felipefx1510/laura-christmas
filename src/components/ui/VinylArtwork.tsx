import React, { useState } from 'react';
import { Disc3 } from 'lucide-react';
import type { SongItem } from '../../types/retrospective';

interface VinylArtworkProps {
  song: SongItem;
  isPlaying?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showVinyl?: boolean;
}

function getArtistMonogram(artist: string): string {
  const words = artist
    .replace(/[,()&]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return artist.slice(0, 2).toUpperCase();
}

export const VinylArtwork: React.FC<VinylArtworkProps> = ({
  song,
  isPlaying = false,
  size = 'lg',
  showVinyl = true,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const dims =
    size === 'sm'
      ? 'w-12 h-12'
      : size === 'md'
        ? 'w-20 h-20'
        : 'w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64';

  const hasCover = Boolean(song.coverSrc) && !imgFailed;
  const monogram = getArtistMonogram(song.artist);

  return (
    <div className={`relative inline-flex items-center ${showVinyl && size === 'lg' ? 'pr-8 sm:pr-12' : ''}`}>
      {/* Disco de vinil sutil atrás da capa */}
      {showVinyl && size === 'lg' && (
        <div
          className={`absolute top-1/2 -translate-y-1/2 right-0 w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full border border-ivory-100/10 bg-[#0d0a0c] shadow-2xl transition-transform duration-700 ease-out ${
            isPlaying ? 'translate-x-2' : '-translate-x-6'
          }`}
        >
          <div
            className={`w-full h-full rounded-full flex items-center justify-center ${
              isPlaying ? 'animate-spin-slow' : ''
            }`}
            style={{
              background:
                'repeating-radial-gradient(circle at center, #0c090b 0px, #0c090b 3px, #191316 4px, #0c090b 6px)',
            }}
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-wine-700 via-wine-900 to-cinema-950 border border-champagne-400/30 flex items-center justify-center">
              <div className="w-3.5 h-3.5 rounded-full bg-cinema-950 border border-champagne-400/40" />
            </div>
          </div>
        </div>
      )}

      {/* Capa principal ou arte tipográfica minimalista */}
      <div
        className={`relative z-10 ${dims} rounded-xl overflow-hidden border border-ivory-100/12 shadow-editorial bg-cinema-900 shrink-0`}
      >
        {hasCover ? (
          <img
            src={song.coverSrc}
            alt={`Capa de ${song.title}`}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full relative flex flex-col items-center justify-center bg-gradient-to-br from-wine-900 via-cinema-800 to-cinema-950 p-3 text-center">
            <div className="absolute inset-2 rounded-lg border border-champagne-400/20 pointer-events-none" />
            {size === 'sm' ? (
              <Disc3 className="w-5 h-5 text-champagne-400/80" strokeWidth={1.5} />
            ) : (
              <>
                <span className="font-serif text-3xl sm:text-5xl tracking-[0.14em] text-champagne-300/90 leading-none">
                  {monogram}
                </span>
                {size === 'lg' && (
                  <span className="mt-3 text-[10px] tracking-[0.26em] uppercase text-ivory-300/70 line-clamp-1 px-2">
                    {song.artist}
                  </span>
                )}
              </>
            )}
          </div>
        )}

        {/* Reflexo sutil diagonal */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10" />
      </div>
    </div>
  );
};
