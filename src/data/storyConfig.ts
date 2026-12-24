import type { ChapterDefinition } from '../types/retrospective';

/**
 * Configuração central da narrativa de "Nossa história".
 * Edite aqui textos principais, datas de referência e mídias em destaque
 * sem precisar alterar nenhum componente visual.
 */
export const storyConfig = {
  /** Data em que começaram a conversar (ISO YYYY-MM-DD) */
  startDate: '2026-11-06',
  /** Data de referência do presente de Natal */
  christmasDate: '2026-12-25',

  chapters: [
    { id: 0, shortLabel: 'Abertura', label: 'Nossa história' },
    { id: 1, shortLabel: 'O começo', label: 'O começo' },
    { id: 2, shortLabel: 'Momentos', label: 'Nossos momentos' },
    { id: 3, shortLabel: 'Trilha', label: 'Nossa trilha sonora' },
    { id: 4, shortLabel: 'Números', label: 'Em números' },
    { id: 5, shortLabel: 'Detalhes', label: 'Os detalhes' },
    { id: 6, shortLabel: 'Final', label: 'Mensagem final' },
  ] satisfies ChapterDefinition[],

  opening: {
    eyebrow: 'Retrospectiva · Nov — Dez 2026',
    title: 'Nossa história',
    subtitle: 'Algumas histórias merecem ser revividas.',
    ctaLabel: 'Reviver nossos momentos',
    heroPhotoId: 'photo-03',
  },

  beginning: {
    eyebrow: 'Capítulo 02 · O começo',
    dateLabel: '6 de novembro de 2026',
    introBeforeQuote: 'Tudo começou com um ',
    highlightQuote: '"AAAAAAAAAA"',
    introAfterQuote:
      ' no Tinder. Naquele momento eu não fazia ideia de quantas lembranças ainda viriam.',
    firstPhotoId: 'photo-01',
    firstTogetherPhotoId: 'photo-02',
  },

  moments: {
    eyebrow: 'Capítulo 03 · Galeria',
    title: 'Nossos momentos',
    subtitle: 'Registros guardados entre o fim de novembro e a véspera de Natal.',
  },

  soundtrack: {
    eyebrow: 'Capítulo 04 · Áudio',
    title: 'Nossa trilha sonora',
    subtitle: 'As músicas que acompanharam esse capítulo — começando por Drag Path.',
    initialSongId: 'song-11',
  },

  numbers: {
    eyebrow: 'Capítulo 05 · Em dados reais',
    title: 'Em números',
    subtitle: 'Tudo o que pode ser contado a partir das datas e registros reais guardados até aqui.',
  },

  details: {
    eyebrow: 'Capítulo 06 · Pequenas lembranças',
    title: 'Os detalhes que fazem a diferença',
    subtitle: 'Pequenos marcos reais que deram forma a essa história.',
  },

  finale: {
    eyebrow: 'Capítulo 07 · Encerramento',
    featuredMediaId: 'photo-11',
    defaultMessage:
      'Se eu pudesse guardar tudo novamente, escolheria viver cada momento mais uma vez.',
    closingLine: 'Obrigado por fazer parte da minha história. ❤️',
    storageKey: 'nossa-historia-mensagem-final-v1',
    replayLabel: 'Reviver desde o início',
  },
} as const;
