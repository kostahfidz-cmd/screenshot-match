import { describe, expect, it } from 'vitest';
import { letters } from '@/lib/curriculum';
import { pdfLessons } from '@/lib/pdf-lessons';
import { makhrajImages } from '@/lib/makhraj-images';

describe('PDF lesson coverage', () => {
  it('provides source material for all 32 learning entries', () => {
    expect(Object.keys(pdfLessons)).toHaveLength(32);
    for (const letter of letters) {
      const lesson = pdfLessons[letter.id];
      expect(lesson).toBeDefined();
      if (!lesson) throw new Error(`Missing PDF lesson: ${letter.id}`);
      expect(lesson.words.url.endsWith('.png')).toBe(true);
      expect(lesson.words.width).toBeGreaterThan(0);
      expect(lesson.words.height).toBeGreaterThan(0);
      if (letter.makhraj !== 'al-jauf' && letter.id !== 'ghunnah') {
        expect(lesson.mistakes).toHaveLength(3);
        expect(lesson.verses).toHaveLength(3);
        expect(lesson.page).toBe((makhrajImages[letter.id]?.page ?? 0) + 1);
        for (const verse of lesson.verses) expect(verse.image.url.endsWith('.png')).toBe(true);
      }
    }
  });

  it('does not invent absent mistake or verse sections for mad and ghunnah', () => {
    for (const id of ['alif-mad', 'ya-mad', 'wau-mad', 'ghunnah']) {
      expect(pdfLessons[id]?.mistakes).toHaveLength(0);
      expect(pdfLessons[id]?.verses).toHaveLength(0);
    }
    expect(pdfLessons['ghunnah']?.page).toBe(69);
  });

  it('keeps all 31 original anatomy images in PNG format', () => {
    expect(Object.keys(makhrajImages)).toHaveLength(31);
    for (const image of Object.values(makhrajImages)) expect(image.url.endsWith('.png')).toBe(true);
  });
});