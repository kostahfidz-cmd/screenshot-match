import { createFileRoute } from '@tanstack/react-router';
import { RecitationRecorder } from '@/components/recitation-recorder';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/rekaman')({ head: () => pageHead('Rekaman Bacaan', 'Kirim rekaman bacaan dan dapatkan pendampingan latihan tajwid yang spesifik dari AI di QIRA’A by quranmudah.id.'), component: RecitationPage });
function RecitationPage() { return <main className="page"><h1 className="text-3xl">Rekaman Bacaan</h1><p className="mt-2 text-sm text-muted-foreground">Dengarkan, perbaiki, ulangi dengan tenang.</p><RecitationRecorder /></main>; }
