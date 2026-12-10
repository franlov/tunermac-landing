/* TunerMac cookie consent banner — self-contained, ES/EN, localStorage only */
(function(){
"use strict";
var KEY="tunermac-consent";
if(localStorage.getItem(KEY))return;
var es=(document.documentElement.lang||"es").toLowerCase().indexOf("es")===0;
var txt=es?"Usamos solo almacenamiento local para recordar tus preferencias en este sitio. Sin analítica ni rastreo.":"We only use local storage to remember your preferences on this site. No analytics or tracking.";
var more=es?"Política de cookies":"Cookies policy";
var moreHref=es?"/cookies.html":"/en/cookies.html";
var okLbl=es?"Aceptar":"Accept";
var noLbl=es?"Rechazar":"Reject";
var bar=document.createElement("div");
bar.setAttribute("role","dialog");bar.setAttribute("aria-live","polite");bar.setAttribute("aria-label",es?"Aviso de cookies":"Cookies notice");
bar.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:9999;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center;background:#14171c;color:#e8eaed;border-top:1px solid #232830;padding:14px 18px;font:14px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
var p=document.createElement("span");p.style.cssText="max-width:560px;color:#9aa3ad";p.textContent=txt;
var a=document.createElement("a");a.href=moreHref;a.style.cssText="color:#4da3ff;text-decoration:underline";a.textContent=more;
var bOk=document.createElement("button");bOk.textContent=okLbl;bOk.style.cssText="background:#4da3ff;border:0;color:#08131c;font-weight:700;padding:8px 18px;border-radius:8px;cursor:pointer";
var bNo=document.createElement("button");bNo.textContent=noLbl;bNo.style.cssText="background:transparent;border:1px solid #232830;color:#e8eaed;padding:8px 18px;border-radius:8px;cursor:pointer";
function close(v){try{localStorage.setItem(KEY,v)}catch(e){}bar.remove()}
bOk.addEventListener("click",function(){close("accepted")});
bNo.addEventListener("click",function(){close("rejected")});
bar.appendChild(p);bar.appendChild(a);bar.appendChild(bOk);bar.appendChild(bNo);
document.body.appendChild(bar);
})();
