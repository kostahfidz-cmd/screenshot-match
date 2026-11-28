import { makhrajImages, makhrajSource } from '@/lib/makhraj-images';
import type { Letter } from '@/lib/curriculum';
export function MakhrajIllustration({ letter }: { letter: Letter }) {
  const image = makhrajImages[letter.id];
  if (!image) return null;
  return <figure className="makhraj-figure"><img src={image.url} alt={`Gambar makhraj ${letter.name}: ${letter.location}, dari PDF sumber halaman ${image.page}`} width={714} height={720} /><figcaption>Ilustrasi dari modul · hlm. {image.page}<br /><a href={makhrajSource} target="_blank" rel="noreferrer" className="text-primary underline">Sumber Google Drive</a></figcaption></figure>;
}
