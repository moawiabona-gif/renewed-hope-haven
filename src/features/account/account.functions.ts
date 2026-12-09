import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { queryOptions } from '@tanstack/react-query';
import type { Database } from '@/integrations/supabase/types';

export type AccountPet = Database['public']['Tables']['pets']['Row'] & { photoUrl: string | null };
export type AccountData = {
 userId: string;
 profile: Database['public']['Tables']['profiles']['Row'] | null;
 pets: AccountPet[];
 vaccinations: Database['public']['Tables']['vaccinations']['Row'][];
 notifications: Database['public']['Tables']['notifications']['Row'][];
 orders: Database['public']['Tables']['orders']['Row'][];
 isVet: boolean;
};

export const readAccount = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context}): Promise<AccountData>=>{
 const sb=context.supabase;
 const refresh=await sb.rpc('refresh_my_notifications'); if(refresh.error) throw refresh.error;
 const results=await Promise.all([sb.from('profiles').select('*').eq('id',context.userId).single(),sb.from('pets').select('*').order('created_at',{ascending:false}),sb.from('vaccinations').select('*').order('date',{ascending:false}),sb.from('notifications').select('*').order('created_at',{ascending:false}),sb.from('orders').select('*').eq('user_id',context.userId).order('created_at',{ascending:false}),sb.from('user_roles').select('role').eq('user_id',context.userId)]);
 for(const r of results) if(r.error) throw r.error;
 const [profile,pets,vaccinations,notifications,orders,roles]=results;
 const petRows=await Promise.all((pets?.data??[]).map(async pet=>{ if(!pet.photo_path) return {...pet,photoUrl:null}; const photo=await sb.storage.from('pet-photos').createSignedUrl(pet.photo_path,3600); return {...pet,photoUrl:photo.data?.signedUrl??null}; }));
 return {userId:context.userId,profile:profile?.data,pets:petRows,vaccinations:vaccinations?.data??[],notifications:notifications?.data??[],orders:orders?.data??[],isVet:roles?.data?.some(r=>r.role==='vet'||r.role==='admin')??false};
});
export const accountQuery=()=>queryOptions({queryKey:['account'],queryFn:()=>readAccount(),staleTime:30_000});
