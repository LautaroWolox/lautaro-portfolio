const allowed = new Set(['page_view','cv_view','cv_download','linkedin_click','contact_click'])
export default async (request) => {
  if(request.method !== 'POST') return new Response(null,{status:405})
  if(request.headers.get('origin') !== new URL(request.url).origin) return new Response(null,{status:403})
  let payload; try { payload = await request.json() } catch { return new Response(null,{status:400}) }
  if(!allowed.has(payload?.event)) return new Response(null,{status:400})
  const url=process.env.SUPABASE_URL, key=process.env.SUPABASE_SECRET_KEY
  if(!url || !key) return new Response(null,{status:503})
  const r=await fetch(url+'/rest/v1/portfolio_events',{method:'POST',headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({event:payload.event})})
  return new Response(null,{status:r.ok?204:502})
}