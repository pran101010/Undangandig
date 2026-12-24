// Menu Eksklusif di halaman pemilik acara
(async()=>{
if(!CLOUD)return;
const ref=FB.db.collection('undangan').doc(U);
let D;try{const u=await ref.get();if(!((u.data()||{}).inv||{}).eks)return;await masuk();D=(await ref.collection('eksAdmin').doc('data').get()).data()||{}}catch(e){console.error(e);return}
D.teman=D.teman||[];D.acara=D.acara||{};let lama=D.teman.map(t=>t.id).filter(Boolean),H={};
const box=document.createElement('details');box.style.cssText='margin:12px 0;padding:14px;border:2px solid #b8933f;border-radius:14px';
const el=(t,x,p=box)=>{const e=document.createElement(t);if(x)e.textContent=x;p.appendChild(e);return e};
const kolom=(label,o,k,tag='input',ph='',p=box)=>{const l=el('label',label,p);l.style.cssText='display:block;margin-top:10px';const i=el(tag,'',l);i.style.cssText='width:100%;box-sizing:border-box';i.value=o[k]||'';i.placeholder=ph;if(tag==='textarea')i.rows=4;i.oninput=()=>o[k]=i.value;return i};
el('summary','Eksklusif teman dekat').style.fontWeight='700';
kolom('Dress code',D,'dress','textarea');kolom('Rundown hari H (urutan acara teman)',D,'rundown','textarea','06.00 Kumpul di rumah\n08.00 Dampingi akad');
el('h3','Acara khusus');[['Nama acara','nama'],['Hari dan jam','waktu'],['Tempat','tempat'],['Link Google Maps','peta']].forEach(([l,k])=>kolom(l,D.acara,k));
el('h3','Teman, tugas, dan PIN');const daftar=el('div');
const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',pinBaru=()=>Array.from(crypto.getRandomValues(new Uint32Array(6)),n=>A[n%A.length]).join('');
const link=n=>{const x=encodeURIComponent(n).replace(/%20/g,'+');return location.hostname.endsWith('pranproject.my.id')?'https://'+U+'.pranproject.my.id/eksklusif/'+x:location.origin+'/eksklusif.html?u='+U+'&to='+x};
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
function gambar(){daftar.textContent='';D.teman.forEach((t,i)=>{const r=el('div','',daftar);r.style.cssText='border-bottom:1px solid #8886;padding:10px 0';
 el('b',t.n,r);el('div','PIN '+t.pin+(t.id in H?' · '+(H[t.id]?'Hadir':'Tidak hadir'):''),r);kolom('Tugas',t,'tugas','input','mis. pegang cincin',r);
 el('button','Kirim WA',r).onclick=()=>{if(!t.id)return alert('Tekan Simpan eksklusif dulu.');window.open('https://wa.me/?text='+encodeURIComponent('Hai '+t.n+', ini undangan khusus untukmu:\n'+link(t.n)+'\nPIN: '+t.pin))};
 el('button','Hapus',r).onclick=()=>{if(confirm('Hapus '+t.n+'?')){D.teman.splice(i,1);gambar()}}})}
const baru=el('input');baru.placeholder='Nama teman';
el('button','Tambah teman').onclick=()=>{const n=baru.value.replace(/[\/|?#]/g,' ').trim().slice(0,40);if(!n)return;if(D.teman.some(t=>t.n.toLowerCase()===n.toLowerCase()))return alert('Nama sudah ada.');D.teman.push({n,pin:pinBaru(),tugas:''});baru.value='';gambar()};
const simpan=el('button','Simpan eksklusif');simpan.style.cssText='display:block;width:100%;margin-top:14px;font-weight:700';const info=el('p');
simpan.onclick=async()=>{simpan.disabled=true;info.textContent='Menyimpan...';
 try{await masuk();const b=FB.db.batch();
  for(const t of D.teman){t.id=await hash(U+'|'+t.n.toLowerCase()+'|'+t.pin);b.set(ref.collection('eks').doc(t.id),{nama:t.n,tugas:t.tugas||'',dress:D.dress||'',rundown:D.rundown||'',acara:D.acara})}
  const kini=D.teman.map(t=>t.id);lama.filter(id=>!kini.includes(id)).forEach(id=>b.delete(ref.collection('eks').doc(id)));
  b.set(ref.collection('eksAdmin').doc('data'),D);await b.commit();lama=kini;info.textContent='Tersimpan.'}
 catch(e){info.textContent='Gagal menyimpan: '+(e.code||e.message)}simpan.disabled=false};
(document.getElementById('vT')||document.body).before(box);gambar();
ref.collection('eksHadir').onSnapshot(z=>{H={};z.docs.forEach(d=>H[d.id]=d.data().h);gambar()},()=>{});
})();
