import {createFileRoute} from '@tanstack/react-router';
import AuthPage from '@/features/account/AuthPage';
export const Route=createFileRoute('/auth')({head:()=>({meta:[{title:'Login & Registration — Peta Pets'},{name:'description',content:'Sign in to Peta Pets to manage your pets, vaccination reminders and store orders.'},{property:'og:title',content:'Login & Registration — Peta Pets'},{property:'og:description',content:'Your private pet care account at Peta Pets.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:AuthPage});
