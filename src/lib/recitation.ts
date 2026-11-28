import { z } from 'zod';
export const MAX_AUDIO_SECONDS = 60;
export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;
export const SAMPLE_RATE = 16000;
export const feedbackSchema = z.object({
  quality: z.enum(['jelas', 'terbatas', 'tidak_dapat_dinilai']),
  summary: z.string().min(1).max(2000),
  strengths: z.array(z.string().max(600)).max(4),
  findings: z.array(z.object({
    seconds: z.number().min(0).max(MAX_AUDIO_SECONDS),
    sound: z.string().max(150),
    rule: z.string().min(1).max(150),
    observation: z.string().min(1).max(800),
    correction: z.string().min(1).max(800),
    confidence: z.enum(['cukup_yakin', 'perlu_konfirmasi']),
  })).max(5),
  nextPractice: z.string().min(1).max(1000),
}).superRefine((value, ctx) => {
  if (value.quality === 'tidak_dapat_dinilai' && (value.findings.length || value.strengths.length))
    ctx.addIssue({ code: 'custom', message: 'Audio tidak jelas tidak boleh diberi penilaian tajwid.' });
});
export type RecitationFeedback = z.infer<typeof feedbackSchema>;
export const recitationInput = z.object({
  audio: z.string().min(1).max(Math.ceil((44 + SAMPLE_RATE * 2 * MAX_AUDIO_SECONDS) * 4 / 3) + 4).regex(/^[A-Za-z0-9+/]+={0,2}$/),
  letterId: z.string().max(60),
  reference: z.string().max(2000),
  consent: z.literal(true),
});
export function validateWav(bytes: Uint8Array) {
  if (bytes.byteLength < 44) throw new Error('Rekaman audio tidak valid.');
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const text = (start: number, end: number) => String.fromCharCode(...bytes.slice(start, end));
  if (text(0, 4) !== 'RIFF' || text(8, 12) !== 'WAVE' || text(12, 16) !== 'fmt ' || text(36, 40) !== 'data' ||
      view.getUint32(16, true) !== 16 || view.getUint16(20, true) !== 1 || view.getUint16(22, true) !== 1 ||
      view.getUint32(24, true) !== SAMPLE_RATE || view.getUint16(34, true) !== 16 ||
      view.getUint32(40, true) !== bytes.byteLength - 44)
    throw new Error('Format rekaman tidak valid. Pilih ulang audio Anda.');
  const duration = (bytes.byteLength - 44) / (SAMPLE_RATE * 2);
  if (duration < 1 || duration > MAX_AUDIO_SECONDS) throw new Error('Durasi rekaman harus 1–60 detik.');
  return duration;
}
export function pcmToWav(samples: Float32Array) {
  const bytes = new Uint8Array(44 + samples.length * 2);
  const view = new DataView(bytes.buffer);
  const write = (offset: number, text: string) => [...text].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)));
  write(0, 'RIFF'); view.setUint32(4, bytes.length - 8, true); write(8, 'WAVE'); write(12, 'fmt ');
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, SAMPLE_RATE, true); view.setUint32(28, SAMPLE_RATE * 2, true);
  view.setUint16(32, 2, true); view.setUint16(34, 16, true); write(36, 'data'); view.setUint32(40, samples.length * 2, true);
  samples.forEach((sample, i) => { const n = Math.max(-1, Math.min(1, sample)); view.setInt16(44 + i * 2, n * (n < 0 ? 32768 : 32767), true); });
  return bytes;
}
