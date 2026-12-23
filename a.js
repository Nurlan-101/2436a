const API='https://api.github.com/repos/Nurlan-101/2436a/contents/';
const $=id=>document.getElementById(id);
let L=[];
async function api(path,method='GET',body){
const r=await fetch(API+path,{method,cache:'no-store',headers:{Authorization:'Bearer '+$('key').value.trim()},body:body&&JSON.stringify(body)});
if(r.status==404&&method=='GET')return null;
if(!r.ok)throw new Error(r.status);
return r.json()}
async function load(){const f=await api('list.json');L=f?JSON.parse(atob(f.content)):[];show()}
async function save(change){const f=await api('list.json');L=change(f?JSON.parse(atob(f.content)):[]);
await api('list.json','PUT',{message:'qalereya',content:btoa(JSON.stringify(L)),sha:f?.sha});show()}
function show(){$('list').textContent='';L.forEach(n=>{const d=document.createElement('div');
d.innerHTML=`<img src="img/${n}" alt=""><button>Sil</button>`;
d.querySelector('button').onclick=()=>run(async()=>{if(!d.dataset.ok){d.dataset.ok=1;d.querySelector('button').textContent='Əminsiniz? Sil';return}
await save(l=>l.filter(x=>x!=n));const f=await api('img/'+n);if(f)await api('img/'+n,'DELETE',{message:'sil',sha:f.sha})});
$('list').append(d)})}
async function run(job){try{await job()}catch(e){alert('Xəta: '+e.message)}}
async function small(file){const b=await createImageBitmap(file),k=Math.min(1,1200/Math.max(b.width,b.height)),c=document.createElement('canvas');
c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);
return c.toDataURL('image/jpeg',.8).split(',')[1]}
$('in').onclick=()=>run(async()=>{await api('index.html');await load();$('panel').hidden=false});
$('files').onchange=()=>run(async()=>{let i=0;for(const file of $('files').files){$('msg').textContent='Yüklənir...';
const n=Date.now()+'-'+(i++)+'.jpg';
await api('img/'+n,'PUT',{message:'sekil',content:await small(file)});await save(l=>[...l,n])}
$('msg').textContent='Hazırdır. Saytda 1-2 dəqiqəyə görünəcək.';$('files').value=''});
