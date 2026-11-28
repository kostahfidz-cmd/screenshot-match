import { createFileRoute,Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { letters } from '@/lib/curriculum';
import { pageHead } from '@/lib/metadata';
export const Route=createFileRoute('/belajar/rangkuman')({head:()=>pageHead('Rangkuman Sifat Huruf','Tabel muraja’ah sifat huruf: jahr, hams, syiddah, tawassuth, rakhawah, dan sifat khusus.'),component:Summary});
function Summary(){return <main className="page"><Button asChild variant="link" className="mb-4 px-0"><Link to="/belajar"><ArrowLeft/>Kembali ke huruf</Link></Button><h1 className="text-3xl">Rangkuman sifat huruf</h1><p className="mb-7 mt-2 text-xs text-muted-foreground">Tabel muraja’ah · Sumber: tabel sifat materi My Tahsin</p><div className="summary-wrap"><table className="summary-table"><thead><tr>{['Huruf','Nama','Tempat keluar','Nafas','Suara','Pangkal lidah','Rongga mulut','Khusus'].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{letters.map(l=><tr key={l.id}><td className="arabic" lang="ar"><Link to="/belajar/$makhraj/$huruf" params={{makhraj:l.makhraj,huruf:l.id}}>{l.arabic}</Link></td><td>{l.name}</td><td>{l.location}</td><td>{l.breath}</td><td>{l.voice}</td><td>{l.tongue}</td><td>{l.mouth}</td><td>{l.special||'—'}</td></tr>)}</tbody></table></div></main>;}
