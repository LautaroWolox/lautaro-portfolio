<script setup lang="ts">
import {computed,ref,watch,onUnmounted} from 'vue'
import {Mail,MessageCircle,BriefcaseBusiness,QrCode,ArrowUpRight,Copy,Check,Download,X} from '@lucide/vue'
import QRCode from 'qrcode'
import {contact,emailLink,whatsappLink} from '../data/contact'
import {usePreferences} from '../stores/preferences'
const prefs=usePreferences()
const es=()=>prefs.lang==='es'
const emit=defineEmits<{track:[event:string]}>()
const channels=computed(()=>[
 {id:'whatsapp',name:'WhatsApp',icon:MessageCircle,label:es()?'Conversación directa':'Direct conversation',value:contact.phone,url:whatsappLink(!es()),copy:contact.phone,event:'contact_click'},
 {id:'email',name:'Gmail',icon:Mail,label:es()?'Propuestas y consultas':'Opportunities & inquiries',value:contact.email,url:emailLink(!es()),copy:contact.email,event:'contact_click'},
 {id:'linkedin',name:'LinkedIn',icon:BriefcaseBusiness,label:es()?'Conexiones profesionales':'Professional connections',value:'linkedin.com/in/laubuson/',url:contact.linkedin,copy:contact.linkedin,event:'linkedin_click'}
])
const codes=ref<Record<string,string>>({}),copied=ref(''),copyError=ref(false),selected=ref(''),dialog=ref<HTMLDialogElement|null>(null)
let revision=0,timer:ReturnType<typeof setTimeout>|undefined
watch(channels,async list=>{
 const n=++revision
 const entries=await Promise.all(list.map(async c=>[c.id,await QRCode.toDataURL(c.url,{width:420,margin:4,errorCorrectionLevel:'M',color:{dark:'#101827',light:'#ffffff'}})]))
 if(n===revision)codes.value=Object.fromEntries(entries)
},{immediate:true})
const active=computed(()=>channels.value.find(c=>c.id===selected.value))
function openQR(id:string){selected.value=id;dialog.value?.showModal()}
function closeQR(){dialog.value?.close();selected.value=''}
async function copy(id:string,value:string){try{await navigator.clipboard.writeText(value);copied.value=id;copyError.value=false}catch{copyError.value=true}clearTimeout(timer);timer=setTimeout(()=>{copied.value='';copyError.value=false},2200)}
onUnmounted(()=>clearTimeout(timer))
</script>
<template>
<section class="contact-hub" id="contact-channels" aria-labelledby="channels-title">
<div class="section-head"><div><p class="eyebrow"><b>06</b> / CONNECT DIRECTLY</p><h2 id="channels-title">{{es()?'A un toque de distancia.':'One tap away.'}}</h2></div><p>{{es()?'Elegí tu canal favorito. Tocá el botón desde el celular o escaneá el QR desde otro dispositivo.':'Choose your preferred channel. Tap the button on mobile or scan the QR from another device.'}}</p></div>
<div class="channel-grid">
<article v-for="c in channels" :key="c.id" class="channel-card" :data-channel="c.id">
<div class="channel-head"><span class="channel-icon"><component :is="c.icon" :size="24" aria-hidden="true"/></span><span class="channel-status"><i></i>{{es()?'CONTACTO':'CONTACT'}}</span></div>
<h3>{{c.name}}</h3><p>{{c.label}}</p><span class="channel-value">{{c.value}}</span>
<button class="qr-preview" type="button" @click="openQR(c.id)" :aria-label="'QR '+c.name"><img v-if="codes[c.id]" :src="codes[c.id]" :alt="'QR '+c.name" width="124" height="124"><span class="qr-caption"><QrCode :size="14" aria-hidden="true"/>{{es()?'Ampliar QR':'Expand QR'}}</span></button>
<div class="channel-actions"><a class="channel-link" :href="c.url" :target="c.id==='email'?undefined:'_blank'" rel="noopener noreferrer" @click="emit('track',c.event)">{{es()?'Abrir':'Open'}} {{c.name}}<ArrowUpRight :size="16" aria-hidden="true"/></a><button class="icon-button" type="button" @click="copy(c.id,c.copy)" :aria-label="(es()?'Copiar ':'Copy ')+c.name"><Check v-if="copied===c.id" :size="18"/><Copy v-else :size="18"/></button></div>
</article>
</div>
<p class="channel-note" role="status">{{copyError?(es()?'No se pudo copiar; podés seleccionar el texto.':'Could not copy; select the text instead.'):copied?(es()?'Copiado al portapapeles.':'Copied to clipboard.'):(es()?'Los códigos QR se generan localmente, sin servicios externos.':'QR codes are generated locally, without external services.')}}</p>
<dialog ref="dialog" class="qr-dialog" @close="selected=''" @click.self="closeQR"><div v-if="active" class="qr-dialog-body"><button class="icon-button dialog-close" @click="closeQR" :aria-label="es()?'Cerrar':'Close'"><X :size="20"/></button><p class="eyebrow">SCAN / CONNECT</p><h2>{{active.name}}</h2><img v-if="codes[active.id]" :src="codes[active.id]" :alt="'QR '+active.name" width="300" height="300"><p>{{active.value}}</p><a class="primary" :href="codes[active.id]" :download="'Lautaro-Buson-'+active.id+'-QR.png'"><Download :size="16"/>{{es()?'Descargar QR':'Download QR'}}</a><a class="secondary" :href="active.url" :target="active.id==='email'?undefined:'_blank'" rel="noopener noreferrer" @click="emit('track',active.event)">{{es()?'Abrir contacto':'Open contact'}} <ArrowUpRight :size="16"/></a></div></dialog>
</section>
</template>
