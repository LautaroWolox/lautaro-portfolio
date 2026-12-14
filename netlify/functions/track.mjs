import {originHeaders,requestBody,rpc} from '../lib/portfolio.mjs'
const allowed=new Set(['page_view','cv_view','cv_download','linkedin_click','contact_click'])
export default async request=>{
 const headers=originHeaders(request);if(!headers)return new Response(null,{status:403})
 const body=await requestBody(request,headers,512);if(body instanceof Response)return body
 if(Object.keys(body).length!==1||!allowed.has(body.event))return new Response(null,{status:400,headers})
 return rpc('portfolio_record_event',{p_event:body.event},headers)
}