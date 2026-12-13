import {createServerFn} from '@tanstack/react-start';
import {createClient} from '@supabase/supabase-js';
import {queryOptions} from '@tanstack/react-query';
import type {Database} from '@/integrations/supabase/types';
export const readPublic = createServerFn({method:'GET'}).handler(async()=>{
 const key=process.env['SUPABASE_PUBLISHABLE_KEY'];const url=process.env['SUPABASE_URL'];if(!key||!url)throw new Error('Clinic unavailable');
 const sb=createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const headers=new Headers(init?.headers);if(key.startsWith('sb_')&&headers.get('Authorization')===`Bearer ${key}`)headers.delete('Authorization');headers.set('apikey',key);return fetch(input,{...init,headers});}}});
 const [products,reports,offers,prices]=await Promise.all([sb.from('products').select('*').eq('is_active',true).order('id').limit(200),sb.from('pet_reports').select('*').order('created_at',{ascending:false}).limit(100),sb.from('clinic_offers').select('*').gt('expires_at',new Date().toISOString()).order('expires_at').limit(30),sb.from('service_prices').select('*').order('service_id').limit(200)]);
 for(const r of [products,reports,offers,prices])if(r.error)throw r.error;
 return {products:products.data??[],reports:reports.data??[],offers:offers.data??[],prices:prices.data??[]};
});
export const publicQuery=()=>queryOptions({queryKey:['clinic-public'],queryFn:()=>readPublic(),staleTime:30_000,refetchInterval:60_000});
export type PetReport=Database['public']['Tables']['pet_reports']['Row'];
