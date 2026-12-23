import {supabaseRuntime} from '../../../lib/supabase-store';
import {handleVercel} from '../../../lib/vercel-auth';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export const maxDuration=30;
async function run(req:Request){return handleVercel(req,supabaseRuntime());}
export const GET=run;
export const POST=run;
