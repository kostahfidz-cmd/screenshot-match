import { createFileRoute, Link } from '@tanstack/react-router';
import { Search, ArrowRight, List, Mic } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { letters, makhrajGroups } from '@/lib/curriculum';
import { useLearning } from '@/hooks/use-learning';
import { groupProgress } from '@/lib/learning';
import { pageHead } from '@/lib/metadata';
export const Route=createFileRoute('/belajar/')({head:()=>pageHead('Belajar Tahsin','Pelajari lima makhraj, sifat huruf hijaiyah, huruf mad, dan ghunnah dengan latihan bertahap.'),component:Catalog});
function Catalog(){
  const [search,setSearch]=useState('');const {rows,error}=useLearning();
  return <main className="page"><div className="welcome-row"><div><h1>Belajar Tahsin & Tajwid</h1><p>Kenali tempat keluar huruf. Pahami sifatnya. Latih bacaanmu.</p></div><Button asChild variant="outline" className="text-xs"><Link to="/belajar/rangkuman"><List/><span className="hidden sm:inline">Rangkuman</span></Link></Button></div>
    <section className="mb-6 border-b border-border pb-6"><h2 className="text-xl">Bismillah, satu huruf dahulu.</h2><p className="mt-2 max-w-2xl text-xs leading-7 text-muted-foreground">Amati letak makhraj, pahami sifat huruf, lalu baca setiap latihan perlahan. Tandai “lancar” setelah bacaanmu konsisten. Ulangi bersama guru untuk memastikan pelafalan yang tepat.</p><Button asChild variant="outline" className="mt-3"><Link to="/rekaman"><Mic/>Kirim rekaman bacaan</Link></Button></section>
    <label className="relative block max-w-md"><Search className="absolute left-3 top-3 text-muted-foreground" size={17}/><input className="h-11 w-full rounded-lg border border-border bg-card pl-10 pr-4 outline-primary" placeholder="Cari huruf atau tempat makhraj…" aria-label="Cari huruf" value={search} onChange={e=>setSearch(e.target.value)}/></label>
    {error&&<p className="mt-4 text-destructive" role="alert">Progres belum dapat dimuat. Muat ulang untuk mencoba lagi.</p>}
    {makhrajGroups.map(g=>{const groupLetters=letters.filter(l=>l.makhraj===g.id&&`${l.name} ${l.arabic} ${l.location} ${g.name}`.toLowerCase().includes(search.toLowerCase()));if(!groupLetters.length)return null;const p=groupProgress(g.id,rows);return <section key={g.id} id={g.id} className={`catalog-section theme-${g.theme}`}><div className="catalog-title"><span className="makhraj-arabic m-0" lang="ar">{g.symbol}</span><div className="flex-1"><h2>{g.name} <span className="arabic ml-2" lang="ar">{g.arabic}</span></h2><p>{g.description} · {groupLetters.length} modul</p></div><span className="text-xs text-muted-foreground">{p.percent}%</span></div><p className="mb-4 text-xs leading-6 text-muted-foreground">{g.intro}</p><div className="letter-grid">{groupLetters.map(l=>{const done=rows.filter(r=>r.letter_id===l.id).length;return <Link key={l.id} to="/belajar/$makhraj/$huruf" params={{makhraj:l.makhraj,huruf:l.id}} className="letter-tile"><div className="arabic" lang="ar">{l.arabic}</div><h3>{l.name}</h3><p>{l.location}</p><div className="progress-track mt-4"><progress value={done} max={4} aria-label={`Latihan ${l.name}`}/></div><span className="progress-caption">{done===4?'✓ Selesai':`${done}/4 latihan`}</span></Link>;})}</div></section>;})}
    {search&&!letters.some(l=>`${l.name} ${l.arabic} ${l.location} ${makhrajGroups.find(g=>g.id===l.makhraj)?.name}`.toLowerCase().includes(search.toLowerCase()))&&<p className="empty-message">Huruf belum ditemukan. Coba nama lain.</p>}
    <div className="mt-8 border-t border-border pt-5"><Button asChild variant="link" className="px-0"><Link to="/belajar/rangkuman">Tabel rangkuman sifat huruf<ArrowRight/></Link></Button></div>
  </main>;
}
