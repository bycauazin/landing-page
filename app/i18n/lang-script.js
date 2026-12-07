// Fica fora do "use client": o layout (servidor) injeta LANG_SCRIPT no <head>.
// Ordem da escolha: ?lang=en|pt no endereço (e fica salva), depois a escolha salva (localStorage "lang"),
// depois o idioma do navegador (português → pt; qualquer outro → en).
// O HTML exportado é em português. Em inglês, data-lang-pending esconde a página até o React
// trocar os textos (lang-sync.js tira o atributo); se o JavaScript falhar, o temporizador libera em 2,5 s.
export const LANG_KEY = "lang";

export const langScript = `(function(){try{var d=document.documentElement,m=/[?&]lang=(en|pt)\\b/.exec(location.search),l=m&&m[1];if(l){try{localStorage.setItem("${LANG_KEY}",l)}catch(e){}}if(!l){try{l=localStorage.getItem("${LANG_KEY}")}catch(e){}}if(l!=="en"&&l!=="pt"){var n=(navigator.languages&&navigator.languages[0])||navigator.language||"pt";l=/^pt/i.test(n)?"pt":"en"}d.setAttribute("data-lang",l);if(l==="en"){d.lang="en";d.setAttribute("data-lang-pending","");setTimeout(function(){d.removeAttribute("data-lang-pending")},2500)}}catch(e){}})()`;
