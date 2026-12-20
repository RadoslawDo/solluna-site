/* Galeria "doba na tarczy": wczytuje tylko wybrane wideo, dopiero gdy sekcja pojawi się na ekranie */
(function(){
var v=document.getElementById("dobaV");if(!v)return;
var tabs=[].slice.call(document.querySelectorAll(".doba [role=tab]"));
var cur=tabs[0].dataset.v,loaded="",visible=false;
var webm=!!v.canPlayType&&v.canPlayType('video/webm; codecs="vp9"')!=="";
var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
function load(){if(loaded===cur)return;loaded=cur;v.src="/img/doba/"+cur+(webm?".webm":".mp4");v.load();if(!still)v.play().catch(function(){})}
function pick(b){cur=b.dataset.v;tabs.forEach(function(t){t.setAttribute("aria-selected",t===b?"true":"false")});
 v.poster="/img/doba/"+cur+".webp";v.setAttribute("aria-label",b.dataset.alt);loaded="";if(visible)load()}
tabs.forEach(function(b){b.addEventListener("click",function(){pick(b);visible=true;load()})});
v.addEventListener("click",function(){if(!v.src){visible=true;load();return}v.paused?v.play():v.pause()});
if("IntersectionObserver" in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){visible=true;load();if(!still)o.disconnect()}},{rootMargin:"150px"}).observe(v)}else{visible=true;load()}
})();
