import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/auth-provider';
import { toast } from 'sonner';
import type { PracticeId } from '@/lib/curriculum';
export function useLearning() {
  const {user,openAuth}=useAuth();const queryClient=useQueryClient();
  const progress=useQuery({queryKey:['learning','progress',user?.id],enabled:!!user,queryFn:async()=>{
    if(!user)return [];
    const {data,error}=await supabase.from('lesson_progress').select('*').eq('user_id',user.id).order('completed_at',{ascending:false});
    if(error)throw error;return data;
  }});
  const profile=useQuery({queryKey:['learning','profile',user?.id],enabled:!!user,queryFn:async()=>{
    if(!user)return null;
    const {data,error}=await supabase.from('profiles').select('*').eq('id',user.id).single();if(error)throw error;return data;
  }});
  const save=useMutation({mutationFn:async({letterId,practiceId,seconds,done}:{letterId:string;practiceId:PracticeId;seconds:number;done:boolean})=>{
    if(!user)throw new Error('Masuk terlebih dahulu');
    if(done){const {error}=await supabase.from('lesson_progress').delete().eq('user_id',user.id).eq('letter_id',letterId).eq('practice_id',practiceId);if(error)throw error;}
    else {const {error}=await supabase.from('lesson_progress').insert({user_id:user.id,letter_id:letterId,practice_id:practiceId,duration_seconds:Math.min(3600,Math.max(0,Math.round(seconds)))});if(error)throw error;}
  },onSuccess:()=>{void queryClient.invalidateQueries({queryKey:['learning','progress']});toast.success('Progres belajar tersimpan');},onError:()=>toast.error('Progres belum tersimpan. Silakan coba lagi.')});
  return {rows:progress.data??[],profile:profile.data??null,loading:progress.isLoading,error:progress.error,save,mark:(letterId:string,practiceId:PracticeId,seconds:number,done:boolean)=>{if(!user){openAuth();return;}save.mutate({letterId,practiceId,seconds,done});}};
}
