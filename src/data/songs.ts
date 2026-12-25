import type { SongItem } from '../types/retrospective';
import { publicAssetUrl } from '../utils/publicAssetUrl';

/**
 * Trilha sonora real.
 * Para adicionar o significado pessoal de qualquer faixa, preencha o campo `meaning`.
 * As 9 faixas com arte ID3 embutida já apontam para as capas extraídas em /media/covers/.
 */
export const songs: SongItem[] = [
  {
    id: 'song-12',
    title: 'Robot Voices',
    artist: 'Twenty One Pilots',
    audioSrc: publicAssetUrl('/media/music/12-twenty-one-pilots-robot-voices.mp3'),
    coverSrc: publicAssetUrl('/media/covers/12-twenty-one-pilots-robot-voices.webp'),
  },
  {
    id: 'song-01',
    title: '3x4 (Ao Vivo)',
    artist: 'Engenheiros do Hawaii',
    audioSrc: publicAssetUrl('/media/music/01-engenheiros-3x4.mp3'),
    coverSrc: publicAssetUrl('/media/covers/01-engenheiros-3x4.webp'),
    // meaning: 'Escreva aqui por que essa música é especial...',
  },
  {
    id: 'song-02',
    title: 'Somos Quem Podemos Ser (Ao Vivo)',
    artist: 'Engenheiros do Hawaii',
    audioSrc: publicAssetUrl('/media/music/02-engenheiros-somos-quem-podemos-ser.mp3'),
    coverSrc: publicAssetUrl('/media/covers/02-engenheiros-somos-quem-podemos-ser.webp'),
  },
  {
    id: 'song-03',
    title: 'Cenotaph',
    artist: 'Ghost',
    audioSrc: publicAssetUrl('/media/music/03-ghost-cenotaph.mp3'),
    coverSrc: publicAssetUrl('/media/covers/03-ghost-cenotaph.webp'),
  },
  {
    id: 'song-04',
    title: 'Ghost Town',
    artist: 'Kanye West, PARTYNEXTDOOR',
    audioSrc: publicAssetUrl('/media/music/04-kanye-west-ghost-town.mp3'),
    coverSrc: publicAssetUrl('/media/covers/04-kanye-west-ghost-town.webp'),
  },
  {
    id: 'song-05',
    title: 'Um Beijo Por Minuto (Ao Vivo)',
    artist: 'Natanzinho Lima',
    audioSrc: publicAssetUrl('/media/music/05-natanzinho-lima-um-beijo-por-minuto.mp3'),
    coverSrc: publicAssetUrl('/media/covers/05-natanzinho-lima-um-beijo-por-minuto.webp'),
  },
  {
    id: 'song-06',
    title: 'Amor de Fim de Noite',
    artist: 'Orochi (Prod. Papatinho)',
    audioSrc: publicAssetUrl('/media/music/06-orochi-amor-de-fim-de-noite.mp3'),
    coverSrc: publicAssetUrl('/media/covers/06-orochi-amor-de-fim-de-noite.webp'),
  },
  {
    id: 'song-07',
    title: 'Bilu Bilu',
    artist: 'Pablo',
    audioSrc: publicAssetUrl('/media/music/07-pablo-bilu-bilu.mp3'),
    coverSrc: publicAssetUrl('/media/covers/07-pablo-bilu-bilu.webp'),
  },
  {
    id: 'song-08',
    title: 'Poesia Acústica #6 — Era Uma Vez',
    artist: 'MC Cabelinho, Orochi, Bob, Maquiny, Azzy, Filipe Ret, Dudu, Xamã',
    audioSrc: publicAssetUrl('/media/music/08-poesia-acustica-6-era-uma-vez.mp3'),
    coverSrc: publicAssetUrl('/media/covers/08-poesia-acustica-6-era-uma-vez.webp'),
  },
  {
    id: 'song-09',
    title: 'ABC da Vaquejada',
    artist: 'Tarcísio do Acordeon, João Gomes, Zé Vaqueiro e MC Don Juan',
    audioSrc: publicAssetUrl('/media/music/09-tarcisio-abc-da-vaquejada.mp3'),
    coverSrc: publicAssetUrl('/media/covers/09-tarcisio-abc-da-vaquejada.webp'),
  },
  {
    id: 'song-10',
    title: 'Center Mass',
    artist: 'Twenty One Pilots',
    audioSrc: publicAssetUrl('/media/music/10-twenty-one-pilots-center-mass.mp3'),
    coverSrc: publicAssetUrl('/media/covers/10-twenty-one-pilots-center-mass.webp'),
  },
  {
    id: 'song-11',
    title: 'Drag Path',
    artist: 'Twenty One Pilots',
    audioSrc: publicAssetUrl('/media/music/11-twenty-one-pilots-drag-path.mp3'),
    coverSrc: publicAssetUrl('/media/covers/11-twenty-one-pilots-drag-path.webp'),
  },
];
