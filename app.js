const $=s=>document.querySelector(s)
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}}
const draft={step:1,type:'',url:'',files:[],anon:true,ticket:''}
const card=(t,d,h)=>h?`<a class="card" href="#${h}"><h3>${t}</h3><p>${d}</p></a>`:`<div class="card"><h3>${t}</h3><p>${d}</p></div>`
const grid=a=>`<div class="grid">${a.map(x=>card(...x)).join('')}</div>`
const page=(t,s,b)=>`<div class="wrap"><h1>${t}</h1><p>${s}</p><br>${b}</div>`
const signs=[['Janji pasti menang','Ajakan “gacor” atau untung besar.'],['Diminta deposit','Setor uang dulu sebelum bermain.'],['Tautan menyamar','Pop-up atau pengalihan situs.']]
const news=[['Perputaran dana 2025','PPATK: Rp286,84 triliun, turun dari 2024.<br><small>Kontan, 30 Jan 2026</small>'],['Konten judi ditangani','Lebih dari 2 juta konten sepanjang 2025.<br><small>InfoPublik, 2026</small>'],['Tak cukup hapus konten','Komdigi menekankan edukasi dan peran masyarakat.<br><small>InfoPublik, 7 Okt 2026</small>']]
const names=['Diterima','Diverifikasi','Diteruskan','Selesai']
const stages=n=>`<div class="grid">${names.map((s,i)=>`<div class="card stage ${i<n?'ok':i==n?'run':''}"><b>${i<n?'✓':i==n?'⏳':'○'} ${s}</b><p>${i<n?'Selesai':i==n?'Sedang diproses':'Menunggu'}</p></div>`).join('')}</div>`

const views={
beranda:()=>`<section class="hero"><h1>Lihat judi online? Laporkan.</h1><p>Tiga langkah, identitas bisa dirahasiakan, status bisa dilacak.</p><div class="row"><input id="quick" placeholder="Tempel tautan situs, akun, atau nomor" aria-label="Tautan"><button class="btn" data-act="quick">Laporkan</button></div></section><div class="wrap"><div class="grid">${[[286.84,'Rp',' T','Perputaran dana 2025 (PPATK)'],[12.3,'',' juta','Orang deposit pada 2025'],[2.09,'',' juta','Konten ditangani pada 2025']].map(([v,a,b,l])=>`<div class="card"><div class="num" data-n="${v}" data-a="${a}" data-b="${b}"></div>${l}</div>`).join('')}</div><h2>Mau apa hari ini?</h2>${grid([['Laporkan','Kirim tautan atau gambar','lapor'],['Lacak aduan','Cek pakai nomor tiket','lacak'],['Kenali judol','Pelajari ciri-cirinya','edukasi'],['Pusat bantuan','Untuk diri dan keluarga','bantuan']])}<h2>Setelah kamu melapor</h2>${grid(names.map((n,i)=>[`${i+1}. ${n}`,['Kamu mendapat tiket.','Bukti diperiksa.','Ke instansi terkait.','Hasil bisa dilihat.'][i]]))}<h2>Kenali cirinya</h2>${grid(signs)}<h2>Berita terbaru</h2>${grid(news)}</div>`,
lapor:()=>{const d=draft
if(d.step==4)return page('Laporan tercatat','Simpan nomor tiket ini untuk melacak laporan.',`<div class="card"><div class="num">${d.ticket}</div><div class="row"><button class="btn alt" data-act="copy">Salin nomor</button><a class="btn" href="#lacak">Lacak sekarang</a></div></div>`)
const body=d.step==1?`<div class="grid">${['Situs web','Media sosial','Nomor kontak','Iklan'].map(t=>`<button class="card pick ${d.type==t?'on':''}" data-act="type" data-v="${t}"><b>${t}</b></button>`).join('')}</div>`
:d.step==2?`<label>Tautan, akun, atau nomor (wajib)<input id="url" value="${esc(d.url)}"></label><br><br><label>Gambar (opsional, JPG/PNG, maks. 5 MB, hingga 3)<input id="file" type="file" accept="image/png,image/jpeg" multiple></label><p>${d.files.map(esc).join(', ')}</p>`
:`<div class="card"><p><b>Jenis:</b> ${d.type}</p><p><b>Tautan:</b> ${esc(d.url)}</p><p><b>Gambar:</b> ${d.files.length}</p><label><input type="checkbox" id="anon" style="width:auto" ${d.anon?'checked':''}> Rahasiakan identitas saya</label></div>`
return page('Laporkan judi online',`Langkah ${d.step} dari 3`,`<div class="bar"><i style="width:${d.step*33.4}%"></i></div>${body}<p class="err" id="err" role="alert"></p><div class="row">${d.step>1?'<button class="btn alt" data-act="back">Kembali</button>':''}<button class="btn" data-act="next">${d.step==3?'Kirim laporan':'Lanjut'}</button></div>`)},
lacak:()=>page('Lacak aduan','Masukkan nomor tiket untuk melihat posisi laporanmu.',`<input id="tk" value="${draft.ticket||'JH-7K3Q-92MD'}" aria-label="Nomor tiket"><div class="row"><button class="btn" data-act="find">Cari tiket</button></div><div id="res"></div>`),
edukasi:()=>page('Kenali sebelum terjebak','Pilih topik.',`<div class="row">${['Kenali','Dampak','Cegah'].map((t,i)=>`<button class="btn alt" data-act="tab" data-v="${i}">${t} judol</button>`).join('')}</div><br><div id="tab">${grid(signs)}</div>`),
bantuan:()=>page('Pusat bantuan','Informasi dan rujukan, bukan konseling langsung.',grid([['Langkah awal','Berhenti deposit. Simpan bukti. Ceritakan ke orang tepercaya.'],['Bantu keluarga','Dengarkan tanpa menghakimi. Amankan keuangan bersama.'],['Amankan akun','Ganti sandi, aktifkan verifikasi dua langkah, hubungi bank.']])+'<h2>Layanan resmi</h2><p>aduankonten.id, aduannomor.id, iasc.ojk.go.id, SAPA 129</p>'),
berita:()=>page('Berita judi online','Ringkasan dari sumber berita.',grid([...news,['Cara melapor lewat kanal resmi','<small>Bisnis.com, 7 Des 2026</small>'],['Kuartal I 2026: perputaran Rp40,3 triliun','<small>Sindonews, 2026</small>'],['Mengapa situs judol muncul lagi','<small>CNN Indonesia, 18 Sep 2025</small>']])),
tentang:()=>page('Tentang dan FAQ','Jawaban singkat.',[['Apa saja yang bisa dilaporkan?','Situs web, akun media sosial, nomor kontak, dan iklan.'],['Apakah identitas saya terlihat?','Kamu bisa memilih untuk merahasiakannya.'],['Bagaimana melacak laporan?','Masukkan nomor tiket di menu Lacak aduan.'],['Nomor tiket hilang?','Simpan nomornya setelah mengirim laporan.']].map(([q,a])=>`<details class="card"><summary>${q}</summary><p>${a}</p></details>`).join('')),
aksesibilitas:()=>page('Aksesibilitas','Berlaku di semua halaman.',[['Ukuran huruf','size',[['14px','Kecil'],['16px','Normal'],['19px','Besar']]],['Kontras','hc',[['','Normal'],['hc','Tinggi']]],['Mode buta warna','cb',[['','Normal'],['rg','Merah-hijau'],['by','Biru-kuning'],['mono','Monokrom']]]].map(([t,k,o])=>`<h2>${t}</h2><div class="row">${o.map(([v,l])=>`<button class="btn alt" data-act="set" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`).join('')+'<h2>Contoh status</h2>'+stages(1))}

const prefs=store.get('prefs',{size:'16px',hc:'',cb:''})
const apply=()=>{document.documentElement.style.fontSize=prefs.size;document.body.className=`${prefs.hc} ${prefs.cb}`}
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='show';setTimeout(()=>t.className='',1800)}
function count(){document.querySelectorAll('[data-n]').forEach(el=>{const{n,a,b}=el.dataset,s=performance.now(),dec=n.split('.')[1].length
const f=t=>{const p=Math.max(0,Math.min((t-s)/900,1));el.textContent=a+(n*(1-(1-p)**3)).toFixed(dec).replace('.',',')+b;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
function render(){const r=location.hash.slice(1),k=views[r]?r:'beranda'
$('#app').innerHTML=`<div class="view">${views[k]()}</div>`
$('nav').innerHTML=Object.keys(views).map(v=>`<a href="#${v}" class="${v==k?'on':''}">${v[0].toUpperCase()+v.slice(1)}</a>`).join('')
count()}
const acts={
quick:()=>{Object.assign(draft,{step:1,url:$('#quick').value.trim()});location.hash='lapor'},
type:b=>{draft.type=b.dataset.v;render()},
back:()=>{draft.step--;render()},
next:()=>{const d=draft,fail=m=>$('#err').textContent=m
if(d.step==1&&!d.type)return fail('Pilih satu jenis dulu.')
if(d.step==2){d.url=$('#url').value.trim()
if(!d.url)return fail('Isian ini wajib.')
if(d.type=='Situs web'&&!/^https?:\/\/\S+\.\S+/.test(d.url))return fail('Tautan belum lengkap. Contoh: https://contoh-situs.com')}
if(d.step==3){const c=()=>Math.random().toString(36).slice(2,6).toUpperCase().padEnd(4,'X');d.ticket=`JH-${c()}-${c()}`;store.set('tickets',[...store.get('tickets',[]),d.ticket])}
d.step++;render()},
copy:()=>navigator.clipboard?.writeText(draft.ticket).then(()=>toast('Nomor disalin'),()=>toast('Gagal menyalin')),
find:()=>{const t=$('#tk').value.trim().toUpperCase(),demo=t=='JH-7K3Q-92MD',found=demo||store.get('tickets',[]).includes(t)
$('#res').innerHTML=`<div class="view"><br>${found?`<h3>Status: ${demo?'Dalam verifikasi':'Diterima'}</h3><br>${stages(1)}`:'<p class="err">Tiket tidak ada. Gunakan format JH-XXXX-XXXX.</p>'}</div>`},
tab:b=>{const i=+b.dataset.v;$('#tab').innerHTML=`<div class="view">${grid([signs,[['Keuangan','Uang habis dan utang menumpuk.'],['Keluarga','Kepercayaan dan hubungan terganggu.'],['Data pribadi','Rekening dan identitas bisa disalahgunakan.']],[['Jangan coba-coba','Hindari mendaftar atau deposit.'],['Blokir dan lapor','Laporkan tautan yang kamu temui.'],['Ajak bicara','Ceritakan ke orang tepercaya.']]][i])}</div>`},
set:b=>{prefs[b.dataset.k]=b.dataset.v;store.set('prefs',prefs);apply();toast('Pengaturan disimpan')}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)acts[b.dataset.act](b)
const open=e.target.id=='menu'&&!$('nav').classList.contains('open');$('nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)})
document.addEventListener('change',e=>{if(e.target.id=='anon')draft.anon=e.target.checked
if(e.target.id=='file'){const ok=[...e.target.files].filter(f=>f.size<=5e6&&/png|jpeg/.test(f.type)).slice(0,3);draft.files=ok.map(f=>f.name);e.target.parentNode.nextElementSibling.textContent=draft.files.join(', ');if(ok.length<e.target.files.length)toast('Sebagian berkas ditolak')}})
addEventListener('hashchange',()=>{if(location.hash!='#lapor'&&draft.step==4)Object.assign(draft,{step:1,type:'',url:'',files:[]});render();scrollTo(0,0)})
apply();render()
