import { createContext,useContext,useEffect,useRef,useState,type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { useQuery,useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
import { useI18n } from '@/i18n';
import { accountQuery } from './account.functions';
const AuthContext=createContext<{user:User|null;loading:boolean}>({user:null,loading:true});
export function AuthProvider({children}:{children:ReactNode}) {
 const [user,setUser]=useState<User|null>(null); const [loading,setLoading]=useState(true);
 const qc=useQueryClient(); const router=useRouter(); const {lang,setLang}=useI18n();
 const saved=useRef<{id:string;lang:string}|null>(null);
 useEffect(()=>{
  let live=true;
  const load=async()=>{const {data}=await supabase.auth.getUser(); if(live){setUser(data.user);setLoading(false);}};
  const {data:{subscription}}=supabase.auth.onAuthStateChange(event=>{if(!['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event))return; queueMicrotask(()=>{void load();void router.invalidate();if(event!=='SIGNED_OUT')void qc.invalidateQueries();else {saved.current=null;qc.clear();}});});
  void load(); return()=>{live=false;subscription.unsubscribe();};
 },[qc,router]);
 const snapshot=useQuery({...accountQuery(),enabled:!!user});
 useEffect(()=>{const profile=snapshot.data?.profile;if(!user||!profile)return;if(saved.current?.id!==user.id){saved.current={id:user.id,lang:profile.user_language};setLang(profile.user_language);return;}if(lang===saved.current.lang)return;const next=lang;saved.current.lang=next;void supabase.from('profiles').update({user_language:next}).eq('id',user.id).then(({error})=>{if(!error)void qc.invalidateQueries({queryKey:['account']});});},[snapshot.data?.profile,user,lang,setLang,qc]);
 return <AuthContext.Provider value={{user,loading}}>{children}</AuthContext.Provider>;
}
export function useAccountAuth(){return useContext(AuthContext);}
