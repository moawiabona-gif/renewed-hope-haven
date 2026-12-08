import type { ReactNode, InputHTMLAttributes } from 'react';
import { Input } from '@/components/ui/input';
import { useI18n } from '@/i18n';
import { accountCopy } from './copy';
export function useCopy(){const {lang}=useI18n();return accountCopy(lang);}
export function AccountPage({title,children}:{title:string;children:ReactNode}){return <section className="mx-auto max-w-6xl px-4 py-5 md:px-8 md:py-7"><h1 className="mb-5 text-2xl font-extrabold text-foreground">{title}</h1>{children}</section>;}
export function Field({label,...props}:InputHTMLAttributes<HTMLInputElement>&{label:string}){return <label className="block space-y-1.5 text-sm font-semibold"><span>{label}</span><Input {...props} className="h-11 bg-muted text-foreground" /></label>;}
export const selectClass='h-11 w-full rounded-md border border-input bg-muted px-3 text-foreground';
