// Fica fora do "use client": o layout (servidor) injeta INTRO_SCRIPT no <head>.
// A abertura (site-intro.js) roda na primeira visita da sessão e em todo F5 (recarregar).
// Ao navegar entre as páginas do site ela não repete. Nunca roda com prefers-reduced-motion.
// ?intro no endereço força a abertura.
export const INTRO_KEY = "intro-seen";
export const INTRO_EVENT = "site-intro:reveal";

// Foto de reserva do topo: se o navegador desenha WebGL (e não pede menos movimento), marca data-nb-wait no <html>
// antes da primeira pintura e o CSS esconde a foto, que só serviria de tapa-buraco até o notebook 3D carregar
// (ela aparecia e sumia: parecia uma travada). O notebook tira a marca ao desenhar ou se falhar; o temporizador, em 8 s.
// Recarregar (F5) volta sempre ao início da página: o navegador não restaura a rolagem antiga
// (com #âncora no endereço, o navegador segue para a âncora normalmente).
// data-intro="on" antes da primeira pintura: o CSS mostra a cortina e trava a rolagem.
// Se o JavaScript falhar, o temporizador libera a página depois de 7 s.
// Clique ou tecla pulam a abertura desde o primeiro instante, mesmo antes do React carregar (antes o clique
// não fazia nada até o JavaScript do site chegar). Depois que site-intro.js monta, ele cuida do pulo.
export const introScript = `(function(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var c=document.createElement("canvas"),g=c.getContext("webgl2")||c.getContext("webgl");if(!g)return;var x=g.getExtension("WEBGL_lose_context");x&&x.loseContext();var d=document.documentElement;d.setAttribute("data-nb-wait","");setTimeout(function(){d.removeAttribute("data-nb-wait")},8000)}catch(e){}})();(function(){try{if("scrollRestoration" in history&&!location.hash){history.scrollRestoration="manual";window.scrollTo(0,0);addEventListener("load",function(){window.scrollTo({top:0,behavior:"instant"})})}}catch(e){}})();(function(){try{var d=document.documentElement,f=/[?&]intro\\b/.test(location.search),n=performance.getEntriesByType("navigation")[0],r=n&&n.type==="reload";if(!f&&(matchMedia("(prefers-reduced-motion: reduce)").matches||(!r&&sessionStorage.getItem("${INTRO_KEY}"))))return;d.setAttribute("data-intro","on");setTimeout(function(){d.removeAttribute("data-intro")},7000);var k=function(e){if(window.__introMounted||d.getAttribute("data-intro")!=="on")return;if(e.type==="keydown"&&/^(Shift|Control|Alt|Meta)$/.test(e.key))return;d.removeAttribute("data-intro");try{sessionStorage.setItem("${INTRO_KEY}","1")}catch(e){}};addEventListener("pointerdown",k,true);addEventListener("keydown",k,true)}catch(e){}})()`;

// As animações de entrada das páginas usam isto para começar quando a cortina sobe.
// Sem abertura, chama cb na hora. Devolve uma função que cancela a espera.
export function onIntroReveal(cb) {
  if (document.documentElement.getAttribute("data-intro") !== "on") {
    cb();
    return () => {};
  }
  window.addEventListener(INTRO_EVENT, cb, { once: true });
  return () => window.removeEventListener(INTRO_EVENT, cb);
}
