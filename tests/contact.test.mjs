import test from 'node:test'
import assert from 'node:assert/strict'
import QRCode from 'qrcode'
import jsQR from 'jsqr'
import {PNG} from 'pngjs'
import {contact,emailLink,whatsappLink} from '../src/data/contact.ts'
test('Professional contact URLs and QR codes match their destinations in ES/EN',async()=>{
 assert.equal(contact.linkedin,'https://www.linkedin.com/in/laubuson/')
 for(const english of [false,true]){
  const links=[emailLink(english),whatsappLink(english),contact.linkedin]
  assert.equal(new URL(links[0]).pathname,contact.email)
  assert.equal(new URL(links[1]).pathname,'/5491132967779')
  for(const link of links){
   const png=PNG.sync.read(await QRCode.toBuffer(link,{width:420,margin:4,errorCorrectionLevel:'M'}))
   assert.equal(jsQR(new Uint8ClampedArray(png.data),png.width,png.height)?.data,link)
  }
 }
})
