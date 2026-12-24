import type { TimelineMilestone } from '../types/retrospective';

/**
 * Linha do tempo exibida no Capítulo 2 ("O começo").
 * Contém apenas marcos e datas confirmados pelas informações fornecidas e pelos arquivos.
 */
export const timelineMilestones: TimelineMilestone[] = [
  {
    id: 'tl-01',
    date: '2026-11-06',
    displayDate: '06 de novembro de 2026',
    title: 'O primeiro sinal',
    highlightQuote: '"AAAAAAAAAA"',
    description:
      'A primeira conversa no Tinder. Desde esse dia, o contato nunca mais parou. (parou sim, mas voltou depois kkkk)',
  },
  {
    id: 'tl-02',
    date: '2026-11-24',
    displayDate: '24 de novembro de 2026',
    title: 'Primeira foto que você me mandou',
    photoIds: ['photo-01'],
  },
  {
    id: 'tl-03',
    date: '2026-12-05',
    displayDate: '05 de dezembro de 2026',
    title: 'Nossa primeira foto juntos e paparazzi?',
    photoIds: ['photo-02', 'photo-09'],
  },
  {
    id: 'tl-04',
    date: '2026-12-06',
    displayDate: '06 de dezembro de 2026',
    title: 'Um mês de conversa ao pôr do sol',
    description:
      'Quem diria... Lembro que pouco tempo depois dessa foto você ficou tensa achando que eu não queria mais te ver de novo. Que bom que eu quis :)',
    photoIds: ['photo-03', 'photo-04'],
  },
  {
    id: 'tl-05',
    date: '2026-12-11',
    displayDate: '11 a 16 de dezembro de 2026',
    title: 'Dias, noites e registros compartilhados',
    photoIds: ['photo-05', 'photo-13', 'photo-06', 'photo-14', 'video-01', 'photo-07', 'photo-08'],
  },
  {
    id: 'tl-06',
    date: '2026-12-20',
    displayDate: '20 a 24 de dezembro de 2026',
    title: 'Às vésperas do nosso Natal',
    photoIds: ['photo-10', 'video-02', 'photo-11'],
  },
];
