import { MAX_AUDIO_SECONDS, MAX_UPLOAD_BYTES, SAMPLE_RATE, pcmToWav, validateWav } from './recitation';
export async function prepareAudio(file: Blob) {
  if (file.size > MAX_UPLOAD_BYTES) throw new Error('Ukuran audio maksimal 20 MB.');
  const context = new AudioContext();
  try {
    const decoded = await context.decodeAudioData(await file.arrayBuffer());
    if (decoded.duration < 1 || decoded.duration > MAX_AUDIO_SECONDS) throw new Error('Pilih rekaman berdurasi 1–60 detik.');
    const offline = new OfflineAudioContext(1, Math.ceil(decoded.duration * SAMPLE_RATE), SAMPLE_RATE);
    const source = offline.createBufferSource(); source.buffer = decoded; source.connect(offline.destination); source.start();
    const rendered = await offline.startRendering();
    const bytes = pcmToWav(rendered.getChannelData(0)); const duration = validateWav(bytes);
    let binary = ''; for (const byte of bytes) binary += String.fromCharCode(byte);
    return { audio: btoa(binary), duration, blob: new Blob([bytes], { type: 'audio/wav' }) };
  } finally { await context.close(); }
}
