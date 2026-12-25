const file=k=>k=='beranda'?'/':'/'+k
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
const menu=[['beranda','Beranda'],['Laporan',[['lapor','🚩','Lapor judol','Kirim tautan atau bukti'],['lacak','🔎','Lacak aduan','Cek status tiketmu']]],['Belajar',[['edukasi','📘','Edukasi','Kenali, tonton, simulasi'],['berita','📰','Berita','Kabar terbaru judol']]],['bantuan','Bantuan'],['Lainnya',[['tentang','💬','Tentang & FAQ','Jawaban singkat'],['aksesibilitas','♿','Aksesibilitas','Ukuran huruf dan warna']]]]
const navHTML=menu.map(([k,v])=>typeof v=='string'?`<a href="${file(k)}" data-k="${k}">${v}</a>`:`<div class="dd"><button aria-expanded="false">${k}<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></button><div class="sub">${v.map(([h,i,t,d])=>`<a href="${file(h)}" data-k="${h}"><i>${i}</i><span><b>${t}</b><small>${d}</small></span></a>`).join('')}</div></div>`).join('')
document.body.innerHTML=`<header><a class="logo" href="/"><img src="/assets/logo.svg" alt="">Judol Hunter</a><button id="menu" aria-label="Menu" aria-expanded="false">☰</button><nav>${navHTML}</nav></header><main id="app" tabindex="-1"></main><div id="toast" role="status"></div><footer><b>Judol Hunter</b><span>Lapor, lacak, dan kenali judi online</span></footer><div class="dock">${[['beranda','🏠','Beranda'],['lapor','🚩','Lapor'],['lacak','🔎','Lacak'],['edukasi','📘','Edukasi']].map(([h,i,t])=>`<a href="${file(h)}"><span>${i}</span>${t}</a>`).join('')}</div>`
const $=s=>document.querySelector(s)
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}}
const draft={step:1,dir:1,type:'',url:sessionStorage.getItem('url')||'',files:[],anon:true,ticket:''}
const card=(t,d,h)=>h?`<a class="card" href="${file(h)}"><h3>${t}</h3><p>${d}</p></a>`:`<div class="card"><h3>${t}</h3><p>${d}</p></div>`
const grid=a=>`<div class="grid">${a.map(x=>card(...x)).join('')}</div>`
const page=(t,s,b)=>`<div class="wrap"><h1>${t}</h1><p>${s}</p><br>${b}</div>`
const signs=[['Janji pasti menang','Ajakan “gacor” atau untung besar.'],['Diminta deposit','Setor uang dulu sebelum bermain.'],['Tautan menyamar','Pop-up atau pengalihan situs.']]
const names=['Diterima','Diverifikasi','Diteruskan','Selesai']
const stages=n=>`<div class="grid">${names.map((s,i)=>`<div class="card stage ${i<n?'ok':i==n?'run':''}"><b>${i<n?'✓':i==n?'⏳':'○'} ${s}</b><p>${i<n?'Selesai':i==n?'Sedang diproses':'Menunggu'}</p></div>`).join('')}</div>`

const views={}
const newsCard=n=>`<a class="card news" data-c="${n[4]}" href="${n[5]}" target="_blank" rel="noopener"><h3>${n[0]}</h3><p>${n[1]}</p><small>${n[2]}, ${n[3]}</small></a>`
const prefs=store.get('prefs',{size:'16px',hc:'',cb:''})
const apply=()=>{document.documentElement.style.fontSize=prefs.size;document.body.className=`${prefs.hc} ${prefs.cb}`}
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='show';setTimeout(()=>t.className='',1800)}
function count(){document.querySelectorAll('[data-n]').forEach(el=>{const{n,a,b}=el.dataset,s=performance.now(),dec=n.split('.')[1].length
const f=t=>{const p=Math.max(0,Math.min((t-s)/900,1));el.textContent=a+(n*(1-(1-p)**3)).toFixed(dec).replace('.',',')+b;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
function render(){const k=document.body.dataset.page
$('#app').innerHTML=`<div class="view">${views[k]()}</div>`
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.dataset.k==k))
document.querySelectorAll('.dd').forEach(d=>d.classList.toggle('has',!!d.querySelector('.on')))
document.title='Judol Hunter: '+k[0].toUpperCase()+k.slice(1)
document.querySelectorAll('.dock a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==file(k)));count();reveal()}
const acts={
quick:()=>{Object.assign(draft,{step:1,url:$('#quick').value.trim()});sessionStorage.setItem('url',draft.url);go('lapor')},
type:b=>{draft.type=b.dataset.v;document.querySelectorAll('.pick').forEach(p=>{p.classList.toggle('on',p==b);p.setAttribute('aria-pressed',p==b)});$('#err').textContent=''},
back:()=>{draft.dir=-1;draft.step--;render()},
go:b=>{draft.dir=-1;draft.step=+b.dataset.v;render()},
drop:b=>{URL.revokeObjectURL(draft.files.splice(+b.dataset.v,1)[0].src);$('#thumbs').innerHTML=thumbs()},
next:()=>{const d=draft,fail=m=>{$('#err').textContent=m;$('.right,.left').animate({translate:['0','-10px','10px','-6px','0']},350)}
if(d.step==1&&!d.type)return fail('Pilih satu jenis dulu.')
if(d.step==2){d.url=$('#url').value.trim()
if(!d.url)return fail('Isian ini wajib.')
if(d.type=='Situs web'&&!/^https?:\/\/\S+\.\S+/.test(d.url))return fail('Tautan belum lengkap. Contoh: https://contoh-situs.com')}
if(d.step==3){const c=()=>Math.random().toString(36).slice(2,6).toUpperCase().padEnd(4,'X');d.ticket=`JH-${c()}-${c()}`;sessionStorage.removeItem('url');store.set('tickets',[...store.get('tickets',[]),d.ticket])}
d.dir=1;d.step++;render();scrollTo({top:0,behavior:'smooth'})},
copy:()=>navigator.clipboard?.writeText(draft.ticket).then(()=>toast('Nomor disalin'),()=>toast('Gagal menyalin')),
find:()=>{const t=$('#tk').value.trim().toUpperCase(),demo=t=='JH-7K3Q-92MD',found=demo||store.get('tickets',[]).includes(t)
$('#res').innerHTML=`<div class="view"><br>${found?`<h3>Status: ${demo?'Dalam verifikasi':'Diterima'}</h3><br>${stages(1)}`:'<p class="err">Tiket tidak ada. Gunakan format JH-XXXX-XXXX.</p>'}</div>`},
tab:b=>{const i=+b.dataset.v;$('#tab').innerHTML=`<div class="view">${grid([signs,[['Keuangan','Uang habis dan utang menumpuk.'],['Keluarga','Kepercayaan dan hubungan terganggu.'],['Data pribadi','Rekening dan identitas bisa disalahgunakan.']],[['Jangan coba-coba','Hindari mendaftar atau deposit.'],['Blokir dan lapor','Laporkan tautan yang kamu temui.'],['Ajak bicara','Ceritakan ke orang tepercaya.']]][i])}</div>`},
set:b=>{prefs[b.dataset.k]=b.dataset.v;store.set('prefs',prefs);apply();toast('Pengaturan disimpan')}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)acts[b.dataset.act](b)
const t=e.target.closest('.dd>button'),open=e.target.id=='menu'&&!$('nav').classList.contains('open')
document.querySelectorAll('.dd>button').forEach(x=>x.setAttribute('aria-expanded',x==t&&x.getAttribute('aria-expanded')!='true'))
if(!t){$('nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}})
document.addEventListener('change',e=>{if(e.target.id=='anon')draft.anon=e.target.checked
if(e.target.id=='file')addFiles(e.target.files)})
const thumbs=()=>draft.files.map((f,i)=>`<figure><img src="${f.src}" alt=""><figcaption>${esc(f.name)}</figcaption><button data-act="drop" data-v="${i}" aria-label="Hapus gambar">×</button></figure>`).join('')
function addFiles(list){const all=[...list],ok=all.filter(f=>f.size<=5e6&&/png|jpeg/.test(f.type)).slice(0,3-draft.files.length);draft.files.push(...ok.map(f=>({name:f.name,src:URL.createObjectURL(f)})));$('#thumbs').innerHTML=thumbs();if(ok.length<all.length)toast('Sebagian berkas ditolak')}
document.addEventListener('input',e=>{if(e.target.id=='url'){draft.url=e.target.value;$('#err').textContent=''}})
;['dragover','dragleave','drop'].forEach(n=>document.addEventListener(n,e=>{e.preventDefault();const z=e.target.closest?.('.drop');if(!z)return;z.classList.toggle('over',n=='dragover');if(n=='drop')addFiles(e.dataTransfer.files)}))
const seen=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{seen.unobserve(e.target);e.target.style.opacity='';if(!matchMedia('(prefers-reduced-motion:reduce)').matches)e.target.animate({opacity:[0,1],translate:['0 24px','0 0']},{duration:500,delay:i*70,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'})}))
function reveal(){if(document.body.dataset.page=='lapor')return;document.querySelectorAll('main .card').forEach(c=>{c.style.opacity=0;seen.observe(c)})}
const route=()=>{const k=location.pathname.replace(/^\/|\.html$|\/$/g,'');return views[k]?k:'beranda'}
function show(){const swap=()=>{document.body.dataset.page=route();render();scrollTo({top:0,behavior:'instant'})};document.startViewTransition&&!calm()?document.startViewTransition(swap):swap()}
function go(k,hash=''){if(draft.step==4)Object.assign(draft,{step:1,type:'',url:'',files:[]});history.pushState(null,'',file(k)+hash);show()}
addEventListener('popstate',show)
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();const u=new URL(a.href);go(u.pathname.slice(1)||'beranda',u.hash)})
document.addEventListener('keydown',e=>{if(e.key=='Escape')document.querySelectorAll('.dd>button').forEach(x=>x.setAttribute('aria-expanded',false))})
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn');if(!b||calm())return;const r=b.getBoundingClientRect(),i=document.createElement('em');i.className='ripple';i.style.left=e.clientX-r.left+'px';i.style.top=e.clientY-r.top+'px';b.append(i);setTimeout(()=>i.remove(),600)})
addEventListener('scroll',()=>{const h=document.documentElement,m=h.scrollHeight-h.clientHeight;$('header').style.setProperty('--s',m?h.scrollTop/m:0);$('header').classList.toggle('up',h.scrollTop>8)},{passive:true})
addEventListener('DOMContentLoaded',()=>{apply();document.body.dataset.page=route();render()})
function sim(n){let x=100;const p=[];for(let i=0;i<=40;i++){p.push(`${i*10},${110-x}`);x*=Math.pow(.95,n/40)}return `<svg viewBox="0 0 400 115" style="max-height:200px"><polyline points="${p.join(' ')}" fill="none" stroke="#2563EB" stroke-width="3"/></svg><div class="axis"><span>Mulai</span><span>Putaran ke-${n}</span></div><p>Modal Rp100.000 diperkirakan tersisa <b>Rp${Math.round(x*1000).toLocaleString('id-ID')}</b>.</p><small>Ilustrasi: taruhan 100% saldo per putaran dengan rata-rata pengembalian 95%. Hasil nyata bervariasi.</small>`}
let cat='Semua'
function filter(){const q=$('#cari').value.toLowerCase();document.querySelectorAll('.news').forEach(c=>c.hidden=!(c.textContent.toLowerCase().includes(q)&&(cat=='Semua'||c.dataset.c==cat)))}
acts.cat=b=>{cat=b.dataset.v;document.querySelectorAll('[data-act=cat]').forEach(x=>x.classList.toggle('sel',x==b));filter()}
document.addEventListener('input',e=>{if(e.target.id=='cari')filter();if(e.target.id=='sim'){$('#nv').textContent=e.target.value;$('#out').innerHTML=sim(+e.target.value)}})
