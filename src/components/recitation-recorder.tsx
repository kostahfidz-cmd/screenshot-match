import { useEffect, useRef, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Mic, Square, Upload, Send, RotateCcw, Headphones, LoaderCircle, ShieldCheck, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth-provider';
import { prepareAudio } from '@/lib/audio';
import { reviewRecitation } from '@/lib/recitation.functions';
import { MAX_AUDIO_SECONDS, type RecitationFeedback } from '@/lib/recitation';
import type { Letter } from '@/lib/curriculum';
export function RecitationRecorder({ letter }: { letter?: Letter }) {
  const { user } = useAuth();
  return <Recorder key={`${user?.id ?? 'guest'}:${letter?.id ?? 'general'}`} {...(letter ? { letter } : {})} />;
}
function Recorder({ letter }: { letter?: Letter }) {
  const { user, openAuth } = useAuth();
  const review = useServerFn(reviewRecitation);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [clip, setClip] = useState<Awaited<ReturnType<typeof prepareAudio>> | null>(null);
  const [name, setName] = useState('');
  const [reference, setReference] = useState('');
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [converting, setConverting] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState<RecitationFeedback | null>(null);
  const [audioUrl, setAudioUrl] = useState('');
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const mounted = useRef(true);
  const fileInput = useRef<HTMLInputElement>(null);
  const player = useRef<HTMLAudioElement>(null);
  useEffect(() => { mounted.current = true; return () => {
    mounted.current = false;
    if (recorder.current?.state === 'recording') recorder.current.stop();
    stream.current?.getTracks().forEach(t => t.stop());
    if (timer.current) clearInterval(timer.current);
  }; }, []);
  useEffect(() => { if (!clip) { setAudioUrl(''); return; } const url = URL.createObjectURL(clip.blob); setAudioUrl(url); return () => URL.revokeObjectURL(url); }, [clip]);
  async function load(blob: Blob, label: string) {
    setConverting(true); setError(''); setFeedback(null); setClip(null);
    try { const prepared = await prepareAudio(blob); if (mounted.current) { setClip(prepared); setName(label); } }
    catch (e) { if (mounted.current) setError(e instanceof Error ? e.message : 'Audio tidak dapat dibuka. Pilih MP3, WAV, M4A, atau WebM yang didukung browser.'); }
    finally { if (mounted.current) setConverting(false); }
  }
  function stop() {
    if (recorder.current?.state === 'recording') recorder.current.stop();
    if (timer.current) clearInterval(timer.current);
    stream.current?.getTracks().forEach(t => t.stop()); setRecording(false);
  }
  async function start() {
    if (!user) { openAuth(); return; }
    setError(''); setFeedback(null);
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') throw new Error('Browser ini belum mendukung perekaman. Unggah audio sebagai gantinya.');
      const media = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mounted.current) { media.getTracks().forEach(t => t.stop()); return; }
      stream.current = media;
      const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm'].find(t => MediaRecorder.isTypeSupported(t));
      const rec = new MediaRecorder(media, type ? { mimeType: type } : {}); recorder.current = rec;
      const chunks: Blob[] = [];
      rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      rec.onstop = () => { if (mounted.current) void load(new Blob(chunks, { type: rec.mimeType }), 'Rekaman bacaan'); };
      rec.onerror = () => { stop(); setError('Rekaman terhenti. Silakan rekam ulang.'); };
      rec.start(); setSeconds(0); setRecording(true); let count = 0;
      timer.current = setInterval(() => { count++; setSeconds(count); if (count >= MAX_AUDIO_SECONDS - 1) stop(); }, 1000);
    } catch (e) {
      stream.current?.getTracks().forEach(t => t.stop());
      setError(e instanceof DOMException && e.name === 'NotAllowedError' ? 'Izin mikrofon belum diberikan. Izinkan mikrofon atau unggah rekaman.' : e instanceof Error ? e.message : 'Mikrofon belum dapat dibuka.');
    }
  }
  async function send() {
    if (!user) { openAuth(); return; } if (!clip || !consent || busy) return;
    setBusy(true); setError(''); setFeedback(null);
    try { const result = await review({ data: { audio: clip.audio, letterId: letter?.id ?? '', reference, consent: true } });
      if (!mounted.current) return;
      if (result.ok) setFeedback(result.feedback); else setError(result.error);
    } catch { if (mounted.current) setError('Rekaman belum berhasil dinilai. Periksa koneksi dan akun Anda; audio tidak dikirim ulang otomatis.'); }
    finally { if (mounted.current) setBusy(false); }
  }
  return <section className="recitation-section" aria-labelledby="recitation-heading">
    <div className="section-heading"><div><p className="mb-1 text-xs font-bold text-primary">TALAQQI MANDIRI · AI</p><h2 id="recitation-heading">Kirim bacaan{letter ? ` ${letter.name}` : 'mu'}</h2></div><Headphones className="text-primary" /></div>
    <p className="mb-5 text-sm leading-7 text-muted-foreground">Rekam atau unggah bacaan 1–60 detik. Umpan balik AI membantu latihan, bukan pengesahan bacaan oleh guru.</p>
    {!user ? <Button onClick={openAuth}><Mic />Masuk untuk mengirim bacaan</Button> : <>
      <div className="recitation-controls">
        <Button variant={recording ? 'destructive' : 'default'} disabled={busy || converting} onClick={recording ? stop : start}>{recording ? <Square /> : <Mic />}{recording ? 'Selesai merekam' : clip ? 'Rekam ulang' : 'Mulai rekam'}</Button>
        <Button variant="outline" disabled={recording || busy || converting} onClick={() => fileInput.current?.click()}><Upload />Unggah audio</Button>
        <span className="text-sm tabular-nums text-muted-foreground" role="status">{recording ? `Merekam ${seconds} / 60 detik` : converting ? 'Menyiapkan audio…' : 'Maks. 20 MB'}</span>
      </div>
      <input ref={fileInput} type="file" accept="audio/*,.m4a,.mp3,.wav,.webm,.ogg" className="hidden" aria-label="Unggah rekaman bacaan" onChange={e => { const file = e.target.files?.[0]; if (file) void load(file, file.name); e.target.value = ''; }} />
      {clip && !recording && <div className="recitation-preview"><div className="flex min-w-0 items-center justify-between gap-3"><p className="min-w-0 truncate text-sm font-bold">{name} · {Math.round(clip.duration)} detik</p><Button variant="ghost" size="icon" aria-label="Hapus rekaman" title="Hapus rekaman" disabled={busy} onClick={() => { setClip(null); setFeedback(null); setError(''); }}><RotateCcw /></Button></div><audio ref={player} controls src={audioUrl} className="mt-2 w-full" /></div>}
      <label className="mt-5 block text-xs font-bold">Teks bacaan / rujukan (opsional)<textarea value={reference} onChange={e => setReference(e.target.value)} disabled={busy} maxLength={2000} rows={3} placeholder="Contoh: latihan huruf Qaf, atau surah dan ayat yang dibaca" className="mt-2 block w-full rounded-md border border-border bg-card p-3 text-sm font-normal outline-primary" /></label>
      <label className="my-4 flex items-start gap-3 text-xs leading-6 text-muted-foreground"><input type="checkbox" checked={consent} disabled={busy} onChange={e => setConsent(e.target.checked)} className="mt-1.5 accent-primary" /><span>Saya setuju mengirim audio ke layanan AI untuk dinilai. Rekaman tidak disimpan oleh aplikasi dan hasil hanya tersedia pada sesi ini.</span></label>
      <Button disabled={!clip || !consent || busy || recording || converting} onClick={send}>{busy ? <LoaderCircle className="animate-spin" /> : <Send />}{busy ? 'Mendengarkan bacaan…' : 'Kirim & minta umpan balik'}</Button>
    </>}
    {error && <p className="mt-4 text-sm text-destructive" role="alert">{error}</p>}
    {feedback && <div className="recitation-feedback" aria-live="polite"><div className="flex flex-wrap items-center gap-2"><h3 className="text-xl">Umpan balik bacaan</h3><span className="text-xs text-muted-foreground">{feedback.quality === 'jelas' ? 'Audio cukup jelas' : feedback.quality === 'terbatas' ? 'Penilaian terbatas' : 'Rekam ulang diperlukan'}</span></div><p className="my-3 text-sm leading-7">{feedback.summary}</p>
      {feedback.strengths.length > 0 && <div className="mb-5"><h4 className="text-base text-primary">Yang sudah baik</h4><ul className="mt-2 list-inside list-disc space-y-2 text-sm text-muted-foreground">{feedback.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul></div>}
      <div className="grid gap-3">{feedback.findings.map((f, i) => <article className="feedback-item" key={i}><div className="flex flex-wrap items-center justify-between gap-2"><h4 className="text-lg">{f.rule}</h4><Button variant="ghost" size="sm" disabled={!clip} onClick={() => { if (player.current) { player.current.currentTime = f.seconds; void player.current.play().catch(() => setError('Tekan putar pada audio untuk mendengarkan ulang.')); } }}><Play size={14} />{Math.floor(f.seconds / 60)}:{String(Math.floor(f.seconds % 60)).padStart(2, '0')}</Button></div><p className="mb-2 text-xs text-muted-foreground">{f.sound} · {f.confidence === 'cukup_yakin' ? 'Pengamatan AI' : 'Perlu konfirmasi guru'}</p><p className="text-sm leading-7">{f.observation}</p><p className="mt-2 text-sm leading-7 text-primary"><strong>Latihan: </strong>{f.correction}</p></article>)}</div>
      <div className="mt-5 border-t border-border pt-4"><h4 className="text-lg">Langkah berikutnya</h4><p className="mt-2 text-sm leading-7 text-muted-foreground">{feedback.nextPractice}</p></div>
    </div>}
    <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-muted-foreground"><ShieldCheck size={16} className="mt-1 shrink-0" />AI dapat keliru, terutama untuk makhraj halus dan rekaman bising. Konfirmasikan temuan dengan guru; hasil AI tidak mengubah progres “lancar”.</p>
  </section>;
}
