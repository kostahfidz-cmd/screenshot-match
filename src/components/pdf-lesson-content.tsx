import { Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface SourceImage { url: string; width: number; height: number }
interface SourceLesson {
  page: number;
  mistakes: string[];
  words: SourceImage;
  verses: { reference: string; image: SourceImage }[];
}

function SourcePracticeImage({ image, label }: { image: SourceImage; label: string }) {
  return <figure className="my-3">
    <div className="mb-2 flex justify-end">
    <Dialog><DialogTrigger asChild><Button variant="outline" size="icon" aria-label={`Perbesar ${label}`} title="Perbesar gambar"><Maximize2 /></Button></DialogTrigger>
      <DialogContent className="max-h-[90dvh] w-[95vw] max-w-5xl" aria-describedby={undefined}><DialogTitle className="pr-6">{label}</DialogTitle><div className="max-h-[70dvh] overflow-auto" dir="rtl"><img src={image.url} alt={label} width={image.width} height={image.height} className="h-auto w-full min-w-[640px]" /></div></DialogContent>
    </Dialog>
    </div>
    <img src={image.url} alt={label} width={image.width} height={image.height} loading="lazy" className="block h-auto w-full" />
  </figure>;
}

export function PdfMistakes({ lesson }: { lesson: SourceLesson }) {
  return <section className="lesson-section">
    <h2>Kesalahan yang sering terjadi</h2>
    {lesson.mistakes.length ? <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-muted-foreground">{lesson.mistakes.map(mistake => <li key={mistake}>{mistake}</li>)}</ol> : <p className="text-sm leading-7 text-muted-foreground">Modul tidak memuat daftar kesalahan khusus pada bagian ini.</p>}
    <p className="mt-3 text-xs text-muted-foreground">Materi modul · hlm. {lesson.page}</p>
  </section>;
}

export function PdfExercises({ lesson, name, ghunnah }: { lesson: SourceLesson; name: string; ghunnah: boolean }) {
  return <section className="lesson-section">
    <h2>{ghunnah ? 'Contoh hukum dengung dari modul' : 'Latihan kata dari modul'}</h2>
    <SourcePracticeImage image={lesson.words} label={`${ghunnah ? 'Contoh hukum dengung' : 'Latihan kata'} ${name} · modul hlm. ${lesson.page}`} />
    <h2 className="mt-6">Latihan ayat dari modul</h2>
    {lesson.verses.length ? lesson.verses.map(verse => <div key={verse.reference} className="my-5"><h3 className="text-base">{verse.reference}</h3><SourcePracticeImage image={verse.image} label={`${verse.reference} · latihan ${name} dari modul hlm. ${lesson.page}`} /></div>) : <p className="text-sm leading-7 text-muted-foreground">Modul tidak memuat latihan ayat terpisah pada bagian ini.</p>}
    <p className="mt-3 text-xs text-muted-foreground">Materi modul · hlm. {lesson.page}</p>
  </section>;
}