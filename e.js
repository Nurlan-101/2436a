(()=>{
const E=[['İngilis dilində işgüzar və akademik kommunikasiya-1','2027-01-06','şifahi','Səmədova Dürdanə Adil qızı'],
['Fizikanın əsasları','2027-01-11','şifahi','Ağayeva Sevda Xasay qızı'],
['Riyaziyyat-1','2027-01-15','şifahi','Məmmədhəsənov Elxan Hüseynqulu oğlu'],
['Mühəndis qrafikası','2027-01-19','test','Rəhimova Səidə Məmməd qızı'],
['Ümumi kimya-1','2027-01-25','şifahi','Ömərova Gülnarə Camal qızı'],
['Azərbaycan dilində işgüzar və akademik kommunikasiya','2027-01-29','test','Hacıyev Taleh Elton oğlu']];
const n=new Date(),today=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate());
const s=document.createElement('section');
s.innerHTML='<h2>İmtahan sayğacı</h2>'+E.map(([name,d,type,teacher])=>{
const left=(Date.parse(d)-today)/864e5;
const text=left>0?left+' gün qaldı':left==0?'Bu gün! Uğurlar 🍀':'Bitdi ✅';
return `<div style="background:var(--card);border:2px solid #2fae74;border-radius:16px;padding:14px;margin:12px auto;max-width:520px"><b>${name}</b><br>👤 ${teacher}<br>${d.split('-').reverse().join('.')}, ${type}<br><b style="font-size:1.6rem;color:#ffb400">${text}</b></div>`}).join('');
document.querySelector('header').after(s);
})();
