import {createFileRoute} from '@tanstack/react-router';
import {accountQuery} from '@/features/account/account.functions';
import Dashboard from '@/features/account/Dashboard';
export const Route=createFileRoute('/_authenticated/dashboard')({loader:({context})=>context.queryClient.ensureQueryData(accountQuery()),head:()=>({meta:[{title:'Dashboard — Peta Pets'},{name:'description',content:'Your pets, vaccination records and orders at Peta Pets.'},{property:'og:title',content:'Dashboard — Peta Pets'},{property:'og:description',content:'Your private pet care dashboard.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:Dashboard});
