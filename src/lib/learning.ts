import { letters, practiceIds } from './curriculum';
export interface ProgressRow { letter_id: string; practice_id: string; completed_at: string; duration_seconds: number }
export function dayKey(date: Date) { return new Intl.DateTimeFormat('en-CA', { timeZone:'Asia/Jakarta', year:'numeric', month:'2-digit', day:'2-digit' }).format(date); }
export function completedLetters(rows: ProgressRow[]) { return letters.filter(l=>practiceIds.every(id=>rows.some(r=>r.letter_id===l.id && r.practice_id===id))).length; }
export function groupProgress(group: string, rows: ProgressRow[]) {
  const ids=letters.filter(l=>l.makhraj===group).map(l=>l.id);
  const done=rows.filter(r=>ids.includes(r.letter_id)).length;
  return {done,total:ids.length*practiceIds.length,percent:ids.length ? Math.round(done/(ids.length*practiceIds.length)*100) : 0};
}
export function studyStats(rows: ProgressRow[], now = new Date()) {
  const today=dayKey(now);
  const minutes=Math.floor(rows.filter(r=>dayKey(new Date(r.completed_at))===today).reduce((n,r)=>n+r.duration_seconds,0)/60);
  const days=new Set(rows.map(r=>dayKey(new Date(r.completed_at))));
  const cursor=new Date(now); let streak=0;
  if(!days.has(dayKey(cursor))) cursor.setUTCDate(cursor.getUTCDate()-1);
  while(days.has(dayKey(cursor))) {streak++; cursor.setUTCDate(cursor.getUTCDate()-1);}
  return {minutes,streak,practices:rows.length,letters:completedLetters(rows)};
}
