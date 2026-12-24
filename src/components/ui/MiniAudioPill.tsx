import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useAudio } from '../../context/useAudio';

interface MiniAudioPillProps {
  visible: boolean;
  onOpenSoundtrack: () => void;
}

export const MiniAudioPill: React.FC<MiniAudioPillProps> = ({ visible, onOpenSoundtrack }) => {
  const { currentSong, isPlaying, isAwaitingUnlock, pause, resume } = useAudio();
  const awaitingTap = isAwaitingUnlock && !isPlaying;

  return (
    <AnimatePresence>
      {visible && currentSong && (
        <motion.div
          data-audio-control
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className={`inline-flex items-center gap-2 rounded-full border bg-cinema-900/80 backdrop-blur-md pl-2 pr-3 py-1 max-w-[220px] sm:max-w-[280px] transition-colors ${
            awaitingTap ? 'border-champagne-400/55' : 'border-champagne-400/25'
          }`}
        >
          <button
            type="button"
            onClick={() => (isPlaying ? pause() : resume())}
            aria-label={isPlaying ? 'Pausar música' : 'Continuar música'}
            className="w-6 h-6 rounded-full bg-champagne-400/20 text-champagne-300 hover:bg-champagne-400/35 transition flex items-center justify-center shrink-0"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={onOpenSoundtrack}
            className="min-w-0 text-left flex items-center gap-2 group"
          >
            {isPlaying && (
              <span className="inline-flex items-end gap-[2px] h-2.5 shrink-0" aria-hidden="true">
                <span className="w-[2px] h-full bg-champagne-400 rounded-full animate-equalizer" />
                <span
                  className="w-[2px] h-full bg-rosewood-400 rounded-full animate-equalizer"
                  style={{ animationDelay: '0.2s' }}
                />
                <span
                  className="w-[2px] h-full bg-champagne-400 rounded-full animate-equalizer"
                  style={{ animationDelay: '0.4s' }}
                />
              </span>
            )}
            <span className="truncate text-[11px] text-ivory-100/90 group-hover:text-champagne-300 transition">
              {awaitingTap ? `Ativar som · ${currentSong.title}` : currentSong.title}
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
