/* menu gabungan penjual: hanya pindah link */
(()=>{const A='https://admin.pranproject.my.id',S='https://store.pranproject.my.id';
const baris=(daftar,gaya,gayaLink)=>{const n=document.createElement('nav');n.style.cssText=gaya;
 for(const[t,u]of daftar){const a=document.createElement('a');a.textContent=t;a.href=u;a.style.cssText='flex:none;border:1px solid #8886;border-radius:8px;text-decoration:none;color:inherit;'+gayaLink;n.append(a)}return n};
document.body.prepend(baris([['Master',A+'/'],['Tema',A+'/#tema'],['Iklan',A+'/iklan.html'],['Toko Penjual',S+'/penjual'],['Finance',S+'/keuangan'],['Statistik',S+'/analitik']],
 'display:flex;gap:6px;overflow-x:auto;padding:8px;margin-bottom:8px','padding:8px 12px;font-size:14px'));
document.body.append(baris([['Deskripsi','https://pranproject.my.id/'],['Admin deskripsi','https://pranproject.my.id/deskripsi-admin.html'],['Admin poroskaki','https://poroskaki.pranproject.my.id/admin.html']],
 'display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:16px 8px','padding:4px 8px;font-size:11px;opacity:.7'))})();
