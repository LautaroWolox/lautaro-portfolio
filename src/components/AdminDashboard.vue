<script setup lang="ts">
import {computed,ref,onMounted,onUnmounted} from 'vue'
import {supabase} from '../services/supabase'
import {summarizeDays} from '../utils/analytics'
type Row={day:string,event:string,total:number}
type Contact={id:number,created_at:string,name:string,email:string,company:string,message:string}
const email=ref(''),password=ref(''),busy=ref(false),error=ref(''),owner=ref(false),preview=ref(false),days=ref(30)
const rows=ref<Row[]>([]),contacts=ref<Contact[]>([])
let generation=0
const labels:Record<string,string>={page_view:'Visitas',cv_view:'Vistas del CV',cv_download:'Descargas',linkedin_click:'LinkedIn',contact_click:'Contacto'}
const counts=computed(()=>Object.entries(labels).map(([key,label])=>({key,label,total:rows.value.filter(r=>r.event===key).reduce((a,r)=>a+Number(r.total),0)})))
const series=computed(()=>summarizeDays(rows.value,days.value,new Date().toISOString().slice(0,10)))
const max=computed(()=>Math.max(1,...series.value.map(r=>r.total)))
const canPreview=import.meta.env.DEV
async function load(){
 if(!owner.value||preview.value)return
 const seq=++generation;busy.value=true;error.value=''
 try{
  const [stats,inbox]=await Promise.all([supabase.rpc('portfolio_stats',{p_days:days.value}),supabase.from('portfolio_contacts').select('id,created_at,name,email,company,message').order('created_at',{ascending:false}).limit(50)])
  if(seq!==generation)return
  if(stats.error||inbox.error)throw Error('No se pudieron consultar los datos.')
  rows.value=stats.data??[];contacts.value=inbox.data??[]
 }catch{if(seq===generation){rows.value=[];contacts.value=[];error.value='No se pudieron consultar los datos. Verificá la sesión e intentá nuevamente.'}}
 finally{if(seq===generation)busy.value=false}
}
async function login(){
 if(busy.value)return
 busy.value=true;error.value=''
 try{
 const {data,error:authError}=await supabase.auth.signInWithPassword({email:email.value.trim(),password:password.value})
 password.value=''
 if(authError||!data.user)throw Error('login')
 const access=await supabase.from('portfolio_admins').select('user_id').eq('user_id',data.user.id).maybeSingle()
 if(access.error||!access.data){await supabase.auth.signOut();throw Error('access')}
 owner.value=true;preview.value=false
 await load()
 }catch{error.value='No se pudo iniciar sesión con acceso de administrador.';owner.value=false}
 finally{busy.value=false}
}
async function logout(){generation++;owner.value=false;preview.value=false;rows.value=[];contacts.value=[];password.value='';busy.value=false;error.value='';await supabase.auth.signOut()}
function showPreview(){preview.value=true;rows.value=[];contacts.value=[];error.value=''}
function period(n:number){days.value=n;void load()}
onMounted(()=>{document.title='Panel privado | Lautaro Buson'})
onUnmounted(()=>{void logout();document.title='Lautaro Buson | Tech Lead & Software Engineer'})
</script>
<template>
<main class="shell admin-shell">
<header class="admin-header"><a class="secondary" href="#main">← Portfolio</a><div><p class="eyebrow">LB / PRIVATE WORKSPACE</p><h1>Panel privado.</h1></div><button v-if="owner||preview" class="secondary" @click="logout">Cerrar sesión</button></header>
<section v-if="!owner&&!preview" class="admin-login"><p class="eyebrow">ACCESO RESTRINGIDO</p><h2>Ingresar al panel</h2><p>Solo el propietario autorizado puede consultar las estadísticas y los mensajes. No hay registro público desde esta página.</p>
<form @submit.prevent="login"><label>Correo<input v-model="email" type="email" autocomplete="username" required></label><label>Contraseña<input v-model="password" type="password" autocomplete="current-password" required></label><button class="primary" :disabled="busy">{{busy?'Verificando…':'Iniciar sesión →'}}</button></form><button v-if="canPreview" class="text-link" @click="showPreview">Vista local del diseño (sin datos)</button><p v-if="error" role="alert" class="form-error">{{error}}</p></section>
<template v-else>
<div v-if="preview" class="admin-notice">Vista de desarrollo — sin sesión ni datos reales. No disponible en producción.</div>
<div class="admin-toolbar"><div><p class="eyebrow">ANALÍTICA · UTC</p><h2>Actividad del portfolio</h2></div><div class="filters"><button v-for="n in [7,30,90]" :key="n" :aria-pressed="days===n" :class="{active:days===n}" @click="period(n)">{{n}} días</button><button v-if="owner" @click="load" :disabled="busy">Actualizar ↻</button></div></div>
<p class="admin-caption">Eventos anónimos de visitantes que aceptaron estadísticas. No representan personas únicas.</p>
<p v-if="busy" role="status">Consultando datos…</p><p v-if="error" class="form-error" role="alert">{{error}}</p>
<div class="admin-metrics"><article v-for="item in counts" :key="item.key"><p>{{item.label}}</p><strong>{{busy||error?'—':item.total}}</strong></article></div>
<section class="admin-panel"><h3>Visitas por día</h3><p class="admin-caption">Últimos {{days}} días · UTC</p><div class="chart" role="img" :aria-label="'Visitas por día: '+series.map(r=>r.day+' '+r.total).join(', ')"><div v-for="item in series" :key="item.day" class="chart-col" :title="item.day+': '+item.total"><span :style="{height:(item.total/max*100)+'%'}"></span></div></div><div class="chart-labels"><span>{{series[0]?.day}}</span><span>{{series.at(-1)?.day}}</span></div><p v-if="!rows.length&&!busy&&!error" class="admin-caption">No hay eventos registrados en este período.</p></section>
<section class="admin-panel"><h3>Mensajes de reclutadores</h3><p class="admin-caption">Últimos 50 mensajes enviados voluntariamente. Información privada.</p><p v-if="!contacts.length&&!busy&&!error" class="admin-empty">Todavía no hay mensajes.</p><article v-for="c in contacts" :key="c.id" class="inbox-item"><div><strong>{{c.name}}</strong><span>{{c.company}}</span></div><a :href="'mailto:'+c.email">{{c.email}}</a><time>{{new Date(c.created_at).toLocaleString()}}</time><p>{{c.message}}</p></article></section>
</template>
</main></template>