<script setup lang="ts">
import {usePreferences} from '../stores/preferences'
import {Layers3,Code2,ShieldCheck,Workflow,Server,MonitorSmartphone,Database,Cloud,ArrowUpRight} from '@lucide/vue'
const prefs=usePreferences()
const es=()=>prefs.lang==='es'
const areas=[
 {icon:Layers3,title:['Arquitectura evolutiva','Evolutionary architecture'],desc:['Modernización de sistemas, APIs y microservicios con decisiones mantenibles.','System modernization, APIs and microservices with maintainable decisions.'],tags:['Java 21','Spring Boot 3','REST']},
 {icon:Code2,title:['Full Stack hands-on','Hands-on Full Stack'],desc:['Experiencias web y mobile; componentes reutilizables, estado y diseño responsive.','Web and mobile experiences, reusable components, state and responsive design.'],tags:['Vue 3','TypeScript','React']},
 {icon:ShieldCheck,title:['Identidad y seguridad','Identity & security'],desc:['Integración de autenticación federada y controles de acceso.','Federated authentication integration and access controls.'],tags:['OAuth2','JWT','LDAP']},
 {icon:Workflow,title:['Liderazgo y entrega','Leadership & delivery'],desc:['Coordinación técnica, calidad, observabilidad y despliegues empresariales.','Technical coordination, quality, observability and enterprise deployments.'],tags:['OCP4','CI/CD','Dynatrace']}
]
</script>
<template><section class="engineering-showcase" id="engineering" aria-labelledby="engineering-title"><div class="section-head"><div><p class="eyebrow"><b>00</b> / ENGINEERING DNA</p><h2 id="engineering-title">{{es()?'Tecnología con propósito.':'Technology with purpose.'}}</h2></div><p>{{es()?'Cuatro dimensiones de mi trabajo, desde el diseño hasta producción.':'Four dimensions of my work, from design to production.'}}</p></div><div class="engineering-grid"><article v-for="(a,i) in areas" :key="i" class="engineering-card"><div class="engineering-top"><span><component :is="a.icon" :size="23" aria-hidden="true"/></span><small>0{{i+1}} / EXPERTISE</small></div><h3>{{a.title[es()?0:1]}}</h3><p>{{a.desc[es()?0:1]}}</p><div class="tags"><span v-for="tag in a.tags" :key="tag">{{tag}}</span></div></article></div><div class="engineering-flow"><div><Server :size="22"/><span>Backend</span></div><i></i><div><MonitorSmartphone :size="22"/><span>Frontend</span></div><i></i><div><Database :size="22"/><span>Data</span></div><i></i><div><Cloud :size="22"/><span>Cloud</span></div><a href="#projects">{{es()?'Ver proyectos':'Explore projects'}} <ArrowUpRight :size="16"/></a></div></section></template>
