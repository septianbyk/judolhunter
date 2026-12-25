const file=k=>k=='beranda'?'/':'/'+k
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
const NAV_ICONS={
  beranda:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  Laporan:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  lapor:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  lacak:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  Belajar:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  edukasi:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5a6 3 0 0 0 12 0v-5"/><path d="M22 10v6"/>',
  berita:'<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8z"/>',
  bantuan:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24m5.66 5.66 4.24 4.24m0-14.14-4.24 4.24m-5.66 5.66-4.24 4.24"/>',
  Lainnya:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  tentang:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  aksesibilitas:'<circle cx="12" cy="4.5" r="2"/><path d="m4 9 8 1.5L20 9"/><path d="M12 10.5V15"/><path d="m9 21 3-6 3 6"/>',
  chev:'<path d="m6 9 6 6 6-6"/>'
}
const navIco=(k,s=18)=>`<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NAV_ICONS[k]||''}</svg>`
const menu=[['beranda','Beranda'],['Laporan',[['lapor','lapor','Lapor judol','Kirim tautan atau bukti'],['lacak','lacak','Lacak aduan','Cek status tiketmu']]],['Belajar',[['edukasi','edukasi','Edukasi','Kenali, tonton, simulasi'],['berita','berita','Berita','Kabar terbaru judol']]],['bantuan','Bantuan'],['Lainnya',[['tentang','tentang','Tentang & FAQ','Jawaban singkat'],['aksesibilitas','aksesibilitas','Aksesibilitas','Ukuran huruf dan warna']]]]
const navHTML=menu.map(([k,v])=>typeof v=='string'?`<a href="${file(k)}" data-k="${k}">${navIco(k,17)}${v}</a>`:`<div class="dd"><button aria-expanded="false">${navIco(k,17)}${k}<span class="chev">${navIco('chev',15)}</span></button><div class="sub">${v.map(([h,i,t,d])=>`<a href="${file(h)}" data-k="${h}"><i>${navIco(i,18)}</i><span><b>${t}</b><small>${d}</small></span></a>`).join('')}</div></div>`).join('')
document.body.innerHTML=`<header><a class="logo" href="/"><img src="/assets/logo.svg" alt="">Judol Hunter</a><button id="menu" aria-label="Menu" aria-expanded="false"><span class="burger" aria-hidden="true"><i></i><i></i><i></i></span></button><nav>${navHTML}</nav></header><div class="nav-bg" aria-hidden="true"></div><main id="app" tabindex="-1"></main><div id="toast" role="status"></div><footer><div class="ft-in"><a class="ft-brand" href="/"><img src="/assets/logo.svg" alt="" width="28" height="28"><b>Judol Hunter</b></a><span class="ft-tag">Lapor, lacak, dan kenali judi online</span></div><div class="ft-copy"><span>Copyright &copy; 2026 Septian</span><span class="ft-dot" aria-hidden="true">&middot;</span><span>Powered by Septian</span></div></footer><div class="dock">${[['beranda','Beranda'],['lapor','Lapor'],['lacak','Lacak'],['edukasi','Edukasi']].map(([h,t])=>`<a href="${file(h)}"><span>${navIco(h,20)}</span>${t}</a>`).join('')}</div>`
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
const t=e.target.closest('.dd>button'),m=e.target.closest('#menu'),open=!!m&&!$('nav').classList.contains('open')
document.querySelectorAll('.dd>button').forEach(x=>x.setAttribute('aria-expanded',x==t&&x.getAttribute('aria-expanded')!='true'))
if(!t){const inNav=e.target.closest('nav')&&!e.target.closest('nav a');if(!inNav){$('nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);document.body.classList.toggle('nav-open',open)}}})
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
/* modern-js-start */
const syncHeader=()=>{const h=$('header');if(h)h.classList.toggle('scrolled',scrollY>8)}
const closeNav=()=>{if(!$('nav')?.classList.contains('open'))return;$('nav').classList.remove('open');$('#menu')?.setAttribute('aria-expanded','false');document.body.classList.remove('nav-open')}
syncHeader()
addEventListener('scroll',syncHeader,{passive:true})
addEventListener('popstate',closeNav)
addEventListener('keydown',e=>{if(e.key!='Escape')return;document.querySelectorAll('.dd>button[aria-expanded=true]').forEach(x=>x.setAttribute('aria-expanded','false'));if($('nav')?.classList.contains('open')){closeNav();$('#menu')?.focus()}})
const mqDesktop=matchMedia('(min-width:801px)')
mqDesktop.addEventListener?mqDesktop.addEventListener('change',e=>{if(e.matches)closeNav()}):mqDesktop.addListener(e=>{if(e.matches)closeNav()})
/* modern-js-end */
/* a11y-edu-js-start */
const A11Y_ICONS={
  size:'<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
  contrast:'<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',
  color:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  status:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  reset:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>'
}
const a11ySvg=(k,s=20)=>`<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${A11Y_ICONS[k]||''}</svg>`
const A11Y_META=[
  [/ukuran|huruf|font/i,'size','Sesuaikan besar teks agar nyaman dibaca di layar kamu.'],
  [/kontras/i,'contrast','Perjelas perbedaan warna teks, tombol, dan garis tepi.'],
  [/buta warna|warna/i,'color','Atur skema warna status agar lebih mudah dibedakan.'],
  [/contoh status|status/i,'status','Pratinjau langsung warna dan ikon status tiket laporan.']
]
const CVD_SWATCH=[
  [/merah/i,['#0057B8','#8a6d00','#C45100']],
  [/biru/i,['#007f7f','#a0306a','#C00020']],
  [/mono/i,['#111827','#6B7280','#D1D5DB']],
  [/normal/i,['#15803D','#B45309','#B91C1C']]
]
function syncA11yPills(){
  if(document.body.dataset.page!='aksesibilitas')return
  const p=typeof prefs!='undefined'?prefs:{}
  document.querySelectorAll('.a11y-opts').forEach(g=>{
    const btns=[...g.querySelectorAll('[data-act="set"]')]
    let act=null
    btns.forEach(b=>{
      const on=p[b.dataset.k]!=null?String(p[b.dataset.k])==String(b.dataset.v):b.classList.contains('sel')
      b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on?'true':'false')
      if(on)act=b
    })
    let pill=g.querySelector('.a11y-pill')
    if(!pill){pill=document.createElement('i');pill.className='a11y-pill';pill.setAttribute('aria-hidden','true');g.prepend(pill)}
    if(act){
      const init=!g.classList.contains('has-pill')
      if(init)pill.style.transition='none'
      pill.style.width=act.offsetWidth+'px';pill.style.height=act.offsetHeight+'px'
      pill.style.transform=`translate(${act.offsetLeft}px,${act.offsetTop}px)`;pill.style.opacity='1'
      if(init){pill.offsetWidth;pill.style.transition='';g.classList.add('has-pill')}
    }else pill.style.opacity='0'
  })
}
function enhanceA11y(){
  if(document.body.dataset.page!='aksesibilitas')return
  const root=document.querySelector('#app .view')||document.querySelector('#app')
  if(!root||root.dataset.a11yEnhanced)return
  root.dataset.a11yEnhanced='1'
  const normals=[],h1=root.querySelector('h1');let host=null
  ;[...root.querySelectorAll('h2')].forEach(h=>{
    const label=h.textContent.trim(),next=h.nextElementSibling;if(!next)return
    const meta=A11Y_META.find(([r])=>r.test(label)),key=meta?meta[1]:'status',desc=meta?meta[2]:''
    const btns=[...next.querySelectorAll('[data-act="set"]')],isPrev=/status/i.test(label)&&!btns.length
    if(!btns.length&&!isPrev)return
    const card=document.createElement('section')
    card.className='a11y-card'+(isPrev?' a11y-preview':'')+(btns.length>=4?' is-quad-card':'')
    const head=document.createElement('div');head.className='a11y-head'
    head.innerHTML=`<span class="a11y-ico" aria-hidden="true">${a11ySvg(key,20)}</span><div class="a11y-copy"></div>`
    const copy=head.querySelector('.a11y-copy')
    h.parentNode.insertBefore(card,h);copy.appendChild(h)
    if(desc){const p=document.createElement('p');p.textContent=desc;copy.appendChild(p)}
    card.appendChild(head)
    if(btns.length){
      next.classList.add('a11y-opts');if(btns.length>=4)next.classList.add('is-quad')
      next.setAttribute('role','group');next.setAttribute('aria-label',label)
      btns.forEach(b=>{
        const txt=b.textContent.trim()
        if(/^normal$/i.test(txt))normals.push(b)
        if(key=='size'&&!b.querySelector('.sz-a')){
          const sp=document.createElement('span');sp.className='sz-a'
          sp.style.fontSize=/kecil/i.test(txt)?'.76em':/besar/i.test(txt)?'1.18em':'.96em'
          sp.setAttribute('aria-hidden','true');sp.textContent='A';b.prepend(sp)
        }
        if(key=='color'&&!b.querySelector('.cvd-dots')){
          const m=CVD_SWATCH.find(([r])=>r.test(txt))
          if(m){const dw=document.createElement('span');dw.className='cvd-dots';dw.setAttribute('aria-hidden','true');dw.innerHTML=m[1].map(c=>`<em style="background:${c}"></em>`).join('');b.prepend(dw)}
        }
      })
      card.appendChild(next)
    }else{
      const badge=document.createElement('span');badge.className='a11y-live';badge.textContent='Pratinjau langsung';head.appendChild(badge)
      next.classList.add('a11y-status-grid');[...next.children].forEach(c=>c.classList.add('a11y-status-card'));card.appendChild(next)
    }
    host=card.parentNode
  })
  if(normals.length&&host){
    const foot=document.createElement('div');foot.className='a11y-actions'
    const rb=document.createElement('button');rb.type='button';rb.className='btn alt a11y-reset'
    rb.innerHTML=`${a11ySvg('reset',17)}<span>Kembalikan ke normal</span>`
    rb.addEventListener('click',()=>{
      if(typeof prefs=='undefined'||typeof apply!='function')return
      normals.forEach(b=>{prefs[b.dataset.k]=b.dataset.v})
      if(typeof store!='undefined')store.set('prefs',prefs)
      apply();syncA11yPills();setTimeout(syncA11yPills,80)
      if(typeof toast=='function')toast('Tampilan dikembalikan ke normal')
    })
    foot.appendChild(rb);host.appendChild(foot)
  }
  if(h1&&!h1.closest('.a11y-intro')){
    const intro=document.createElement('div');intro.className='a11y-intro'
    const sub=h1.nextElementSibling&&h1.nextElementSibling.tagName=='P'?h1.nextElementSibling:null
    h1.parentNode.insertBefore(intro,h1);intro.appendChild(h1);if(sub)intro.appendChild(sub)
  }
  syncA11yPills();requestAnimationFrame(syncA11yPills)
}
if(typeof acts!='undefined'&&acts.set&&!acts.set._a11yW){
  const _s=acts.set,_n=b=>{_s(b);syncA11yPills();requestAnimationFrame(syncA11yPills);setTimeout(syncA11yPills,90)}
  _n._a11yW=1;acts.set=_n
}
if(typeof render=='function'&&!render._a11yW){
  const _r=render,_nr=function(){_r();enhanceA11y()}
  _nr._a11yW=1;render=_nr
}
addEventListener('resize',()=>requestAnimationFrame(syncA11yPills),{passive:true})
if(document.fonts?.ready)document.fonts.ready.then(syncA11yPills)
enhanceA11y()
/* a11y-edu-js-end */
/* polish-v2-js-start */
const V2_ICO = {
  cal: '<rect width="18" height="18" x="3" y="4" rx="2"/>' +
    '<path d="M16 2v4M8 2v4M3 10h18"/>',
  ext: '<path d="M7 17 17 7M7 7h10v10"/>',
  help: '<circle cx="12" cy="12" r="10"/>' +
    '<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>' +
    '<path d="M12 17h.01"/>'
}
const v2Svg = (k, s = 14) =>
  `<svg class="ico" width="${s}" height="${s}" ` +
  `viewBox="0 0 24 24" fill="none" stroke="currentColor" ` +
  `stroke-width="2" stroke-linecap="round" ` +
  `stroke-linejoin="round" aria-hidden="true">${V2_ICO[k]}</svg>`

const syncDockH = () => {
  const dk = document.querySelector('.dock')
  if (!dk) return
  const h = dk.offsetHeight
  if (h > 0) {
    document.documentElement.style.setProperty('--dock-h', h + 'px')
  }
}

const wrapDetails = root => {
  root.querySelectorAll('details').forEach(d => {
    if (d.dataset.accReady) return
    d.dataset.accReady = '1'
    const sum = d.querySelector(':scope > summary')
    if (!sum) return
    const body = document.createElement('div')
    body.className = 'acc-body'
    let n = sum.nextSibling
    while (n) {
      const nx = n.nextSibling
      body.appendChild(n)
      n = nx
    }
    if (body.childNodes.length) d.appendChild(body)
  })
}

const animDetail = (d, openIt) => {
  const sum = d.querySelector(':scope > summary')
  const body = d.querySelector(':scope > .acc-body')
  if (!sum || !body) { d.open = openIt; return }
  if (typeof calm == 'function' && calm()) { d.open = openIt; return }
  if (d._anim) { d._anim.cancel(); d._anim = null }
  if (d._banim) { d._banim.cancel(); d._banim = null }
  const cs = getComputedStyle(d)
  const bY = (parseFloat(cs.borderTopWidth) || 0) +
    (parseFloat(cs.borderBottomWidth) || 0)
  const opt = { duration: 280, easing: 'cubic-bezier(.22,1,.36,1)' }
  if (openIt) {
    const h0 = d.offsetHeight
    d.style.overflow = 'hidden'
    d.open = true
    const h1 = d.offsetHeight
    const a = d.animate({ height: [h0 + 'px', h1 + 'px'] }, opt)
    d._anim = a
    d._banim = body.animate(
      { opacity: [0, 1], transform: ['translateY(-6px)', 'translateY(0)'] },
      { duration: 240, easing: 'cubic-bezier(.22,1,.36,1)' }
    )
    a.onfinish = () => {
      if (d._anim !== a) return
      d._anim = null
      d.style.overflow = ''
      d.style.height = ''
    }
  } else {
    if (!d.open) return
    const h0 = d.offsetHeight
    const h1 = sum.offsetHeight + bY
    d.style.overflow = 'hidden'
    const a = d.animate({ height: [h0 + 'px', h1 + 'px'] }, opt)
    d._anim = a
    d._banim = body.animate(
      { opacity: [1, 0], transform: ['translateY(0)', 'translateY(-4px)'] },
      { duration: 170, easing: 'ease' }
    )
    a.onfinish = () => {
      if (d._anim !== a) return
      d._anim = null
      d.open = false
      d.style.overflow = ''
      d.style.height = ''
    }
  }
}

document.addEventListener('click', e => {
  const sum = e.target.closest('details > summary')
  if (!sum) return
  const d = sum.parentElement
  if (!d || !d.dataset.accReady) return
  e.preventDefault()
  const willOpen = !d.open
  if (willOpen && document.body.dataset.page == 'tentang') {
    d.parentElement?.querySelectorAll(':scope > details[open]').forEach(o => {
      if (o !== d) animDetail(o, false)
    })
  }
  animDetail(d, willOpen)
})

const enhanceNews = root => {
  const isBerita = document.body.dataset.page == 'berita'
  const dtRe = /\b(20\d{2}|Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Sep|Okt|Nov|Des)\b/
  root.querySelectorAll('.card').forEach(c => {
    if (c.dataset.newsReady) return
    const sm = c.querySelector(':scope > small, :scope > .hint')
    if (!sm) return
    const txt = sm.textContent.trim()
    if (!isBerita && !dtRe.test(txt)) return
    c.dataset.newsReady = '1'
    c.classList.add('news-card')
    const meta = document.createElement('div')
    meta.className = 'news-meta'
    const left = document.createElement('div')
    left.className = 'news-meta-l'
    const parts = txt.split(',').map(x => x.trim()).filter(Boolean)
    const dt = document.createElement('span')
    dt.className = 'news-date'
    dt.innerHTML = v2Svg('cal', 13)
    if (parts.length >= 2) {
      const src = document.createElement('span')
      src.className = 'news-src'
      src.textContent = parts[0]
      dt.append(document.createTextNode(parts.slice(1).join(', ')))
      left.append(src, dt)
    } else {
      dt.append(document.createTextNode(txt))
      left.append(dt)
    }
    meta.append(left)
    if (c.tagName == 'A') {
      const ar = document.createElement('span')
      ar.className = 'news-arrow'
      ar.setAttribute('aria-hidden', 'true')
      ar.innerHTML = v2Svg('ext', 15)
      meta.append(ar)
    }
    sm.replaceWith(meta)
  })
}

const enhanceTentang = root => {
  if (document.body.dataset.page != 'tentang') return
  const h1 = root.querySelector('h1')
  if (h1 && !h1.closest('.faq-intro')) {
    const intro = document.createElement('div')
    intro.className = 'faq-intro'
    const p = h1.nextElementSibling?.tagName == 'P'
      ? h1.nextElementSibling : null
    h1.parentNode.insertBefore(intro, h1)
    intro.append(h1)
    if (p) intro.append(p)
  }
  const wrap = root.querySelector('.wrap') || root
  if (!wrap.querySelector('.faq-cta')) {
    const cta = document.createElement('div')
    cta.className = 'faq-cta'
    cta.innerHTML =
      '<div class="faq-cta-txt">' +
      '<span class="faq-cta-ico">' + v2Svg('help', 20) + '</span>' +
      '<div><b>Masih ada pertanyaan lain?</b>' +
      '<small>Cek kanal bantuan resmi atau kirim laporan baru.</small>' +
      '</div></div>' +
      '<div class="faq-cta-btns">' +
      '<a class="btn alt" href="/bantuan">Bantuan</a>' +
      '<a class="btn" href="/lapor">Lapor judol</a>' +
      '</div>'
    wrap.append(cta)
  }
}

const polishV2 = () => {
  const root = document.querySelector('#app .view') ||
    document.querySelector('#app')
  if (root) {
    wrapDetails(root)
    enhanceNews(root)
    enhanceTentang(root)
  }
  syncDockH()
}

if (typeof render == 'function' && !render._v2W) {
  const _origR = render
  const _newR = function () { _origR(); polishV2() }
  _newR._v2W = 1
  render = _newR
}
addEventListener('resize', () => requestAnimationFrame(syncDockH), {
  passive: true
})
polishV2()
/* polish-v2-js-end */
/* local-img-map-start */
window.JH_LOCAL_IMG = {"bareskrim-bongkar-5-jaringan": "/assets/berita/menit-bareskrim.png", "2026-12-23-bareskrim-bongkar-6-kasus": "/assets/berita/justisio-bareskrim.jpg"}
/* local-img-map-end */
/* news-thumb-js-start */
const OG_MEM = new Map()
const OG_KEY = 'jh_og_v2:'
const TB_ART =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
  'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ' +
  'aria-hidden="true">' +
  '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16' +
  'a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/>' +
  '<path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/></svg>'
const TB_ICO =
  '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" ' +
  'stroke="currentColor" stroke-width="2.2" stroke-linecap="round" ' +
  'stroke-linejoin="round" aria-hidden="true">' +
  '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/>' +
  '<path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/></svg>'

const srcTheme = s => {
  const k = (s || '').toLowerCase()
  if (/antara/.test(k)) return ['#0A1F4D', '#1D4ED8', 'rgba(96,165,250,.45)']
  if (/bisnis/.test(k)) return ['#0E2240', '#1E3A8A', 'rgba(251,191,36,.38)']
  if (/katadata/.test(k)) return ['#08243E', '#0E7490', 'rgba(34,211,238,.36)']
  if (/kompas|detik|tempo|cnn|cnbc/.test(k)) {
    return ['#131C3A', '#2563EB', 'rgba(129,140,248,.4)']
  }
  return ['#08152F', '#2563EB', 'rgba(96,165,250,.4)']
}

const ogGet = url => {
  if (OG_MEM.has(url)) return OG_MEM.get(url)
  try {
    const raw = sessionStorage.getItem(OG_KEY + url)
    if (raw) {
      const d = JSON.parse(raw)
      OG_MEM.set(url, d.u || '')
      return d.u || ''
    }
  } catch {}
  return undefined
}

const ogSet = (url, img) => {
  OG_MEM.set(url, img || '')
  try {
    sessionStorage.setItem(OG_KEY + url, JSON.stringify({ u: img || '' }))
  } catch {}
}

const mountOgImg = (box, src) => {
  if (!src || box.querySelector('img.news-img')) return
  const im = new Image()
  im.className = 'news-img'
  im.alt = ''
  im.loading = 'lazy'
  im.decoding = 'async'
  im.referrerPolicy = 'no-referrer'
  im.onload = () => {
    if (im.naturalWidth >= 160 && im.naturalHeight >= 90) {
      im.classList.add('ready')
      box.classList.add('has-img')
    } else {
      im.remove()
    }
  }
  im.onerror = () => {
    im.remove()
    if (box.dataset.ogUrl) ogSet(box.dataset.ogUrl, '')
  }
  im.src = src
  box.append(im)
}

const fetchOg = (box, url) => {
  if (!url) return
  box.dataset.ogUrl = url
  const cached = ogGet(url)
  if (cached !== undefined) {
    if (cached) mountOgImg(box, cached)
    return
  }
  fetch('/api/og?url=' + encodeURIComponent(url))
    .then(r => (r.ok ? r.json() : null))
    .then(d => {
      const img = d && typeof d.image == 'string' ? d.image : ''
      ogSet(url, img)
      if (img && box.isConnected) mountOgImg(box, img)
    })
    .catch(() => {})
}

const enhanceNewsThumbs = () => {
  const root = document.querySelector('#app .view') ||
    document.querySelector('#app')
  if (!root) return
  const isBerita = document.body.dataset.page == 'berita'
  const cards = [...root.querySelectorAll('.news-card')]
  cards.forEach(c => {
    if (c.dataset.thumbReady || c.querySelector('.news-thumb, img')) return
    c.dataset.thumbReady = '1'
    c.classList.add('has-thumb')
    const srcEl = c.querySelector('.news-src')
    const srcName = srcEl ? srcEl.textContent.trim() : 'Berita'
    const [c1, c2, glow] = srcTheme(srcName)
    const body = document.createElement('div')
    body.className = 'news-body'
    while (c.firstChild) body.append(c.firstChild)
    const box = document.createElement('div')
    box.className = 'news-thumb'
    box.style.setProperty('--tb-c1', c1)
    box.style.setProperty('--tb-c2', c2)
    box.style.setProperty('--tb-glow', glow)
    const fb = document.createElement('div')
    fb.className = 'news-fb'
    fb.setAttribute('aria-hidden', 'true')
    const top = document.createElement('div')
    top.className = 'nf-top'
    const bdg = document.createElement('span')
    bdg.className = 'nf-badge'
    bdg.innerHTML = TB_ICO
    bdg.append(document.createTextNode(srcName))
    top.append(bdg)
    const art = document.createElement('div')
    art.className = 'nf-art'
    art.innerHTML = TB_ART
    const bot = document.createElement('div')
    bot.className = 'nf-bot'
    const tag = document.createElement('span')
    tag.textContent = 'Artikel Terkait'
    bot.append(tag)
    fb.append(top, art, bot)
    box.append(fb)
    c.append(box, body)
    const href = c.tagName == 'A' ? (c.getAttribute('href') || '') : ''
    const lm = window.JH_LOCAL_IMG || {}
    const mk = Object.keys(lm).find(k => href.includes(k))
    const manual = c.dataset.img || (mk ? lm[mk] : '')
    if (manual) mountOgImg(box, manual)
    else if (/^https?:\/\//.test(href)) fetchOg(box, href)
  })
  if (isBerita && cards.length) {
    const grid = cards[0].closest('.grid')
    const wrap = cards[0].closest('.wrap')
    if (wrap) wrap.classList.add('news-wrap')
    if (grid) {
      grid.classList.add('news-grid')
      const feat = cards.length >= 5 && cards.length % 3 === 2
      grid.classList.toggle('has-feat', feat)
      cards.forEach((c, i) => c.classList.toggle('is-feat', feat && i === 0))
    }
  }
}

if (typeof render == 'function' && !render._thumbW) {
  const _origRT = render
  const _newRT = function () { _origRT(); enhanceNewsThumbs() }
  _newRT._thumbW = 1
  render = _newRT
}
enhanceNewsThumbs()
/* news-thumb-js-end */
/* news-filter-fix-js-start */
const syncNewsGrid = (grid, animateNew) => {
  if (!grid) return
  const cards = [...grid.querySelectorAll('.news-card')]
  const vis = cards.filter(c => !c.hidden)
  const n = vis.length
  const sig = vis.map(c => cards.indexOf(c)).join(',')
  if (animateNew && grid.dataset.visSig === sig) return
  const feat = n >= 5 && n % 3 === 2
  const even = n === 2 || n === 4
  grid.classList.toggle('has-feat', feat)
  grid.classList.toggle('one-item', n === 1)
  grid.classList.toggle('even-items', even)
  cards.forEach(c => {
    const isF = feat && c === vis[0]
    c.classList.toggle('is-feat', isF)
    if (animateNew && !c.hidden) c.style.opacity = ''
  })
  const hadPrev = grid.dataset.visSig !== undefined
  grid.dataset.visSig = sig
  const canAnim = animateNew && hadPrev &&
    !(typeof calm == 'function' && calm())
  if (canAnim) {
    vis.forEach((c, i) => {
      if (c._fltAnim) c._fltAnim.cancel()
      c._fltAnim = c.animate(
        {
          opacity: [0, 1],
          transform: ['translateY(10px) scale(.985)', 'none']
        },
        {
          duration: 260,
          delay: Math.min(i * 35, 140),
          easing: 'cubic-bezier(.22,1,.36,1)'
        }
      )
    })
  }
}

const bindNewsFilter = () => {
  if (document.body.dataset.page != 'berita') return
  const grid = document.querySelector('#app .news-grid')
  if (!grid) return
  syncNewsGrid(grid, false)
  if (grid.dataset.filterObs) return
  grid.dataset.filterObs = '1'
  const obs = new MutationObserver(() => syncNewsGrid(grid, true))
  obs.observe(grid, {
    attributes: true,
    attributeFilter: ['hidden'],
    subtree: true
  })
}

if (typeof render == 'function' && !render._fltW) {
  const _origRF = render
  const _newRF = function () { _origRF(); bindNewsFilter() }
  _newRF._fltW = 1
  render = _newRF
}
bindNewsFilter()
/* news-filter-fix-js-end */
/* footer-copy-js-start */
const mountFooterCopy = () => {
  const ft = document.querySelector('body > footer') ||
    document.querySelector('footer')
  if (!ft) return
  ft.querySelectorAll('.ft-copy').forEach(n => n.remove())
  const el = document.createElement('div')
  el.className = 'ft-copy'
  const s = document.createElement('span')
  s.textContent = "\u00a9 2026 Septian. All rights reserved."
  el.appendChild(s)
  ft.appendChild(el)
}
if (typeof render == 'function' && !render._ftcW) {
  const _origRFT = render
  const _newRFT = function () { _origRFT(); mountFooterCopy() }
  _newRFT._ftcW = 1
  render = _newRFT
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountFooterCopy, { once: true })
} else {
  mountFooterCopy()
}
window.addEventListener('load', mountFooterCopy, { once: true })
/* footer-copy-js-end */
/* home-stats-js-start */
const HS_ICO = {
  bank: '<rect width="20" height="12" x="2" y="6" rx="2"/>' +
    '<circle cx="12" cy="12" r="2"/>' +
    '<path d="M6 12h.01M18 12h.01"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01' +
    'C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72' +
    'a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>' +
    '<path d="m9 12 2 2 4-4"/>',
  chart: '<line x1="12" x2="12" y1="20" y2="10"/>' +
    '<line x1="18" x2="18" y1="20" y2="4"/>' +
    '<line x1="6" x2="6" y1="20" y2="16"/>'
}
const hsSvg = (k, s = 18) =>
  `<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" ` +
  'fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" ' +
  `aria-hidden="true">${HS_ICO[k] || ''}</svg>`

const enhanceHomeStats = () => {
  document.querySelectorAll('.home-wide').forEach(el => {
    el.classList.remove('home-wide')
  })
  const p = document.body.dataset.page
  const isHome = p == 'beranda' ||
    (!p && (location.pathname == '/' || location.pathname == '/index.html'))
  if (!isHome) return
  const root = document.querySelector('#app .view') ||
    document.querySelector('#app')
  if (!root) return

  let cards = [...root.querySelectorAll('.num')]
    .map(el => el.closest('.card, .stat, article, li') || el.parentElement)
    .filter(Boolean)
  if (cards.length < 2) {
    const rx = /286[,.]84|perputaran dana|konten ditangani/i
    cards = [...root.querySelectorAll('.card, .stat, section > div > div')]
      .filter(el => rx.test(el.textContent) && el.children.length <= 4)
  }
  cards = [...new Set(cards)]

  if (cards.length >= 2) {
    let grid = cards[0].parentElement
    if (!grid || !cards.every(c => c.parentElement === grid)) {
      const hc = cards.find(c => /286|ppatk|perputaran/i.test(c.textContent))
      if (hc && hc.parentElement) grid = hc.parentElement
    }
    if (grid && grid.children.length >= 2 && grid.children.length <= 5) {
      let anc = grid.parentElement
      while (anc && anc !== document.body && anc !== document.documentElement) {
        const mw = parseFloat(getComputedStyle(anc).maxWidth)
        if (!anc.classList.contains('hero') && isFinite(mw) && mw > 0 && mw < 1200) {
          anc.classList.add('home-wide')
        }
        if (anc.id === 'app') break
        anc = anc.parentElement
      }

      if (!grid.dataset.statsReady) {
        grid.dataset.statsReady = '1'
        grid.classList.add('stats-showcase')
        if (!grid.previousElementSibling?.classList.contains('stats-head')) {
          const hd = document.createElement('div')
          hd.className = 'stats-head'
          hd.innerHTML =
            '<span class="stats-eye">Ringkasan data</span>' +
            '<small>Perputaran dana &amp; penanganan konten</small>'
          grid.parentNode.insertBefore(hd, grid)
        }
        const kids = [...grid.children]
        let heroIdx = kids.findIndex(c =>
          /286|ppatk|perputaran/i.test(c.textContent || '')
        )
        if (heroIdx < 0) heroIdx = 0

        kids.forEach((c, i) => {
          const txt = c.textContent || ''
          const isHero = i === heroIdx
          c.classList.add('stat-card', isHero ? 'stat-hero' : 'stat-sub')
          let badge = 'Data Resmi'
          let ico = 'chart'
          if (isHero) {
            badge = /ppatk/i.test(txt) ? 'PPATK · 2025' : 'Data Utama'
            ico = 'bank'
          } else if (/2026/.test(txt)) {
            c.classList.add('is-2026')
            badge = '2026 · Berjalan'
            ico = 'shield'
          } else if (/2025/.test(txt)) {
            c.classList.add('is-2025')
            badge = '2025 · Tahunan'
            ico = 'chart'
          }
          const valEl = c.querySelector('.num, b, strong, h3, h2') ||
            c.firstElementChild
          if (valEl) valEl.classList.add('stat-val')
          ;[...c.children].forEach(el => {
            if (el !== valEl && !el.classList.contains('stat-top')) {
              el.classList.add('stat-lbl')
            }
          })
          if (!c.querySelector('.stat-top')) {
            const top = document.createElement('div')
            top.className = 'stat-top'
            top.setAttribute('aria-hidden', 'true')
            top.innerHTML =
              `<span class="stat-badge">${badge}</span>` +
              `<span class="stat-ico">${hsSvg(ico, isHero ? 20 : 18)}</span>`
            c.prepend(top)
          }
        })
      }
    }
  }

  root.querySelectorAll('h2').forEach(h => {
    const t = h.textContent || ''
    if (!/mau apa hari ini|setelah kamu melapor/i.test(t)) return
    h.classList.add('home-h2')
    const nx = h.nextElementSibling
    if (nx && nx.children.length === 4) {
      nx.classList.add('home-grid-4')
      if (/setelah kamu/i.test(t)) nx.classList.add('is-steps')
    }
  })
}

if (typeof render == 'function' && !render._hsW) {
  const _origRH = render
  const _newRH = function () { _origRH(); enhanceHomeStats() }
  _newRH._hsW = 1
  render = _newRH
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', enhanceHomeStats, { once: true })
} else {
  enhanceHomeStats()
}
/* home-stats-js-end */
