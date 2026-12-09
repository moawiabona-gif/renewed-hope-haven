import {useEffect,useState,type FormEvent} from 'react';
import {useNavigate} from '@tanstack/react-router';
import {LogIn,Mail,Smartphone,KeyRound,UserPlus} from 'lucide-react';
import {supabase} from '@/integrations/supabase/client';
import {lovable} from '@/integrations/lovable';
import {Button} from '@/components/ui/button';
import {useI18n} from '@/i18n';
import {useAccountAuth} from './AuthProvider';
import {AccountPage,Field,useCopy} from './ui';
export default function AuthPage(){
 const c=useCopy();const {lang}=useI18n();const {user}=useAccountAuth();const navigate=useNavigate();const [mode,setMode]=useState<'login'|'register'|'forgot'|'phone'>('login');const [busy,setBusy]=useState(false);const [feedback,setFeedback]=useState('');const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [name,setName]=useState('');const [phone,setPhone]=useState('');const [code,setCode]=useState('');const [codeSent,setCodeSent]=useState(false);
 useEffect(()=>{if(user)void navigate({to:'/dashboard',replace:true});},[user,navigate]);
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setFeedback('');try{
 if(mode==='forgot'){const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin+'/reset-password'});if(error)throw error;setFeedback(c.sentReset);}
 else if(mode==='register'){const {error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin,data:{display_name:name,user_language:lang}}});if(error)throw error;setFeedback(c.confirmEmail);}
 else if(mode==='phone'){if(!codeSent){const {error}=await supabase.auth.signInWithOtp({phone});if(error)throw error;setCodeSent(true);}else{const {error}=await supabase.auth.verifyOtp({phone,token:code,type:'sms'});if(error)throw error;}}
 else{const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;}
 }catch{setFeedback(mode==='phone'?c.smsPending:c.error);}finally{setBusy(false);}}
 async function google(){setBusy(true);setFeedback('');try{const r=await lovable.auth.signInWithOAuth('google',{redirect_uri:window.location.origin});if(r.error)setFeedback(c.error);}catch{setFeedback(c.error);}finally{setBusy(false);}}
 return <AccountPage title={mode==='register'?c.register:mode==='forgot'?c.reset:c.login}><div className="mx-auto max-w-md space-y-5">
 <div className="grid grid-cols-2 gap-2"><Button variant={mode==='login'?'default':'outline'} onClick={()=>{setMode('login');setFeedback('');}}><LogIn/>{c.login}</Button><Button variant={mode==='register'?'default':'outline'} onClick={()=>{setMode('register');setFeedback('');}}><UserPlus/>{c.register}</Button></div>
  <Button onClick={google} disabled={busy} className="google-signin h-11 w-full font-medium"><svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>{c.google}</Button>
  <div className="grid grid-cols-2 gap-2"><Button variant="outline" disabled title={c.applePending}>{c.apple}</Button><Button variant="outline" disabled title={c.facebookPending}>{c.facebook}</Button></div>
  <p className="text-center text-xs text-muted-foreground">{c.applePending} {c.facebookPending}</p>
 <form onSubmit={submit} className="space-y-4">
 {mode==='phone'?<><Field label={c.phone} type="tel" dir="ltr" placeholder="+249…" required value={phone} onChange={e=>setPhone(e.target.value)}/>{codeSent&&<Field label={c.otp} required inputMode="numeric" pattern="[0-9]{6}" value={code} onChange={e=>setCode(e.target.value)}/>}</>:<>{mode==='register'&&<Field label={c.name} required value={name} onChange={e=>setName(e.target.value)}/>}<Field label={c.email} type="email" autoComplete="email" dir="ltr" required value={email} onChange={e=>setEmail(e.target.value)}/>{mode!=='forgot'&&<Field label={c.password} type="password" autoComplete={mode==='register'?'new-password':'current-password'} minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/>}</>}
 {feedback&&<p role="status" className="text-sm text-primary">{feedback}</p>}
 <Button className="h-11 w-full" type="submit" disabled={busy}>{mode==='phone'?<Smartphone/>:mode==='forgot'?<Mail/>:<KeyRound/>}{busy?c.loading:mode==='register'?c.register:mode==='forgot'?c.reset:mode==='phone'?(codeSent?c.verify:c.sendCode):c.login}</Button>
 </form><div className="flex flex-wrap justify-between gap-2"><Button variant="link" onClick={()=>{setMode('forgot');setFeedback('');}}>{c.forgot}</Button><Button variant="link" onClick={()=>{setMode('phone');setFeedback('');}}><Smartphone/>{c.phone}</Button></div></div></AccountPage>;
}
