import {cookies} from 'next/headers';
import Game from './game';
import Access from './access';
import {isPlayerToken} from '../lib/vercel-auth';
export const dynamic='force-dynamic';
export default async function Page(){
 const jar=await cookies();
 return isPlayerToken(jar.get('exp028_player')?.value,process.env.SESSION_SECRET)?<Game/>:<Access/>;
}
