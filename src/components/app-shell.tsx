import { Link, useRouterState } from '@tanstack/react-router';
import { BookOpen, House, AudioLines, Bookmark, Lightbulb, ChartNoAxesCombined, UserRound, Sprout, CalendarDays, ChevronDown, Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth-provider';
import type { ReactNode } from 'react';
const nav=[{to:'/' as const,label:'Beranda',icon:House},{to:'/belajar' as const,label:'Belajar Tahsin',icon:AudioLines},{to:'/rekaman' as const,label:'Rekaman',icon:Mic},{label:'Mushaf',icon:BookOpen},{label:'Hafalan',icon:Bookmark},{label:'Pemahaman',icon:Lightbulb},{to:'/dashboard' as const,label:'Statistik',icon:ChartNoAxesCombined}];
export function AppShell({children}:{children:ReactNode}) {
  const path=useRouterState({select:s=>s.location.pathname});const {user,openAuth}=useAuth();
  const title=path==='/'?'Beranda':path.startsWith('/belajar')?'Belajar Tahsin':path==='/dashboard'?'Statistik Belajar':path==='/profil'?'Profil Saya':path==='/rekaman'?'Rekaman Bacaan':'QIRA’A';
  const name=typeof user?.user_metadata['display_name']==='string'?user.user_metadata['display_name']:'Sahabat';
  return <div className="app-layout"><aside className="sidebar">
    <Link to="/" className="brand"><span className="brand-mark"><BookOpen strokeWidth={1.6}/></span>{"QIRA'A"}</Link><p className="brand-tagline">by quranmudah.id</p>
    <p className="nav-caption">PERJALANAN BELAJAR</p><nav className="nav-list" aria-label="Navigasi utama">{nav.map(item=>item.to?<Button key={item.label} asChild variant="ghost" className={`nav-item ${path===item.to||(item.to==='/belajar'&&path.startsWith('/belajar'))?'active':''}`}><Link to={item.to}><item.icon strokeWidth={1.7}/>{item.label}</Link></Button>:<Button key={item.label} variant="ghost" className="nav-item" disabled title="Hadir di sprint berikutnya"><item.icon strokeWidth={1.7}/>{item.label}<span className="soon">SEGERA</span></Button>)}</nav>
    <p className="nav-caption">AKUN</p><Button asChild variant="ghost" className={`nav-item ${path==='/profil'?'active':''}`}><Link to="/profil"><UserRound strokeWidth={1.7}/>Profil Saya</Link></Button>
    <div className="sidebar-bottom"><div className="sidebar-note"><Sprout size={29} strokeWidth={1.5}/><h4>Sedikit, tapi istiqamah.</h4><p>Setiap huruf yang dipelajari<br/>adalah langkah menuju kebaikan.</p></div><p className="sidebar-footer">Dibuat dengan niat baik ♡</p></div>
    </aside><div className="app-body"><header className="topbar"><div><div className="topbar-title"><span className="desktop-page-title">{title}</span><span className="mobile-brand">{"QIRA'A"}</span></div><div className="topbar-sub">Belajar sedikit, istiqamah setiap hari.</div><div className="mobile-brand text-xs text-muted-foreground">by quranmudah.id</div></div><div className="topbar-account"><span className="date-label"><CalendarDays size={14}/>{new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',day:'numeric',month:'long',year:'numeric'}).format(new Date())}</span>{user?<Button asChild variant="ghost" className="h-11 gap-2 px-1"><Link to="/profil"><span className="avatar-circle">{name.charAt(0).toUpperCase()}</span><ChevronDown size={13}/></Link></Button>:<Button variant="outline" onClick={openAuth} className="h-9 text-xs"><UserRound/>Masuk</Button>}</div></header>{children}</div>
    <nav className="mobile-nav" aria-label="Navigasi seluler">{nav.filter(item=>item.to).map(item=><Link key={item.label} to={item.to??'/'} className={path===item.to||(item.to==='/belajar'&&path.startsWith('/belajar'))?'active':''}><item.icon/><span>{item.label==='Belajar Tahsin'?'Tahsin':item.label}</span></Link>)}<Link to="/profil" className={path==='/profil'?'active':''}><UserRound/><span>Profil</span></Link></nav>
  </div>;
}
