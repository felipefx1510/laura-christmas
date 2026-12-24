import type { DetailCategory } from '../types/retrospective';

/**
 * Pequenas lembranças do Capítulo 6.
 * Apenas informações reais fornecidas estão preenchidas.
 * Categorias com `items: []` são automaticamente ocultadas da interface.
 */
export const detailCategories: DetailCategory[] = [
  {
    id: 'quotes',
    title: 'Frases marcantes',
    subtitle: 'O que abriu o primeiro capítulo.',
    icon: 'quote',
    items: [
      {
        id: 'quote-01',
        label: 'A primeira mensagem',
        text: '"AAAAAAAAAA"',
        meta: '06 de novembro de 2026 · Tinder',
      },
    ],
  },
  {
    id: 'dates',
    title: 'Datas importantes',
    subtitle: 'Os dias que marcaram essa linha do tempo.',
    icon: 'calendar',
    items: [
      {
        id: 'date-01',
        label: '06 de novembro',
        text: 'O dia em que começamos a conversar no Tinder.',
      },
      {
        id: 'date-02',
        label: '24 de novembro',
        text: 'Primeiro registro fotográfico guardado na galeria.',
      },
      {
        id: 'date-03',
        label: '05 de dezembro',
        text: 'Nosso primeiro registro juntos.',
      },
      {
        id: 'date-04',
        label: '06 de dezembro',
        text: 'Um mês de conversa — registrado junto do pôr do sol.',
      },
      {
        id: 'date-05',
        label: '24 e 25 de dezembro',
        text: 'Véspera e dia de Natal com essa retrospectiva.',
      },
    ],
  },
  {
    id: 'small-moments',
    title: 'Pequenos acontecimentos',
    subtitle: 'Fatos simples que dizem muito.',
    icon: 'sparkles',
    items: [
      {
        id: 'small-01',
        label: 'Contato diário',
        text: 'Uma mensagem despretensiosa em 6 de novembro virou uma conversa que segue presente desde então.',
      },
      {
        id: 'small-02',
        label: 'Coincidência de calendário',
        text: 'Exatamente 30 dias depois da primeira mensagem, o pôr do sol na orla entrou para o álbum (06/12 às 17h04 e 17h05).',
      },
    ],
  },
  {
    id: 'funny',
    title: 'Momentos engraçados',
    icon: 'bookmark',
    items: [
      // Adicione aqui quando quiser:
      // { id: 'funny-01', label: 'Título curto', text: 'Descrição...', meta: 'Data opcional' },
    ],
  },
  {
    id: 'places',
    title: 'Lugares especiais',
    icon: 'map-pin',
    items: [
      // Adicione aqui quando quiser:
      // { id: 'place-01', label: 'Nome do lugar', text: 'Por que ele é especial...' },
    ],
  },
];
