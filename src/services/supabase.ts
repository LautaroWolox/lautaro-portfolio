import {createClient} from '@supabase/supabase-js'
// Publishable key only; access is enforced by PostgreSQL RLS.
export const supabase=createClient('https://rxmsonutdvuotaolcjll.supabase.co',"sb_publishable_Y7MgyEQTOZ_9E0vCVnphlw_Mxhxp5w6",{auth:{persistSession:false,autoRefreshToken:true,detectSessionInUrl:false}})
