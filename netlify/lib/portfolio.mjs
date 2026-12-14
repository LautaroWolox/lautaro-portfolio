export function originHeaders(request){
 const origin=request.headers.get('origin')
 const configured=(process.env.PORTFOLIO_ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean)
 if(!origin||(!configured.includes(origin)&&origin!==new URL(request.url).origin))return null
 return {'Access-Control-Allow-Origin':origin,'Vary':'Origin','Cache-Control':'no-store','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'}
}
export async function requestBody(request,headers,max=8192){
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers})
 if(request.method!=='POST')return new Response(null,{status:405,headers})
 if(!request.headers.get('content-type')?.toLowerCase().startsWith('application/json'))return new Response(null,{status:415,headers})
 try{const text=await request.text();if(new TextEncoder().encode(text).length>max)return new Response(null,{status:413,headers});const obj=JSON.parse(text);if(!obj||Array.isArray(obj)||typeof obj!=='object')throw Error();return obj}catch{return new Response(null,{status:400,headers})}
}
export async function rpc(name,args,headers){
 const base=process.env.SUPABASE_URL,key=process.env.SUPABASE_SECRET_KEY
 if(!base||!key)return new Response(null,{status:503,headers})
 try{const r=await fetch(base+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify(args),signal:AbortSignal.timeout(8000)});if(!r.ok)return new Response(null,{status:502,headers});const accepted=await r.json();return new Response(null,{status:accepted===true?204:429,headers})}catch{return new Response(null,{status:502,headers})}
}