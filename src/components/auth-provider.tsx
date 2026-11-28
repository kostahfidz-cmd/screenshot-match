import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { toast } from 'sonner';
interface AuthValue { user: User|null; ready:boolean; openAuth:()=>void }
const AuthContext=createContext<AuthValue>({user:null,ready:false,openAuth:()=>{}});
export const useAuth=()=>useContext(AuthContext);
function GoogleMark() { return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>; }
export function AuthProvider({children}:{children:ReactNode}) {
  const [user,setUser]=useState<User|null>(null); const [ready,setReady]=useState(false); const [open,setOpen]=useState(false);
  const [mode,setMode]=useState<'login'|'signup'|'forgot'>('login'); const [busy,setBusy]=useState(false);
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [name,setName]=useState(''); const [error,setError]=useState(''); const [sent,setSent]=useState('');
  const queryClient=useQueryClient(); const router=useRouter();
  useEffect(()=>{
    let active=true;
    const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{
      if(event!=='SIGNED_IN'&&event!=='SIGNED_OUT'&&event!=='USER_UPDATED') return;
      setUser(session?.user??null); setReady(true);
      if(event==='SIGNED_OUT') queryClient.removeQueries({queryKey:['learning']});
      else {setOpen(false); void queryClient.invalidateQueries({queryKey:['learning']});}
      void router.invalidate();
    });
    void supabase.auth.getUser().then(({data})=>{if(active){setUser(data.user);setReady(true);}});
    return ()=>{active=false;subscription.unsubscribe();};
  },[queryClient,router]);
  async function submit(e:React.FormEvent) {
    e.preventDefault();setBusy(true);setError('');setSent('');
    try {
      if(mode==='forgot') {
        const result=await supabase.auth.resetPasswordForEmail(email,{redirectTo:`${window.location.origin}/reset-password`});
        if(result.error) throw result.error;setSent('Tautan untuk mengatur ulang kata sandi sudah dikirim. Periksa email Anda.');
      } else if(mode==='signup') {
        const result=await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin,data:{display_name:name}}});
        if(result.error) throw result.error;
        if(!result.data.session) setSent('Periksa email Anda dan konfirmasi akun sebelum masuk.');
      } else {
        const result=await supabase.auth.signInWithPassword({email,password});if(result.error) throw result.error;
        setOpen(false);toast.success('Selamat datang kembali!');
      }
    } catch {setError('Belum berhasil. Periksa email dan kata sandi Anda, lalu coba lagi.');} finally {setBusy(false);}
  }
  return <AuthContext.Provider value={{user,ready,openAuth:()=>{setMode('login');setError('');setSent('');setOpen(true);}}}>{children}
    <Dialog open={open} onOpenChange={setOpen}><DialogContent className="max-w-sm rounded-xl"><DialogTitle className="font-display text-2xl">{mode==='signup'?'Mulai perjalananmu':mode==='forgot'?'Lupa kata sandi':'Selamat datang kembali'}</DialogTitle><DialogDescription>{mode==='forgot'?'Kami akan mengirim tautan pemulihan ke email Anda.':'Masuk untuk menyimpan progres belajar My Tahsin.'}</DialogDescription>
    {mode!=='forgot'&&<><Button variant="outline" className="google-button" onClick={async()=>{const result=await lovable.auth.signInWithOAuth('google',{redirect_uri:window.location.origin});if(result.error)setError('Google belum berhasil terhubung. Silakan coba lagi.');}}><GoogleMark/>Lanjutkan dengan Google</Button><div className="auth-divider">atau dengan email</div></>}
    <form className="auth-form" onSubmit={submit}>
      {mode==='signup'&&<label>Nama panggilan<input value={name} onChange={e=>setName(e.target.value)} required maxLength={60} autoComplete="nickname" placeholder="Nama Anda"/></label>}
      <label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email" placeholder="nama@email.com"/></label>
      {mode!=='forgot'&&<label>Kata sandi<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={8} autoComplete={mode==='signup'?'new-password':'current-password'} placeholder="Minimal 8 karakter"/></label>}
      {error&&<p className="text-destructive text-xs" role="alert">{error}</p>}{sent&&<p className="text-primary text-sm" role="status">{sent}</p>}
      <Button className="h-11" disabled={busy}>{busy?'Mohon tunggu…':mode==='signup'?'Buat akun':mode==='forgot'?'Kirim tautan':'Masuk'}</Button>
    </form>
    {mode==='login'&&<Button variant="link" onClick={()=>{setMode('forgot');setError('');setSent('');}}>Lupa kata sandi?</Button>}
    <Button variant="ghost" className="text-xs" onClick={()=>{setMode(mode==='login'?'signup':'login');setError('');setSent('');}}>{mode==='login'?'Belum punya akun? Daftar':'Kembali ke masuk'}</Button>
    </DialogContent></Dialog>
  </AuthContext.Provider>;
}
