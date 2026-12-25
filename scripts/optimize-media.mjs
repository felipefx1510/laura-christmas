import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const mediaDir = path.resolve(process.argv[2] ?? path.join(process.cwd(), 'dist', 'media'));

function run(command, args) {
  const result = spawnSync(command, args, {
    encoding: 'utf8',
    windowsHide: true,
  });

  if (result.error) {
    throw new Error(`Não foi possível executar ${command}: ${result.error.message}`);
  }
  if (result.status !== 0) {
    throw new Error(`${command} falhou: ${result.stderr.trim()}`);
  }

  return result.stdout.trim();
}

function replaceWith(target, temporary) {
  fs.copyFileSync(temporary, target);
  fs.rmSync(temporary);
}

function optimizeAudio(filePath) {
  const bitrateOutput = run('ffprobe', [
    '-v',
    'error',
    '-select_streams',
    'a:0',
    '-show_entries',
    'stream=bit_rate',
    '-of',
    'default=noprint_wrappers=1:nokey=1',
    filePath,
  ]);
  const bitrate = Number.parseInt(bitrateOutput, 10);
  const originalSize = fs.statSync(filePath).size;

  if (Number.isFinite(bitrate) && bitrate <= 128_000) {
    return { originalSize, optimizedSize: originalSize };
  }

  const temporary = `${filePath}.optimized.mp3`;
  try {
    run('ffmpeg', [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-i',
      filePath,
      '-map',
      '0:a:0',
      '-vn',
      '-map_metadata',
      '0',
      '-c:a',
      'libmp3lame',
      '-b:a',
      '128k',
      temporary,
    ]);

    const optimizedSize = fs.statSync(temporary).size;
    if (optimizedSize < originalSize) {
      replaceWith(filePath, temporary);
      return { originalSize, optimizedSize };
    }

    return { originalSize, optimizedSize: originalSize };
  } finally {
    fs.rmSync(temporary, { force: true });
  }
}

function optimizeVideo(filePath) {
  const originalSize = fs.statSync(filePath).size;
  const encoded = `${filePath}.optimized.mp4`;
  const fastStart = `${filePath}.faststart.mp4`;
  const poster = filePath.replace(/\.mp4$/i, '-poster.jpg');
  let optimizedSize = originalSize;

  try {
    run('ffmpeg', [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-i',
      filePath,
      '-ss',
      '0.5',
      '-map',
      '0:v:0',
      '-frames:v',
      '1',
      '-vf',
      "scale=w='min(720,iw)':h='min(1280,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2",
      '-q:v',
      '4',
      poster,
    ]);

    run('ffmpeg', [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-i',
      filePath,
      '-map',
      '0:v:0',
      '-map',
      '0:a?',
      '-vf',
      "scale=w='min(1280,iw)':h='min(1280,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2",
      '-c:v',
      'libx264',
      '-preset',
      'medium',
      '-crf',
      '25',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-b:a',
      '96k',
      '-movflags',
      '+faststart',
      encoded,
    ]);

    const encodedSize = fs.statSync(encoded).size;
    if (encodedSize < originalSize) {
      replaceWith(filePath, encoded);
      optimizedSize = encodedSize;
    } else {
      run('ffmpeg', [
        '-hide_banner',
        '-loglevel',
        'error',
        '-y',
        '-i',
        filePath,
        '-map',
        '0',
        '-c',
        'copy',
        '-movflags',
        '+faststart',
        fastStart,
      ]);
      optimizedSize = fs.statSync(fastStart).size;
      replaceWith(filePath, fastStart);
    }

    return { originalSize, optimizedSize };
  } finally {
    fs.rmSync(encoded, { force: true });
    fs.rmSync(fastStart, { force: true });
  }
}

function listMedia(directory, extension) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return listMedia(entryPath, extension);
    return entry.isFile() && entry.name.toLowerCase().endsWith(extension) ? [entryPath] : [];
  });
}

function formatSize(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

if (!fs.existsSync(mediaDir)) {
  throw new Error(`Pasta de mídia não encontrada: ${mediaDir}. Execute npm run build primeiro.`);
}

run('ffmpeg', ['-version']);
run('ffprobe', ['-version']);

const mediaFiles = [...listMedia(mediaDir, '.mp3'), ...listMedia(mediaDir, '.mp4')];
if (mediaFiles.length === 0) {
  throw new Error(`Nenhum arquivo MP3 ou MP4 encontrado em ${mediaDir}.`);
}

let totalOriginal = 0;
let totalOptimized = 0;
for (const filePath of mediaFiles) {
  const optimize = filePath.toLowerCase().endsWith('.mp3') ? optimizeAudio : optimizeVideo;
  const { originalSize, optimizedSize } = optimize(filePath);
  totalOriginal += originalSize;
  totalOptimized += optimizedSize;
  console.log(
    `${path.basename(filePath)} | ${formatSize(originalSize)} -> ${formatSize(optimizedSize)}`
  );
}

console.log(
  `Total: ${formatSize(totalOriginal)} -> ${formatSize(totalOptimized)} ` +
    `(${((1 - totalOptimized / totalOriginal) * 100).toFixed(1)}% menor)`
);
