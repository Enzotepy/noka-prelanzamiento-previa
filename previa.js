(()=>{const poner=()=>{if(document.getElementById('previa'))return;
const c=document.createElement('aside');c.id='previa';c.setAttribute('aria-label','Aviso');c.textContent='Vista previa sin aprobar';
c.style.cssText='position:fixed;right:0;top:50%;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;z-index:2147483000;pointer-events:none;padding:10px 3px;border-radius:0 6px 6px 0;background:#fff;color:#14161f;font:600 11px/1.2 system-ui,sans-serif;letter-spacing:.02em';
document.body.append(c)};
const luego=()=>setTimeout(poner,300);document.readyState==='complete'?luego():addEventListener('load',luego)})();
