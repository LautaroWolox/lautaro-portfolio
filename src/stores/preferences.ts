import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
export const usePreferences=defineStore('preferences',()=>{
 const lang=ref<'es'|'en'>(localStorage.getItem('portfolio-lang')==='en'?'en':'es')
 const theme=ref<'light'|'dark'>(localStorage.getItem('portfolio-theme')==='light'?'light':'dark')
 watch(lang,v=>{document.documentElement.lang=v;localStorage.setItem('portfolio-lang',v)},{immediate:true})
 watch(theme,v=>{document.documentElement.dataset.theme=v;localStorage.setItem('portfolio-theme',v)},{immediate:true})
 return {lang,theme,toggleLanguage:()=>{lang.value=lang.value==='es'?'en':'es'},toggleTheme:()=>{theme.value=theme.value==='dark'?'light':'dark'}}
})