import {originHeaders,requestBody,rpc} from '../lib/portfolio.mjs'
const valid=(v,min,max)=>typeof v==='string'&&v.trim().length>=min&&v.trim().length<=max
export default async request=>{
 const headers=originHeaders(request);if(!headers)return new Response(null,{status:403})
 const b=await requestBody(request,headers,12000);if(b instanceof Response)return b
 if(b.consent!==true||b.website!==''||!valid(b.name,2,100)||!valid(b.email,3,254)||!/^\S+@[^\s@]+\.[^\s@]+$/.test(b.email.trim())||!valid(b.company,0,120)||!valid(b.message,10,2000))return new Response(null,{status:400,headers})
 return rpc('portfolio_record_contact',{p_name:b.name.trim(),p_email:b.email.trim(),p_company:b.company.trim(),p_message:b.message.trim()},headers)
}