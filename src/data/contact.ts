// Verified against the current CV. No unpublished domain is used.
export const contact={
 name:'Lautaro Buson',
 email:'busonlautaro@gmail.com',
 phone:'+54 9 11 3296-7779',
 linkedin:'https://www.linkedin.com/in/laubuson/',
 whatsapp:'https://wa.me/5491132967779',
}
export const emailLink=(english=false)=>'mailto:'+contact.email+'?subject='+encodeURIComponent(english?'Professional opportunity':'Oportunidad profesional')
export const whatsappLink=(english=false)=>contact.whatsapp+'?text='+encodeURIComponent(english?'Hi Lautaro! I saw your portfolio and would like to get in touch.':'¡Hola Lautaro! Vi tu portfolio y me gustaría conversar.')
