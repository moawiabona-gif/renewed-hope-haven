import {useSuspenseQuery} from '@tanstack/react-query';
import {accountQuery} from './account.functions';
import {AccountPage,useCopy} from './ui';
export default function Dashboard(){const c=useCopy();const {data}=useSuspenseQuery(accountQuery());return <AccountPage title={c.dashboard}><p>{c.welcome}</p><p>{data.pets.length} {c.pets}</p></AccountPage>;}
