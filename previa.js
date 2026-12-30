(()=>{const poner=()=>{if(document.getElementById('previa'))return;
const c=document.createElement('aside');c.id='previa';c.setAttribute('aria-label','Aviso');c.textContent='Vista previa';
c.style.cssText='display:'+(innerWidth<1024?'none':'block')+';position:fixed;right:0;top:50%;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;z-index:2147483000;pointer-events:none;padding:10px 3px;border-radius:0 6px 6px 0;background:#fff;color:#14161f;font:600 11px/1.2 system-ui,sans-serif;letter-spacing:.02em';
document.body.append(c);addEventListener('resize',()=>{c.style.display=innerWidth<1024?'none':'block'});
// En teléfonos y tabletas el cartel del costado estorbaba: el aviso va escrito al final de la página y en el título de la pestaña.
const p=document.createElement('p');p.id='previa-pie';p.textContent='Vista previa: no es la publicación oficial.';p.style.cssText='margin:0;padding:14px 20px 28px;color:#c9c6bf;font:400 14px/1.4 system-ui,sans-serif;text-align:center';(document.querySelector('footer')??document.body).append(p);
if(!document.title.startsWith('Vista previa'))document.title='Vista previa: '+document.title};
const luego=()=>setTimeout(poner,300);document.readyState==='complete'?luego():addEventListener('load',luego)})();
