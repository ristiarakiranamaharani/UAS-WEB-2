/* ===== STATE (localStorage) ===== */
let db={tx:[],paid:{}};
try{const s=localStorage.getItem("bayarkita");if(s)db=JSON.parse(s)}catch(e){}
const save=()=>{try{localStorage.setItem("bayarkita",JSON.stringify(db))}catch(e){}};
try{const t=localStorage.getItem("bk_theme");if(t)document.documentElement.dataset.theme=t}catch(e){}
const S={view:"home",cat:"pln",bill:null,spp:null,sppSel:new Set(),prov:null,nom:0,paketIdx:-1,filter:"all",q:""};

/* ===== UTIL ===== */
const $=s=>document.querySelector(s);
const rp=n=>"Rp"+Number(n).toLocaleString("id-ID");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmtD=d=>new Date(d).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});
function toast(m,t="info"){const e=document.createElement("div");e.className="toast t-"+t;e.textContent=m;$("#toasts").append(e);setTimeout(()=>e.remove(),3200)}
const wait=(f,ms=900+Math.random()*600)=>setTimeout(f,ms);
const views=[["home","🏠","Beranda"],["bill","🧾","Tagihan"],["spp","🎓","Biaya Kuliah"],["pulsa","📱","Pulsa & Paket"],["hist","🕘","Riwayat"]];
function go(v){S.view=v;render();$("#main").focus();window.scrollTo(0,0)}
function nav(){const h=views.map(([k,i,l])=>`<button class="nb" data-go="${k}" ${S.view===k?'aria-current="page"':""}><i style="font-style:normal">${i}</i>${l}</button>`).join("");
 $("#nav").innerHTML=h;
 $("#bn").innerHTML=views.map(([k,i,l])=>`<button data-go="${k}" ${S.view===k?'aria-current="page"':""}><i>${i}</i>${l.split(" ")[0]}</button>`).join("")}
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){if(g.dataset.cat)S.cat=g.dataset.cat;go(g.dataset.go)}});
$("#themeBtn").onclick=()=>{const d=document.documentElement,dark=getComputedStyle(d).colorScheme&&(d.dataset.theme?d.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches);const n=dark?"light":"dark";d.dataset.theme=n;try{localStorage.setItem("bk_theme",n)}catch(e){}};

/* ===== VIEWS ===== */
const spent=()=>db.tx.reduce((a,t)=>a+t.total,0);
function render(){nav();const m=$("#main");({home:vHome,bill:vBill,spp:vSpp,pulsa:vPulsa,hist:vHist})[S.view](m)}

function vHome(m){
 m.innerHTML=`<h1>Halo, Mahasiswa 👋</h1><p class="sub">Bayar semua tagihan dalam satu aplikasi. Semua transaksi hanya simulasi.</p>
 <div class="card hero"><div><small>Saldo BayarKita (simulasi)</small><div class="big">${rp(2500000-spent()>0?2500000-spent():0)}</div></div><div><small>Total transaksi</small><div class="big">${db.tx.length}</div></div></div>
 <h2 style="margin-top:22px">Layanan</h2><div class="grid g4">
 ${Object.entries(cats).map(([k,c])=>`<button class="quick" data-go="bill" data-cat="${k}"><i>${c[0]}</i>${c[1]}</button>`).join("")}
 <button class="quick" data-go="spp"><i>🎓</i>Biaya Kuliah</button><button class="quick" data-go="pulsa"><i>📱</i>Pulsa & Data</button><button class="quick" data-go="hist"><i>🕘</i>Riwayat</button><button class="quick" id="demoBtn"><i>💡</i>Data contoh</button></div>
 <div class="card promo" style="margin-top:18px"><b>🎉 Promo Akhir Tahun</b><br>Bayar tagihan lewat QRIS dan nikmati pengalaman bayar tanpa antre. Coba cek ID 123456789012 untuk tagihan PLN.</div>`;
 $("#demoBtn").onclick=()=>modal(`<h2>Data contoh untuk dicoba</h2><div class="info">PLN: 123456789012, 123456780001<br>PDAM: 987654321001<br>Internet: 555000111222<br>Seminar: SEM2026A01<br>NIM: 202310001234, 202310005678, 202410009999<br>Kode tagihan: 986248962486438<br>HP: 081234567890</div><button class="btn" data-close>Tutup</button>`)}

function vBill(m){
 const c=cats[S.cat];
 m.innerHTML=`<h1>Bayar Tagihan</h1><p class="sub">Pilih layanan, masukkan nomor pelanggan, lalu cek tagihan.</p>
 <div class="tabs" role="group" aria-label="Kategori">${Object.entries(cats).map(([k,v])=>`<button class="tab" data-cat="${k}" aria-pressed="${S.cat===k}">${v[0]} ${v[1]}</button>`).join("")}</div>
 <div class="grid g2"><div class="card"><label for="cid">Nomor pelanggan</label><input id="cid" inputmode="${S.cat==="seminar"?"text":"numeric"}" maxlength="12" placeholder="${c[2]}" autocomplete="off"><div class="err" id="cerr" role="alert"></div><button class="btn" id="cek" style="margin-top:8px">Cek Tagihan</button></div>
 <div id="bres"></div></div>`;
 m.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{S.cat=b.dataset.cat;S.bill=null;render()});
 const inp=$("#cid"),re=()=>S.cat==="seminar"?/^[A-Za-z0-9]{8,12}$/:/^\d{8,12}$/;
 const chk=()=>{const v=inp.value.trim();$("#cerr").textContent=!v?"":re().test(v)?"":(S.cat==="seminar"?"Gunakan 8–12 huruf/angka.":"Hanya angka, 8–12 karakter.");return re().test(v)};
 inp.oninput=chk;inp.onkeydown=e=>{if(e.key==="Enter")$("#cek").click()};
 $("#cek").onclick=()=>{if(!chk()){if(!inp.value.trim())$("#cerr").textContent="Nomor pelanggan wajib diisi.";return toast("Periksa kembali nomor pelanggan","err")}
  const id=S.cat==="seminar"?inp.value.trim().toUpperCase():inp.value.trim();
  $("#bres").innerHTML='<div class="card"><div class="spin"></div><p style="text-align:center">Mengecek tagihan...</p></div>';
  wait(()=>{const b=billData[S.cat][id];if(!b){$("#bres").innerHTML=`<div class="card">❌ <b>Nomor tidak ditemukan.</b><br><span class="sub">Pastikan nomor benar atau coba data contoh di Beranda.</span></div>`;return toast("Nomor pelanggan tidak terdaftar","err")}
   const key=S.cat+":"+id,paid=db.paid[key],tot=b.amount+b.fine;S.bill={key,id,tot,b};
   $("#bres").innerHTML=`<div class="card"><h2>${c[0]} Detail Tagihan</h2>
   <div class="kv"><span>Nama</span><b>${esc(b.name)}</b></div><div class="kv"><span>Alamat/Layanan</span><b>${esc(b.addr)}</b></div><div class="kv"><span>Periode</span><b>${b.period}</b></div>
   <div class="kv"><span>Tagihan pokok</span><b>${rp(b.amount)}</b></div><div class="kv"><span>Denda</span><b>${rp(b.fine)}</b></div><div class="kv"><span>Jatuh tempo</span><b>${fmtD(b.due)}</b></div>
   <div class="kv"><span>Total</span><b class="total">${rp(tot)}</b></div>
   ${paid?'<p><span class="badge b-ok">Sudah lunas</span> Tagihan ini sudah dibayar.</p>':'<button class="btn" id="pay" style="width:100%;margin-top:10px">Bayar Sekarang</button>'}</div>`;
   toast("Tagihan ditemukan","ok");
   if(!paid)$("#pay").onclick=()=>checkout({cat:c[1],title:`${c[1]} – ${b.name}`,ref:id,total:tot,keys:[key]})},1000)}}

function sppRows(nim){const d=sppData[nim];return d.items.map(i=>({id:i,desc:sppDesc[i-1],amt:sppAmt[i-1],key:`spp:${nim}:${i}`}))}
function vSpp(m){
 m.innerHTML=`<h1>Biaya Kuliah / SPP</h1><p class="sub">Masukkan NIM untuk melihat cicilan, atau cari dengan kode tagihan.</p>
 <div class="grid g2"><div class="card"><label for="nim">NIM (12 digit)</label><input id="nim" inputmode="numeric" maxlength="12" placeholder="contoh: 202310001234"><div class="err" id="nerr" role="alert"></div><button class="btn" id="cn">Lihat Tagihan Semester</button></div>
 <div class="card"><label for="kode">Kode tagihan</label><input id="kode" inputmode="numeric" maxlength="15" placeholder="contoh: 986248962486438"><div class="err" id="kerr" role="alert"></div><button class="btn ghost" id="ck">Cari Kode Tagihan</button><div id="kres"></div></div></div>
 <div id="sres" style="margin-top:16px"></div>`;
 if(S.spp)showSpp();
 $("#cn").onclick=()=>{const v=$("#nim").value.trim();
  if(!/^\d{12}$/.test(v)){$("#nerr").textContent="NIM harus 12 digit angka.";return toast("Format NIM tidak valid","err")}
  $("#nerr").textContent="";$("#sres").innerHTML='<div class="skel"></div>';
  wait(()=>{if(!sppData[v]){$("#sres").innerHTML="";$("#nerr").textContent="NIM tidak terdaftar.";return toast("NIM tidak terdaftar","err")}
   S.spp=v;S.sppSel=new Set();showSpp();toast("Tagihan semester ditemukan","ok")},900)};
 $("#ck").onclick=()=>{const v=$("#kode").value.trim();
  if(!/^\d{12,15}$/.test(v)){$("#kerr").textContent="Kode tagihan 12–15 digit angka.";return toast("Kode tagihan tidak valid","err")}
  $("#kerr").textContent="";$("#kres").innerHTML='<div class="spin"></div>';
  wait(()=>{const k=kodeData[v];if(!k){$("#kres").innerHTML="";$("#kerr").textContent="Kode tagihan tidak ditemukan.";return toast("Kode tidak ditemukan","err")}
   const key="kode:"+v,paid=db.paid[key];
   $("#kres").innerHTML=`<div class="info"><b>${v}</b> | ${k.desc} | Semester ${k.sem} | <span class="badge ${paid?"b-ok":"b-no"}">${paid?"Lunas":"Belum Lunas"}</span><br>Jumlah: <b>${rp(k.amount)}</b></div>${paid?"":'<button class="btn" id="paykode">Bayar Sekarang</button>'}`;
   if(!paid)$("#paykode").onclick=()=>checkout({cat:"Biaya Kuliah",title:k.desc+" Sem "+k.sem,ref:v,total:k.amount,keys:[key]})},900)}}
function showSpp(){
 const nim=S.spp,rows=sppRows(nim);
 $("#sres").innerHTML=`<div class="card"><h2>Tagihan ${esc(sppData[nim].name)} (${nim})</h2><div class="tw"><table><thead><tr><th>Pilih</th><th>No</th><th>Deskripsi</th><th>Jumlah</th><th>Status</th></tr></thead><tbody>
 ${rows.map((r,i)=>{const p=db.paid[r.key];return`<tr><td><input type="checkbox" style="width:auto" aria-label="Pilih ${esc(r.desc)}" data-k="${r.key}" ${p?"disabled":""} ${S.sppSel.has(r.key)?"checked":""}></td><td>${i+1}</td><td>${r.desc}</td><td>${rp(r.amt)}</td><td><span class="badge ${p?"b-ok":"b-no"}">${p?"Lunas":"Belum Lunas"}</span></td></tr>`}).join("")}</tbody></table></div>
 <div class="row" style="align-items:center;margin-top:14px"><div>Total dipilih: <span class="total" id="stot">Rp0</span></div><button class="btn" id="spay">Bayar yang Dipilih</button></div></div>`;
 const upd=()=>{$("#stot").textContent=rp(rows.filter(r=>S.sppSel.has(r.key)).reduce((a,r)=>a+r.amt,0))};upd();
 $("#sres").querySelectorAll("[data-k]").forEach(c=>c.onchange=()=>{c.checked?S.sppSel.add(c.dataset.k):S.sppSel.delete(c.dataset.k);upd()});
 $("#spay").onclick=()=>{const sel=rows.filter(r=>S.sppSel.has(r.key));
  if(!sel.length)return toast(rows.every(r=>db.paid[r.key])?"Semua cicilan sudah lunas":"Pilih minimal satu cicilan","err");
  checkout({cat:"Biaya Kuliah",title:`${sel.length} cicilan – ${sppData[nim].name}`,ref:nim,total:sel.reduce((a,r)=>a+r.amt,0),keys:sel.map(r=>r.key)})}}

function detectProv(n){const p4=n.slice(0,4);return Object.keys(providers).find(k=>providers[k].p.includes(p4))}
function vPulsa(m){
 m.innerHTML=`<h1>Isi Pulsa & Paket Data</h1><p class="sub">Provider terdeteksi otomatis dari nomor HP.</p>
 <div class="card"><label for="hp">Nomor HP</label><input id="hp" inputmode="numeric" maxlength="13" placeholder="08xxxxxxxxxx"><div class="err" id="herr" role="alert"></div>
 <label style="margin-top:8px">Provider</label><div class="grid g3" id="provs">${Object.entries(providers).map(([k,v])=>`<button class="prov" data-p="${k}" aria-pressed="${S.prov===k}"><i>${v.i}</i>${k}</button>`).join("")}</div>
 <label style="margin-top:14px">Nominal pulsa</label><div class="grid g3" id="noms">${[10000,25000,50000,100000,200000].map(n=>`<button class="nom" data-n="${n}" aria-pressed="${S.nom===n&&S.paketIdx<0}">${rp(n)}</button>`).join("")}</div>
 <label for="cust" style="margin-top:10px">Atau nominal lain (min Rp5.000)</label><input id="cust" inputmode="numeric" placeholder="contoh: 15000">
 <label style="margin-top:14px">Paket data populer</label><div class="grid g3">${paket.map((p,i)=>`<button class="nom" data-pk="${i}" aria-pressed="${S.paketIdx===i}">${p.n}<br><small>${rp(p.a)}</small></button>`).join("")}</div>
 <div id="prev" class="info" style="margin-top:14px"></div><button class="btn" id="ppay" style="width:100%">Lanjut ke Pembayaran</button></div>`;
 const hp=$("#hp");
 const prev=()=>{const nm=S.paketIdx>=0?paket[S.paketIdx].n:S.nom?"Pulsa "+rp(S.nom):"-";
  $("#prev").innerHTML=`<b>Preview pembelian</b><div class="kv"><span>Nomor tujuan</span><b>${esc(hp.value)||"-"}</b></div><div class="kv"><span>Provider</span><b>${S.prov||"-"}</b></div><div class="kv"><span>Produk</span><b>${nm}</b></div><div class="kv"><span>Harga</span><b>${S.paketIdx>=0?rp(paket[S.paketIdx].a):S.nom?rp(S.nom+1500):"-"}</b></div>`};
 const valid=()=>{const v=hp.value;const ok=/^08\d{8,11}$/.test(v);$("#herr").textContent=!v?"":ok?"":"Nomor harus 10–13 digit dan diawali 08.";return ok};
 const sel=(sel,fn)=>m.querySelectorAll(sel).forEach(b=>b.onclick=()=>{fn(b);render2()});
 const render2=()=>{m.querySelectorAll("[data-p]").forEach(b=>b.setAttribute("aria-pressed",S.prov===b.dataset.p));m.querySelectorAll("[data-n]").forEach(b=>b.setAttribute("aria-pressed",S.nom===+b.dataset.n&&S.paketIdx<0));m.querySelectorAll("[data-pk]").forEach(b=>b.setAttribute("aria-pressed",S.paketIdx===+b.dataset.pk));prev()};
 hp.oninput=()=>{hp.value=hp.value.replace(/\D/g,"");if(valid()||hp.value.length>=4){const d=detectProv(hp.value);if(d)S.prov=d}render2()};
 sel("[data-p]",b=>S.prov=b.dataset.p);sel("[data-n]",b=>{S.nom=+b.dataset.n;S.paketIdx=-1;$("#cust").value=""});sel("[data-pk]",b=>{S.paketIdx=+b.dataset.pk;S.nom=0});
 $("#cust").oninput=e=>{e.target.value=e.target.value.replace(/\D/g,"");S.nom=+e.target.value||0;S.paketIdx=-1;render2()};
 prev();
 $("#ppay").onclick=()=>{
  if(!valid())return toast("Nomor HP tidak valid","err");
  const det=detectProv(hp.value);
  if(!S.prov)return toast("Pilih provider","err");
  if(det&&det!==S.prov)return toast(`Nomor ini berawalan ${det}, bukan ${S.prov}`,"err");
  let price,name;if(S.paketIdx>=0){price=paket[S.paketIdx].a;name=paket[S.paketIdx].n}else if(S.nom>=5000){price=S.nom+1500;name="Pulsa "+rp(S.nom)}else return toast("Pilih nominal atau paket (min Rp5.000)","err");
  checkout({cat:"Pulsa & Paket",title:`${name} ${S.prov}`,ref:hp.value,total:price,keys:[]})}}

function vHist(m){
 const list=db.tx.filter(t=>(S.filter==="all"||t.cat===S.filter)&&(t.title+t.id+t.ref).toLowerCase().includes(S.q.toLowerCase()));
 const catsAll=[...new Set(db.tx.map(t=>t.cat))];
 m.innerHTML=`<h1>Riwayat Transaksi</h1><p class="sub">Total pengeluaran: <b>${rp(spent())}</b> dari ${db.tx.length} transaksi</p>
 <div class="card"><div class="row" style="align-items:end;margin-bottom:12px"><div><label for="fq">Cari</label><input id="fq" value="${esc(S.q)}" placeholder="Nama, ID, atau referensi"></div>
 <div><label for="ff">Kategori</label><select id="ff"><option value="all">Semua</option>${catsAll.map(c=>`<option ${S.filter===c?"selected":""}>${c}</option>`).join("")}</select></div>
 <button class="btn red" id="clr" ${db.tx.length?"":"disabled"}>Hapus Riwayat</button></div>
 ${list.length?`<div class="tw"><table><thead><tr><th>Waktu</th><th>ID Transaksi</th><th>Layanan</th><th>Metode</th><th>Total</th><th></th></tr></thead><tbody>${list.map(t=>`<tr><td>${new Date(t.time).toLocaleString("id-ID",{dateStyle:"short",timeStyle:"short"})}</td><td>${t.id}</td><td>${esc(t.title)}</td><td>${t.method}</td><td>${rp(t.total)}</td><td><button class="btn ghost" data-r="${t.id}">Struk</button></td></tr>`).join("")}</tbody></table></div>`:'<p style="text-align:center;padding:30px 0;color:var(--mut)">Belum ada transaksi. Coba bayar tagihan pertama Anda.</p>'}</div>`;
 $("#fq").oninput=e=>{S.q=e.target.value;vHist(m);const f=$("#fq");f.focus();f.setSelectionRange(99,99)};
 $("#ff").onchange=e=>{S.filter=e.target.value;vHist(m)};
 m.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>receipt(db.tx.find(t=>t.id===b.dataset.r)));
 $("#clr").onclick=()=>modal(`<h2>Hapus semua riwayat?</h2><p>Semua transaksi dan status lunas akan dihapus dan tidak bisa dikembalikan.</p><div class="row"><button class="btn ghost" data-close>Batal</button><button class="btn red" id="yes">Ya, hapus</button></div>`,()=>{$("#yes").onclick=()=>{db={tx:[],paid:{}};save();closeModal();toast("Riwayat dihapus","ok");S.spp=null;render()}})}

/* ===== MODAL, CHECKOUT, RECEIPT ===== */
let timer=null;
function modal(html,after){$("#modalRoot").innerHTML=`<div class="modal-bg" data-bg><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;after&&after();const f=$("#modalRoot button,#modalRoot input");f&&f.focus()}
function closeModal(){clearInterval(timer);$("#modalRoot").innerHTML=""}
document.addEventListener("click",e=>{if(e.target.matches("[data-close]")||e.target.matches("[data-bg]"))closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

function checkout(o){
 let method=null;
 modal(`<h2>Pembayaran</h2><div class="info"><b>${esc(o.title)}</b><div class="kv"><span>Referensi</span><b>${esc(o.ref)}</b></div><div class="kv"><span>Total</span><b class="total">${rp(o.total)}</b></div></div>
 <label>Metode pembayaran</label>
 <button class="method" data-m="Virtual Account" aria-pressed="false">🏦 <span><b>Virtual Account</b><br><small>BCA, BNI, Mandiri</small></span></button>
 <button class="method" data-m="QRIS" aria-pressed="false">📲 <span><b>QRIS</b><br><small>Scan dengan e-wallet atau m-banking</small></span></button>
 <button class="method" data-m="Teller/Kasir" aria-pressed="false">🏢 <span><b>Bayar di Teller / Kasir</b><br><small>Tunjukkan kode ke petugas</small></span></button>
 <div id="mdet"></div><div class="row" style="margin-top:12px"><button class="btn ghost" data-close>Batal</button><button class="btn" id="go">Bayar Sekarang</button></div>`,()=>{
  const rnd=n=>Array.from({length:n},()=>Math.floor(Math.random()*10)).join("");
  document.querySelectorAll(".method").forEach(b=>b.onclick=()=>{
   method=b.dataset.m;clearInterval(timer);
   document.querySelectorAll(".method").forEach(x=>x.setAttribute("aria-pressed",x===b));
   const d=$("#mdet");
   if(method==="Virtual Account"){o.code="8808"+rnd(12);d.innerHTML=`<div class="info">Nomor Virtual Account<div class="va">${o.code}</div>${Object.entries(banks).map(([k,v])=>`<div><b>${k}:</b> ${v}</div>`).join("")}<small>Masukkan nomor VA lalu konfirmasi nominal.</small></div>`}
   if(method==="QRIS"){o.code="QRIS"+rnd(10);d.innerHTML=`<div class="info" style="text-align:center"><div id="qr" style="display:inline-block;background:#fff;padding:8px;border-radius:8px"></div><div>Berlaku <b id="cd">05:00</b></div></div>`;
    try{new QRCode($("#qr"),{text:o.code+"|"+o.total,width:140,height:140})}catch(e){$("#qr").textContent=o.code}
    let s=300;timer=setInterval(()=>{s--;const c=$("#cd");if(!c)return clearInterval(timer);c.textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");if(s<=0){clearInterval(timer);c.textContent="Kedaluwarsa";toast("QRIS kedaluwarsa, pilih ulang metode","err")}},1000)}
   if(method==="Teller/Kasir"){o.code="TLR-"+rnd(8);d.innerHTML=`<div class="info">Kode pembayaran<div class="va">${o.code}</div><b>Lokasi pembayaran:</b>${lokasi.map(l=>`<div>• ${l}</div>`).join("")}</div>`}
  });
  $("#go").onclick=()=>{
   if(!method)return toast("Pilih metode pembayaran terlebih dahulu","err");
   if(o.keys.some(k=>db.paid[k])){closeModal();return toast("Tagihan sudah lunas","err")}
   if(method==="QRIS"&&$("#cd")&&$("#cd").textContent==="Kedaluwarsa")return toast("QRIS kedaluwarsa","err");
   clearInterval(timer);$(".modal").innerHTML='<div class="spin"></div><p style="text-align:center"><b>Memproses pembayaran...</b></p>';
   wait(()=>{const t={id:"BK"+Date.now().toString().slice(-9),time:Date.now(),cat:o.cat,title:o.title,ref:o.ref,total:o.total,method,code:o.code};
    db.tx.unshift(t);o.keys.forEach(k=>db.paid[k]=1);save();toast("Pembayaran berhasil!","ok");receipt(t,true);
    if(S.view==="spp"&&S.spp)showSpp();if(S.view==="home"||S.view==="hist")render()},1500)};
 })}
function receipt(t,fresh){
 modal(`<div class="receipt"><div class="stamp">${fresh?"✔ PEMBAYARAN BERHASIL":"STRUK PEMBAYARAN"}</div><p style="text-align:center;margin:4px 0 10px">BayarKita (simulasi)</p>
 <div class="kv"><span>ID Transaksi</span><b>${t.id}</b></div><div class="kv"><span>Waktu</span><b>${new Date(t.time).toLocaleString("id-ID")}</b></div><div class="kv"><span>Layanan</span><b>${esc(t.title)}</b></div><div class="kv"><span>Referensi</span><b>${esc(t.ref)}</b></div><div class="kv"><span>Metode</span><b>${t.method}</b></div><div class="kv"><span>Kode bayar</span><b>${t.code||"-"}</b></div><div class="kv"><span>Total</span><b class="total">${rp(t.total)}</b></div><p style="text-align:center;font-size:12px">Bukti ini hanya simulasi, bukan transaksi sungguhan.</p></div>
 <div class="row noprint"><button class="btn ghost" id="prt">Cetak Struk</button><button class="btn" data-close>Selesai</button></div>`,()=>{$("#prt").onclick=()=>window.print()})}

render();
