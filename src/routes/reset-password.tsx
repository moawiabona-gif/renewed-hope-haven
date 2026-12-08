import {createFileRoute} from '@tanstack/react-router';
import ResetPage from '@/features/account/ResetPage';
export const Route=createFileRoute('/reset-password')({head:()=>({meta:[{title:'Reset Password — Peta Pets'},{name:'description',content:'Securely reset your Peta Pets account password.'},{property:'og:title',content:'Reset Password — Peta Pets'},{property:'og:description',content:'Recover access to your private pet care account.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:ResetPage});
