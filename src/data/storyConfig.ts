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
    { id: 4, shortLabel: 'Detalhes', label: 'Os detalhes' },
    { id: 5, shortLabel: 'Final', label: 'Mensagem final' },
  ] satisfies ChapterDefinition[],

  opening: {
    eyebrow: 'Retrospectiva · Nov — Dez 2026',
    title: 'Nossa história',
    subtitle: 'A história de dois emocionados merece ser revivida.',
    ctaLabel: 'Começar com a nossa música',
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
    subtitle: 'As músicas que acompanharam esse capítulo — começando por Robot Voices.\nVolte sempre aqui se quiser reviver esses momentos com músicas diferentes :)',
    initialSongId: 'song-12',
  },

  details: {
    eyebrow: 'Capítulo 05 · Pequenas lembranças',
    title: 'Os detalhes que fazem a diferença',
    subtitle: 'Pequenos marcos reais que deram forma a essa história.',
  },

  finale: {
    eyebrow: 'Capítulo 06 · Encerramento',
    featuredMediaId: 'photo-11',
    defaultMessage:
      'Talvez você não imagine o quanto esses últimos momentos se tornaram especiais para mim.\n\n' +
      'Esse tempo todinho, entre conversas, risadas, músicas e momentos que vou guardar com carinho, você foi se tornando alguém muito especial :)\n\n' +
      'Não sei exatamente o que o futuro reserva a dois emocionados, mas sei que gosto muito do que estamos construindo.\n\n' +
      'Preparei isso para que você pudesse reviver um pouquinho de tudo que já aconteceu e, quem sabe, perceber que ainda temos muitas histórias bonitas para escrever.\n\n' +
      'Feliz Natal, meu amô! ❤️',
    closingLine: 'Obrigado por ser a melhor parte dessa história ❤️',
    storageKey: 'nossa-historia-mensagem-final-v1',
    replayLabel: 'Reviver desde o início',
  },
} as const;
