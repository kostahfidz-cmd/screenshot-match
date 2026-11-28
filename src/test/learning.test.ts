import { describe,it,expect } from 'vitest';
import { letters,getPractices } from '@/lib/curriculum';
import { completedLetters,groupProgress,studyStats,type ProgressRow } from '@/lib/learning';
const row=(letter_id:string,practice_id:string):ProgressRow=>({letter_id,practice_id,completed_at:'2026-11-28T04:00:00Z',duration_seconds:60});
describe('Learning completion',()=>{
 it('requires all four practices for a completed lesson',()=>{expect(completedLetters([row('qaf','harakat'),row('qaf','sukun'),row('qaf','tanwin')])).toBe(0);expect(completedLetters([row('qaf','harakat'),row('qaf','sukun'),row('qaf','tanwin'),row('qaf','review')])).toBe(1);});
 it('tracks progress only within the selected makhraj',()=>{expect(groupProgress('al-halq',[row('hamzah','harakat'),row('qaf','sukun')])).toEqual({done:1,total:24,percent:4});});
 it('calculates real minutes and streak from recorded activity',()=>{expect(studyStats([row('qaf','harakat'),row('qaf','sukun')],new Date('2026-11-28T12:00:00Z'))).toEqual({minutes:2,streak:1,practices:2,letters:0});});
});
describe('Curriculum rules from supplied brief',()=>{
 it('includes three mad modules at Al-Jauf',()=>{expect(letters.filter(l=>l.makhraj==='al-jauf').map(l=>l.id)).toEqual(['alif-mad','ya-mad','wau-mad']);});
 it('includes six throat letters at Al-Halq',()=>{expect(letters.filter(l=>l.makhraj==='al-halq')).toHaveLength(6);});
 it('includes eighteen tongue letters at Al-Lisan',()=>{expect(letters.filter(l=>l.makhraj==='al-lisan')).toHaveLength(18);});
 it('includes four lip letters at Asy-Syafatan',()=>{expect(letters.filter(l=>l.makhraj==='asy-syafatan')).toHaveLength(4);});
 it('assigns Qaf Jahr, Syiddah, Istila, Inftah and Qolqolah',()=>{expect(letters.find(l=>l.id==='qaf')).toMatchObject({breath:'Jahr',voice:'Syiddah',tongue:'Isti’la',mouth:'Inftah',special:'Qolqolah'});});
 it('assigns Mim Ghunnah and Tawassuth',()=>{expect(letters.find(l=>l.id==='mim')).toMatchObject({special:'Ghunnah',voice:'Tawassuth'});});
 it('teaches mad at two harakat',()=>{const letter=letters.find(l=>l.id==='alif-mad');expect(letter?.special).toBe('Mad 2 harakat');if(!letter)throw new Error('Missing alif');expect(getPractices(letter)).toHaveLength(4);});
});
