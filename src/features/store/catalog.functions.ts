import {createServerFn} from '@tanstack/react-start';
import {createClient} from '@supabase/supabase-js';
import {queryOptions} from '@tanstack/react-query';
import type {Database} from '@/integrations/supabase/types';
export const readCatalog=createServerFn({method:'GET'}).handler(async()=>{
 const key=process.env['SUPABASE_PUBLISHABLE_KEY'];const url=process.env['SUPABASE_URL'];if(!key||!url)throw new Error('Store unavailable');
 const sb=createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const h=new Headers(init?.headers);if(key.startsWith('sb_')&&h.get('Authorization')===`Bearer ${key}`)h.delete('Authorization');h.set('apikey',key);return fetch(input,{...init,headers:h});}}});
 const {data,error}=await sb.from('products').select('*').order('id');if(error)throw error;return data;
});
export const catalogQuery=()=>queryOptions({queryKey:['store-products'],queryFn:()=>readCatalog(),staleTime:60_000});
export type Product=Database['public']['Tables']['products']['Row'];
