import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import convert from 'heic-convert';

const ROOT = process.cwd();
const PHOTOS_SRC = path.join(ROOT, 'photos');
const MUSIC_SRC = path.join(ROOT, 'music');
const VIDEOS_SRC = path.join(ROOT, 'videos');

const PHOTOS_OUT = path.join(ROOT, 'public', 'media', 'photos');
const MUSIC_OUT = path.join(ROOT, 'public', 'media', 'music');
const COVERS_OUT = path.join(ROOT, 'public', 'media', 'covers');
const VIDEOS_OUT = path.join(ROOT, 'public', 'media', 'videos');

for (const dir of [PHOTOS_OUT, MUSIC_OUT, COVERS_OUT, VIDEOS_OUT]) {
  fs.mkdirSync(dir, { recursive: true });
}

const photoJobs = [
  { id: 'photo-01', src: 'IMG-20261124-WA0098.jpg', out: '01-2026-11-24.webp', rotate: 0 },
  { id: 'photo-02', src: 'IMG-20261205-WA0255.jpg', out: '02-2026-12-05.webp', rotate: 0 },
  { id: 'photo-03', src: '20261206_170440.heic', out: '03-2026-12-06-orla.webp', rotate: 0 },
  { id: 'photo-04', src: '20261206_170513.heic', out: '04-2026-12-06-por-do-sol.webp', rotate: 0 },
  { id: 'photo-05', src: 'IMG-20261211-WA0045.jpg', out: '05-2026-12-11.webp', rotate: -90 },
  { id: 'photo-06', src: 'IMG-20261212-WA0006.jpg', out: '06-2026-12-12.webp', rotate: 0 },
  { id: 'photo-07', src: 'IMG-20261214-WA0048.jpg', out: '07-2026-12-14.webp', rotate: 0 },
  { id: 'photo-08', src: 'file_0000000041b0820e87885cf8c6fe3409.png', out: '08-lanche.webp', rotate: -90 },
  { id: 'photo-09', src: 'IMG-20261216-WA0044.jpg', out: '09-2026-12-16.webp', rotate: 0 },
  { id: 'photo-10', src: '20261220_002501.heic', out: '10-2026-12-20.webp', rotate: 0 },
  { id: 'photo-11', src: '20261222_205108.heic', out: '11-2026-12-22.webp', rotate: 0 },
  { id: 'photo-12', src: 'IMG-20261224-WA0002.jpg', out: '12-2026-12-24.webp', rotate: 0 },
  { id: 'photo-13', src: '20261211_135050.heic', out: '13-2026-12-11-almoco.webp', rotate: 0 },
  { id: 'photo-14', src: '20261212_184327.heic', out: '14-2026-12-12-jantar.webp', rotate: 0 },
];

const videoJobs = [
  { id: 'video-01', src: 'VID_20261213_142627_667.mp4', out: '01-2026-12-13.mp4' },
  { id: 'video-02', src: '20261220_014625.mp4', out: '02-2026-12-20.mp4' },
];

const musicJobs = [
  { id: 'song-01', match: '3 X 4', slug: '01-engenheiros-3x4' },
  { id: 'song-02', match: 'Somos Quem Podemos Ser', slug: '02-engenheiros-somos-quem-podemos-ser' },
  { id: 'song-03', match: 'Cenotaph', slug: '03-ghost-cenotaph' },
  { id: 'song-04', match: 'Ghost Town', slug: '04-kanye-west-ghost-town' },
  { id: 'song-05', match: 'Um Beijo Por Minuto', slug: '05-natanzinho-lima-um-beijo-por-minuto' },
  { id: 'song-06', match: 'AMOR DE FIM DE NOITE', slug: '06-orochi-amor-de-fim-de-noite' },
  { id: 'song-07', match: 'Bilu Bilu', slug: '07-pablo-bilu-bilu' },
  { id: 'song-08', match: 'Poesia Ac', slug: '08-poesia-acustica-6-era-uma-vez' },
  { id: 'song-09', match: 'ABC DA VAQUEJADA', slug: '09-tarcisio-abc-da-vaquejada' },
  { id: 'song-10', match: 'Center Mass', slug: '10-twenty-one-pilots-center-mass' },
  { id: 'song-11', match: 'Drag Path', slug: '11-twenty-one-pilots-drag-path' },
  { id: 'song-12', match: 'Robot Voices', slug: '12-twenty-one-pilots-robot-voices' },
];

function extractId3Apic(buffer) {
  if (buffer.length < 10 || buffer.subarray(0, 3).toString('ascii') !== 'ID3') {
    return null;
  }

  const version = buffer[3];
  const tagSize =
    ((buffer[6] & 0x7f) << 21) |
    ((buffer[7] & 0x7f) << 14) |
    ((buffer[8] & 0x7f) << 7) |
    (buffer[9] & 0x7f);

  const tagEnd = Math.min(10 + tagSize, buffer.length);
  let offset = 10;

  while (offset + 10 <= tagEnd) {
    const frameId = buffer.subarray(offset, offset + 4).toString('ascii');
    if (frameId === '\0\0\0\0' || !/^[A-Z0-9]{4}$/.test(frameId)) break;

    let frameSize = 0;
    if (version === 4) {
      frameSize =
        ((buffer[offset + 4] & 0x7f) << 21) |
        ((buffer[offset + 5] & 0x7f) << 14) |
        ((buffer[offset + 6] & 0x7f) << 7) |
        (buffer[offset + 7] & 0x7f);
    } else {
      frameSize = buffer.readUInt32BE(offset + 4);
    }

    if (frameSize <= 0) break;
    const frameStart = offset + 10;
    const frameEnd = Math.min(frameStart + frameSize, tagEnd);

    if (frameId === 'APIC') {
      const frameData = buffer.subarray(frameStart, frameEnd);
      const jpegStart = frameData.indexOf(Buffer.from([0xff, 0xd8, 0xff]));
      const pngStart = frameData.indexOf(Buffer.from([0x89, 0x50, 0x4e, 0x47]));

      if (jpegStart !== -1 && (pngStart === -1 || jpegStart < pngStart)) {
        return frameData.subarray(jpegStart);
      }
      if (pngStart !== -1) {
        return frameData.subarray(pngStart);
      }
    }

    offset = frameEnd;
  }

  return null;
}

async function processPhotos() {
  console.log('\n=== PROCESSING PHOTOS ===');
  for (const job of photoJobs) {
    const srcPath = path.join(PHOTOS_SRC, job.src);
    const outPath = path.join(PHOTOS_OUT, job.out);

    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing source photo: ${srcPath}`);
    }

    let inputBuffer = fs.readFileSync(srcPath);
    const isHeic = job.src.toLowerCase().endsWith('.heic');

    if (isHeic) {
      console.log(`Decoding HEIC: ${job.src} ...`);
      const outputBuffer = await convert({
        buffer: inputBuffer,
        format: 'JPEG',
        quality: 0.94,
      });
      inputBuffer = Buffer.from(outputBuffer);
    }

    let pipeline = sharp(inputBuffer);
    if (job.rotate !== 0) {
      pipeline = pipeline.rotate(job.rotate);
    } else {
      // Respect EXIF orientation on non-manually-rotated photos
      pipeline = pipeline.rotate();
    }

    pipeline = pipeline
      .resize({
        width: 1920,
        height: 1920,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: 86, effort: 4 });

    const info = await pipeline.toFile(outPath);
    const sizeKB = (info.size / 1024).toFixed(1);
    console.log(
      `${job.id} | ${job.out} | ${info.width}x${info.height} | ${sizeKB} KB | rot=${job.rotate}`
    );
  }
}

async function processMusic() {
  console.log('\n=== PROCESSING MUSIC & COVERS ===');
  const availableFiles = fs.readdirSync(MUSIC_SRC).filter((f) => f.toLowerCase().endsWith('.mp3'));

  const norm = (s) => s.toLowerCase().replace(/_/g, ' ');
  for (const job of musicJobs) {
    const found = availableFiles.find((f) => norm(f).includes(norm(job.match)));
    if (!found) {
      throw new Error(`Could not find MP3 matching "${job.match}" in ${MUSIC_SRC}`);
    }

    const srcPath = path.join(MUSIC_SRC, found);
    const outAudioPath = path.join(MUSIC_OUT, `${job.slug}.mp3`);
    fs.copyFileSync(srcPath, outAudioPath);

    const mp3Buffer = fs.readFileSync(srcPath);
    const coverBuffer = extractId3Apic(mp3Buffer);

    let coverStatus = 'NO_COVER';
    if (coverBuffer) {
      const outCoverPath = path.join(COVERS_OUT, `${job.slug}.webp`);
      const coverInfo = await sharp(coverBuffer)
        .resize({
          width: 600,
          height: 600,
          fit: 'cover',
          position: 'centre',
        })
        .webp({ quality: 86, effort: 4 })
        .toFile(outCoverPath);
      coverStatus = `COVER ${coverInfo.width}x${coverInfo.height} (${(coverInfo.size / 1024).toFixed(1)} KB)`;
    }

    console.log(`${job.id} | ${job.slug}.mp3 | ${coverStatus}`);
  }
}

async function processVideos() {
  console.log('\n=== PROCESSING VIDEOS ===');
  for (const job of videoJobs) {
    const srcPath = path.join(VIDEOS_SRC, job.src);
    const outPath = path.join(VIDEOS_OUT, job.out);

    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing source video: ${srcPath}`);
    }

    fs.copyFileSync(srcPath, outPath);
    const { size } = fs.statSync(outPath);
    const sizeMB = (size / (1024 * 1024)).toFixed(2);
    console.log(`${job.id} | ${job.out} | ${sizeMB} MB`);
  }
}

async function main() {
  await processPhotos();
  await processVideos();
  await processMusic();
  console.log('\nDone! All media prepared in public/media/');
}

main().catch((err) => {
  console.error('Error preparing media:', err);
  process.exit(1);
});
