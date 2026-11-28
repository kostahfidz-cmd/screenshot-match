import { describe, expect, it } from 'vitest';
import { feedbackSchema, pcmToWav, recitationInput, validateWav, SAMPLE_RATE } from '@/lib/recitation';
import { letters } from '@/lib/curriculum';
import { makhrajImages } from '@/lib/makhraj-images';
describe('Recitation safety', () => {
  it('requires consent before sending audio to AI', () => {
    expect(recitationInput.safeParse({ audio: 'AAAA', letterId: 'qaf', reference: '', consent: false }).success).toBe(false);
    expect(recitationInput.safeParse({ audio: 'AAAA', letterId: 'qaf', reference: '', consent: true }).success).toBe(true);
  });
  it('does not allow silence or unassessable audio to receive tajwid findings', () => {
    const result = { quality: 'tidak_dapat_dinilai', summary: 'Rekam ulang.', strengths: [], findings: [], nextPractice: 'Rekam di tempat tenang.' };
    expect(feedbackSchema.safeParse(result).success).toBe(true);
    expect(feedbackSchema.safeParse({ ...result, findings: [{ seconds: 0, sound: 'ق', rule: 'Qalqalah', observation: 'Pantulan', correction: 'Ulangi', confidence: 'cukup_yakin' }] }).success).toBe(false);
  });
  it('validates the actual WAV duration, rejecting clips beyond 60 seconds', () => {
    expect(validateWav(pcmToWav(new Float32Array(SAMPLE_RATE * 60)))).toBe(60);
    expect(() => validateWav(pcmToWav(new Float32Array(SAMPLE_RATE * 61)))).toThrow();
    expect(() => validateWav(pcmToWav(new Float32Array(10)))).toThrow();
  });
  it('maps the supplied PDF illustrations to all letter modules, including Qaf on page 23', () => {
    expect(letters.filter(l => l.id !== 'ghunnah').every(l => Boolean(makhrajImages[l.id]))).toBe(true);
    expect(makhrajImages['qaf']?.page).toBe(23);
  });
});
