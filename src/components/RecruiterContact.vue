<script setup lang="ts">
import {ref} from 'vue'
import {usePreferences} from '../stores/preferences'
import {apiBase} from '../services/api'
const prefs=usePreferences(),es=()=>prefs.lang==='es'
const name=ref(''),email=ref(''),company=ref(''),message=ref(''),website=ref(''),consent=ref(false),busy=ref(false),status=ref('')
async function send(){
 if(busy.value||!consent.value)return
 busy.value=true;status.value=''
 try{
 const r=await fetch(apiBase+'/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name.value,email:email.value,company:company.value,message:message.value,website:website.value,consent:consent.value})})
 if(r.status!==204)throw Error('unavailable')
 status.value='ok';name.value='';email.value='';company.value='';message.value='';consent.value=false
 }catch{status.value='error'}finally{busy.value=false}
}
</script>
<template><section class="recruiter-form"><div><p class="eyebrow">DIRECT CONTACT</p><h2>{{es()?'¿Tenés una oportunidad?':'Have an opportunity?'}}</h2><p>{{es()?'Contame sobre el puesto, tu equipo o el proyecto.':'Tell me about the role, your team or project.'}}</p></div><form @submit.prevent="send"><div class="form-grid"><label>{{es()?'Nombre':'Name'}}<input v-model="name" required minlength="2" maxlength="100" autocomplete="name"></label><label>Email<input v-model="email" type="email" required maxlength="254" autocomplete="email"></label></div><label>{{es()?'Empresa (opcional)':'Company (optional)'}}<input v-model="company" maxlength="120" autocomplete="organization"></label><label>{{es()?'Mensaje':'Message'}}<textarea v-model="message" required minlength="10" maxlength="2000" rows="4"></textarea></label><label class="honeypot" aria-hidden="true">Website<input v-model="website" tabindex="-1" autocomplete="off"></label><label class="check-label"><input type="checkbox" v-model="consent" required>{{es()?'Acepto que se almacenen mis datos de contacto para recibir una respuesta.':'I agree to store my contact details to receive a reply.'}}</label><button class="primary" :disabled="busy||!consent">{{busy?(es()?'Enviando…':'Sending…'):(es()?'Enviar mensaje ↗':'Send message ↗')}}</button><p v-if="status==='ok'" role="status">{{es()?'Mensaje recibido. ¡Gracias!':'Message received. Thank you!'}}</p><p v-if="status==='error'" role="alert" class="form-error">{{es()?'El servicio no está disponible. Podés contactarme por correo o LinkedIn.':'The service is unavailable. Please contact me by email or LinkedIn.'}}</p></form></section></template>