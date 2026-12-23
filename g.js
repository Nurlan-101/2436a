(async()=>{
let L=[];try{L=await(await fetch('list.json?t='+Date.now())).json()}catch(e){}
const el=(t,css,p)=>{const e=document.createElement(t);e.style.cssText=css||'';if(p)p.append(e);return e};
const grid=document.getElementById('grid');
if(grid){if(!L.length)grid.textContent='Hələ şəkil yoxdur.';
L.forEach(n=>{const a=el('a','',grid);a.href='img/'+n;el('img','width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px',a).src='img/'+n});return}
const top=document.getElementById('top');
const link=el('a','display:inline-block;position:relative;margin-bottom:20px;padding:10px 22px;border-radius:30px;background:#ffb400;color:#0a2540;font-weight:600;text-decoration:none');
link.href='qalereya.html';link.textContent='📸 Qalereya';top.prepend(link);
if(!L.length)return;
const img=el('img','display:block;width:min(100%,520px);aspect-ratio:4/3;object-fit:cover;margin:0 auto 20px;border-radius:20px;position:relative');
top.prepend(img);let i=0;img.src='img/'+L[0];
setInterval(()=>{i=(i+1)%L.length;img.animate([{transform:'rotateY(0)'},{transform:'rotateY(90deg)'},{transform:'rotateY(0)'}],800);setTimeout(()=>img.src='img/'+L[i],400)},3000);
})();
