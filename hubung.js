/* sambungan ke toko: antrian pembeli, kirim demo & iklan */
(()=>{// Susunan teks mengikuti "Tempel data pembeli" di panel undangan
const satu=v=>String(v??"").replace(/\s*\n\s*/g," ").trim();
const tgl=v=>String(v??"").split("-").reverse().join("-");
function teksPanel(f){const d=f.isi||{},ada=k=>f.fitur.includes(k),ya=k=>ada(k)?"Ya":"Tidak";
  const b=(l,v)=>`${l}: ${v}`;
  return ["== WAJIB ==",b("Nama panggilan (contoh Budi & Sinta)",satu(d.nama)),b("Nama lengkap mempelai 1",satu(d.m1)),b("Orang tua mempelai 1",satu(d.ortu1)),b("Nama lengkap mempelai 2",satu(d.m2)),b("Orang tua mempelai 2",satu(d.ortu2)),b("Tanggal (contoh 23-12-2026)",tgl(d.tanggal)),b("Jam (contoh Akad 10.00, resepsi 12.00)",satu(d.jam)),b("Nama tempat",satu(d.tempat)),b("Alamat",satu(d.alamat)),b("Link Google Maps",satu(d.peta)),
  "== BOLEH DIKOSONGKAN ==",b("Instagram mempelai 1",satu(d.ig1)),b("Instagram mempelai 2",satu(d.ig2)),b("Nama bank",satu(d.bank)),b("Nomor rekening",satu(d.norek)),b("Atas nama",satu(d.an)),b("Teks dress code (contoh: sage, krem)",satu(d.dress)),b("Kisah cinta (contoh: 2020, Bertemu, di kampus)",String(d.cerita??"").trim()),
  "== FITUR (jawab Ya / Tidak) ==",b("Tampilkan kisah cinta",ya("cerita")),b("Tampilkan dress code",ya("dress")),b("Video di sampul",d.video?"Ya":"Tidak"),b("Video di isi undangan",ya("teaser")),b("Galeri foto dari tamu",ya("galtamu")),
  "== ISI MANUAL ==",b("Jenis acara",satu(d.jenis)),...(d.sub?[b("Nama subdomain",satu(d.sub))]:[]),...[2,3,4,5].filter(i=>ada("amplop")&&(d["bank"+i]||d["norek"+i]||d["an"+i])).map(i=>b("Amplop "+i,[d["bank"+i],d["norek"+i],d["an"+i]].map(satu).join(" | "))),...(ada("rundown")?[b("Rundown",String(d.rundown??"").trim())]:[]),...(ada("live")?[b("Siaran langsung",satu(d.live))]:[]),...(f.fitur.some(k=>k.startsWith("x:"))?[b("Fitur tambahan",f.fitur.filter(k=>k.startsWith("x:")).map(k=>k.slice(2)).join(", "))]:[]),b("Catatan",String(d.catatan??"").trim())].join("\n")}
function berkas(f){const d=f.isi||{};
  return [["Foto sampul",d.cover],["Foto mempelai 1",d.foto1],["Foto mempelai 2",d.foto2],...String(d.galeri||"").split("\n").map((u,i)=>["Foto galeri "+(i+1),u]),["Musik",d.musik],["Video sampul",d.video],["Video teaser",d.video_isi],["Gambar QRIS",d.qris],...[2,3,4,5].map(i=>["Gambar QRIS "+i,d["qris"+i]])].filter(([,u])=>String(u||"").startsWith("https://res.cloudinary.com/"))}

const CFG={
  apiKey: "AIzaSyAY8FR4WsOherJ4Mpty-UBtzL-4MRH-9Og",
  authDomain: "tokodigital-cb086.firebaseapp.com",
  projectId: "tokodigital-cb086",
  storageBucket: "tokodigital-cb086.firebasestorage.app",
  messagingSenderId: "666118532334",
  appId: "1:666118532334:web:019bc51d593051ee7557ff"
};

const app=firebase.initializeApp(CFG,'toko'),db=app.firestore(),auth=app.auth();
const el=(t,p={},...a)=>{const e=Object.assign(document.createElement(t),p);e.append(...a);return e};
const tb=(t,f)=>el('button',{type:'button',className:'ghost',textContent:t,onclick:f});
function jendela(judul){const d=el('dialog',{style:'width:min(92vw,480px);max-height:85vh;overflow:auto;border-radius:12px;padding:14px'},el('h3',{textContent:judul})),isi=el('div');d.append(isi,tb('Tutup',()=>d.close()));d.onclose=()=>d.remove();document.body.append(d);d.showModal();return isi}
const siap=new Promise(r=>{const x=auth.onAuthStateChanged(u=>{x();r(u)})});
async function masuk(){await siap;if(auth.currentUser)return;
 await new Promise(ok=>{const b=jendela('Login akun penjual TOKO'),e=el('input',{type:'email',placeholder:'Email'}),p=el('input',{type:'password',placeholder:'Password'});
 b.append(e,p,tb('Masuk',async()=>{try{await auth.signInWithEmailAndPassword(e.value.trim(),p.value);b.parentNode.close();ok()}catch{alert('Gagal masuk')}}))})}
const coba=f=>async()=>{try{await masuk();await f()}catch(e){alert('Gagal: '+e.message)}};
const ambilSet=()=>{try{return JSON.parse(localStorage.antri_ok||'[]')}catch{return[]}};
function isiForm(f){const d=f.isi||{},i=f.rev&&typeof D!=='undefined'?D.findIndex(x=>x.nama===d.nama):-1;
 if(i>=0)window.open_(i);else{if(f.rev&&!confirm('Undangan lama tidak ditemukan. Buat baru?'))return;$('add').click()}
 const set=(k,v)=>{const e=$('f_'+k);if(!e||!v)return;if(e.type==='checkbox')e.checked=true;else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))};
 set('jenis',d.jenis);$('dpT').value=teksPanel(f).split('== ISI MANUAL ==')[0];$('dpI').click();
 ['cover','foto1','foto2','galeri','musik','video','video_isi','qris','live','rundown'].forEach(k=>set(k,d[k]));
 set('video_on',d.video);set('video_isi_on',d.video_isi);
 const r=[1,2,3,4,5].map(i=>i>1?i:'').filter(i=>d['bank'+i]||d['norek'+i]).map(i=>[d['bank'+i],d['norek'+i],d['an'+i]].map(v=>v||'').join('|'));set('rekening',r.join('\n'));
 const sisa=[d.catatan&&'Catatan: '+d.catatan,...[2,3,4,5].map(i=>d['qris'+i]&&'QRIS '+i+': '+d['qris'+i])].filter(Boolean);if(sisa.length)alert(sisa.join('\n'))}
async function antrian(){const isi=jendela('Antrian Pembeli');isi.textContent='Memuat...';
 const s=await db.collection('formulir').get(),ok=ambilSet();
 const L=await Promise.all(s.docs.map(async x=>{const o=(await db.collection('orders').doc(x.id).get()).data();let f;try{f=JSON.parse(x.data().data)}catch{}return{id:x.id,tgl:x.data().tgl,st:o&&o.status,f}}));
 isi.textContent='';
 const A=L.filter(x=>x.f&&x.st&&x.st!=='batal'&&(x.f.rev||x.st!=='selesai')&&!ok.includes(x.f.rev?x.id+':'+x.f.rev:x.id)).sort((a,b)=>String(a.tgl).localeCompare(String(b.tgl)));
 if(!A.length)isi.textContent='Antrian kosong.';
 A.forEach(x=>{const k=el('div',{className:'card'},el('b',{textContent:x.f.isi.nama||x.id}),el('p',{textContent:(x.f.rev?'REVISI ke-'+x.f.rev+' · ':'Baru · ')+x.tgl+' · '+x.st+' · '+x.f.paket}));
  k.append(tb('Isi ke form',()=>{isi.parentNode.close();isiForm(x.f)}),tb('Sudah dikerjakan',()=>{localStorage.antri_ok=JSON.stringify([...ambilSet(),x.f.rev?x.id+':'+x.f.rev:x.id]);k.remove()}));isi.append(k)})}
async function pilihProduk(judul,pakai,denganVar){const isi=jendela(judul);isi.textContent='Memuat...';
 const s=await db.collection('products').get();isi.textContent='';
 s.docs.forEach(x=>{const p=x.data(),V=denganVar&&p.variasi&&p.variasi.length?p.variasi.map((v,i)=>[p.nama+' - '+v.n,i]):[[p.nama,-1]];
  V.forEach(([n,i])=>isi.append(tb(n,coba(async()=>{isi.textContent='Mengirim...';await pakai(x.ref,i);isi.textContent='Terkirim ke toko.'}))))})}
const demo=url=>coba(()=>pilihProduk('Demo untuk produk mana?',async(ref,i)=>{const p=(await ref.get()).data();
 if(i>=0){p.variasi[i].demo=url;await ref.update({variasi:p.variasi})}else await ref.update({demo:[p.demo,'Demo | '+url].filter(Boolean).join('\n')})},true))();
const iklan=(blob,nama)=>coba(()=>pilihProduk('Iklan untuk produk mana?',async ref=>{const t=(await db.collection('settings').doc('toko').get()).data()||{};
 const b=new FormData();b.append('file',blob,nama);b.append('upload_preset',t.preset);
 const h=await(await fetch('https://api.cloudinary.com/v1_1/'+t.cloud+'/auto/upload',{method:'POST',body:b})).json();
 if(!h.secure_url)throw new Error('unggah ke Cloudinary gagal');
 await ref.update({media:firebase.firestore.FieldValue.arrayUnion(h.secure_url)})}))();
window.HUB={demo};
const $=id=>document.getElementById(id);
if($('add'))$('add').before(tb('Antrian Pembeli',coba(antrian)));
if($('dCp'))$('dCp').after(tb('Kirim ke Toko',()=>demo($('dLink').textContent)));
if($('unduh'))$('unduhv').after(tb('Kirim ke Toko',async()=>{const v=$('unduhv');
 if(!v.hidden)iklan(await(await fetch(v.href)).blob(),v.download);
 else if($('unduh').textContent==='Unduh JPG'&&!$('unduh').disabled)$('c').toBlob(b=>iklan(b,'iklan.jpg'),'image/jpeg',.92);
 else alert('Buat iklannya dulu')}));
function keTema(){if(location.hash!=='#tema')return;let n=0;const t=setInterval(()=>{const b=[...document.querySelectorAll('#tabs button')].find(b=>/tema/i.test(b.textContent));if(b&&!$('tabs').classList.contains('hide')){b.click();clearInterval(t)}else if(++n>40)clearInterval(t)},500)}
addEventListener('hashchange',keTema);keTema();
})();
