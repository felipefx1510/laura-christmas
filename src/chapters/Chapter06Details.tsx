import React from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Calendar, MapPin, Quote, Sparkles } from 'lucide-react';
import { detailCategories } from '../data/details';
import { storyConfig } from '../data/storyConfig';
import type { DetailCategory } from '../types/retrospective';

function getIcon(icon: DetailCategory['icon']) {
  switch (icon) {
    case 'quote':
      return Quote;
    case 'calendar':
      return Calendar;
    case 'map-pin':
      return MapPin;
    case 'bookmark':
      return Bookmark;
    case 'sparkles':
    default:
      return Sparkles;
  }
}

export const Chapter06Details: React.FC = () => {
  const visibleCategories = detailCategories.filter((cat) => cat.items.length > 0);

  return (
    <div className="h-full w-full overflow-y-auto editorial-scroll px-5 sm:px-8 lg:px-14 py-6 sm:py-9">
      <div className="max-w-5xl mx-auto pb-8">
        <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-12">
          <p className="text-[11px] tracking-[0.28em] uppercase text-champagne-400/90">
            {storyConfig.details.eyebrow}
          </p>
          <h2 className="mt-2 font-serif font-medium text-4xl sm:text-5xl lg:text-[3.4rem] text-ivory-100 leading-tight">
            {storyConfig.details.title}
          </h2>
          <p className="mt-3 text-sm text-ivory-300/80">{storyConfig.details.subtitle}</p>
        </div>

        <div className="space-y-8">
          {visibleCategories.map((category, cIdx) => {
            const Icon = getIcon(category.icon);
            const isQuote = category.icon === 'quote';

            return (
              <motion.section
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: cIdx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-full border border-champagne-400/25 bg-wine-900/25 flex items-center justify-center text-champagne-300 shrink-0">
                    <Icon className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-ivory-100 leading-none">
                      {category.title}
                    </h3>
                    {category.subtitle && (
                      <p className="text-xs text-ivory-500 mt-1">{category.subtitle}</p>
                    )}
                  </div>
                </div>

                {isQuote ? (
                  <div className="space-y-4">
                    {category.items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-3xl border border-champagne-400/25 bg-gradient-to-br from-wine-900/35 via-cinema-900/85 to-cinema-900 px-7 py-9 text-center shadow-editorial"
                      >
                        {item.label && (
                          <p className="text-[10px] tracking-[0.26em] uppercase text-champagne-400/85">
                            {item.label}
                          </p>
                        )}
                        <p className="mt-3 font-serif italic text-4xl sm:text-6xl text-ivory-100 tracking-wide break-words">
                          {item.text}
                        </p>
                        {item.meta && (
                          <p className="mt-4 text-xs tracking-[0.18em] uppercase text-ivory-300/75">
                            {item.meta}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.items.map((item, idx) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-ivory-100/10 bg-cinema-900/65 p-5 flex flex-col justify-between hover:border-champagne-400/30 transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            {item.label ? (
                              <span className="text-[11px] tracking-[0.18em] uppercase text-champagne-300/90">
                                {item.label}
                              </span>
                            ) : (
                              <span />
                            )}
                            <span className="text-[10px] tabular-nums text-ivory-500">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>
                          <p className="mt-2.5 text-sm text-ivory-100/90 leading-relaxed">
                            {item.text}
                          </p>
                        </div>
                        {item.meta && (
                          <p className="mt-3 text-[11px] text-ivory-500">{item.meta}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </motion.section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
