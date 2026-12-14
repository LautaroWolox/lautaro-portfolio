import test from 'node:test'
import assert from 'node:assert/strict'
import {summarizeDays} from '../src/utils/analytics.ts'
import track from '../netlify/functions/track.mjs'
import contact from '../netlify/functions/contact.mjs'
test('Claude date series: UTC, duplicates, only views, missing days and month boundary',()=>{
 assert.deepEqual(summarizeDays([{day:'2026-12-01',event:'page_view',total:2},{day:'2026-12-01',event:'page_view',total:3},{day:'2026-12-01',event:'cv_download',total:9}],3,'2026-12-02'),[{day:'2026-11-30',total:0},{day:'2026-12-01',total:5},{day:'2026-12-02',total:0}])
 assert.throws(()=>summarizeDays([],91,'2026-12-02'),RangeError)
 assert.throws(()=>summarizeDays([],7,'2026-02-30'),RangeError)
})
const origin='https://portfolio.example'
const req=(path,body,from=origin,method='POST')=>new Request(origin+'/.netlify/functions/'+path,{method,headers:{origin:from,'Content-Type':'application/json'},...(method==='POST'?{body:JSON.stringify(body)}:{})})
const good={name:'Test QA',email:'qa@example.invalid',company:'',message:'This is a test message.',website:'',consent:true}
test('Server functions: reject wrong origin, method, event, extra fields, spam, missing consent and too-long content',async()=>{
 assert.equal((await track(req('track',{event:'page_view'},'https://other.example'))).status,403)
 assert.equal((await track(req('track',{},origin,'GET'))).status,405)
 assert.equal((await track(req('track',{event:'invalid'}))).status,400)
 assert.equal((await track(req('track',{event:'page_view',ip:'1.2.3.4'}))).status,400)
 assert.equal((await contact(req('contact',{...good,website:'bot'}))).status,400)
 assert.equal((await contact(req('contact',{...good,consent:false}))).status,400)
 assert.equal((await contact(req('contact',{...good,message:'a'.repeat(2001)}))).status,400)
})
test('RPC integration contract: successful insert, global quota, no server key in response',async()=>{
 const original=globalThis.fetch;const prevURL=process.env.SUPABASE_URL,prevKey=process.env.SUPABASE_SECRET_KEY
 process.env.SUPABASE_URL='https://db.example';process.env.SUPABASE_SECRET_KEY='test-placeholder-not-a-real-key'
 let result=true,seen=[]
 globalThis.fetch=async(url,opts)=>{seen.push({url,body:JSON.parse(opts.body)});return new Response(JSON.stringify(result),{status:200})}
 try{
 assert.equal((await track(req('track',{event:'page_view'}))).status,204)
 assert.deepEqual(seen[0],{url:'https://db.example/rest/v1/rpc/portfolio_record_event',body:{p_event:'page_view'}})
 assert.equal((await contact(req('contact',good))).status,204)
 assert.equal(seen[1].body.p_email,good.email)
 result=false;assert.equal((await track(req('track',{event:'page_view'}))).status,429)
 }finally{globalThis.fetch=original;if(prevURL===undefined)delete process.env.SUPABASE_URL;else process.env.SUPABASE_URL=prevURL;if(prevKey===undefined)delete process.env.SUPABASE_SECRET_KEY;else process.env.SUPABASE_SECRET_KEY=prevKey}
})
