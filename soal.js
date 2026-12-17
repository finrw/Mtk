/* soal.js: pembuat soal matematika (3 tingkat) dan daftar materi. Dimuat sebelum arab.js dan app.js */
function q(text,answers,correct,explain){return {text,answers,correct,explain};}
/*GEN-START*/
/* ===== Pembuat soal otomatis v2: 20 soal per latihan (10 pilihan ganda + 10 isian), angka acak, tanpa ulang ===== */
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const pick=a=>a[rnd(0,a.length-1)];
function shuffle(a){const r=[...a];for(let i=r.length-1;i>0;i--){const j=rnd(0,i);[r[i],r[j]]=[r[j],r[i]];}return r;}
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,".");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
const pad=n=>String(n).padStart(2,"0");
const near=n=>[n+1,n-1,n+10,n-10,n+100,n-100,n+2,n-2];
const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;};
function perms(a){return a.length<=1?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));}
const toRoman=n=>{let r="";[[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]].forEach(([v,s])=>{while(n>=v){r+=s;n-=v;}});return r;};
function mc(text,correct,wrongs,explain,f=fmt){
  const c=f(correct),w=[];
  wrongs.forEach(x=>{if(typeof x==="number"&&x<0)return;const s=f(x);if(s!==c&&!w.includes(s))w.push(s);});
  if(typeof correct==="number"){for(let k=1;w.length<3&&k<200;k++){for(const x of [correct+k,correct-k]){const s=f(x);if(x>=0&&s!==c&&!w.includes(s)&&w.length<3)w.push(s);}}}
  if(w.length<3)throw new Error("pilihan jawaban kurang: "+text);
  const answers=shuffle([c,...shuffle(w).slice(0,3)]);
  return q(text,answers,answers.indexOf(c),explain);
}
/* spesifikasi soal: dipakai sebagai pilihan ganda ATAU isian */
const S=(text,ans,wrongs,explain,o={})=>({text,ans,wrongs,explain,fill:o.fill!==false,alt:o.alt||[]});
const asMC=sp=>mc(sp.text,sp.ans,sp.wrongs,sp.explain,typeof sp.ans==="number"?fmt:String);
const asFill=sp=>({type:"isian",text:sp.text,answer:String(sp.ans),alts:sp.alt||[],explain:sp.explain});
const NAMA=["Ibu","Ayah","Budi","Sari","Dina","Raka","Tika","Bima","Nana","Dodi"];
const BENDA=["apel","jeruk","kelereng","buku","permen","stiker","pensil","kue","balon","mangga"];
const BARANG=[["buku",3000],["pensil",2000],["penghapus",1500],["penggaris",2500],["buku gambar",4000],["roti",2500]];
const rupiahErr=x=>[x+500,x-500,x+1000,x-1000,x+2000,x-2000];

/* ---------- pembanding berat & panjang (dipakai kelas 3 dan 4) ---------- */
const gStr=g=>{const o=[];if(g%1000===0)o.push(`${g/1000} kg`);else{if(g>1000)o.push(`${Math.floor(g/1000)} kg ${g%1000} gram`);if(g%100===0)o.push(`${g/100} ons`);}o.push(`${fmt(g)} gram`);return pick(o);};
const cStr=c=>{const o=[];if(c%100===0)o.push(`${c/100} m`);else if(c>100)o.push(`${Math.floor(c/100)} m ${c%100} cm`);o.push(`${c} cm`);return pick(o);};
const heavyMk=()=>{const vals=shuffle([3,4,5,6,7,8,9,10,12,15,18,20,25,30,35,40]).slice(0,4).map(x=>x*100);const heavy=Math.random()<.5,t=heavy?Math.max(...vals):Math.min(...vals);const strs=vals.map(gStr);const ans=strs[vals.indexOf(t)];return S(`Manakah yang paling ${heavy?"berat":"ringan"}?`,ans,strs.filter((s,i)=>vals[i]!==t),`Dalam gram: ${strs.map((s,i)=>`${s} = ${fmt(vals[i])} gram`).join("; ")}. Yang paling ${heavy?"berat":"ringan"} adalah ${ans}.`,{fill:false});};
const longMk=()=>{const vals=shuffle([60,80,90,120,150,175,180,200,230,250,300,340,400]).slice(0,4);const long=Math.random()<.5,t=long?Math.max(...vals):Math.min(...vals);const strs=vals.map(cStr);const ans=strs[vals.indexOf(t)];return S(`Manakah yang paling ${long?"panjang":"pendek"}?`,ans,strs.filter((s,i)=>vals[i]!==t),`Dalam cm: ${strs.map((s,i)=>`${s} = ${vals[i]} cm`).join("; ")}. Yang paling ${long?"panjang":"pendek"} adalah ${ans}.`,{fill:false});};
const UNITPOOL=["kilometer","meter","sentimeter","kilogram","gram","liter","menit"];
const toolMk=list=>()=>{const [t,u]=pick(list);return S(t,u,shuffle(UNITPOOL.filter(x=>x!==u)).slice(0,3),`Satuan yang paling tepat adalah ${u}.`,{fill:false});};
const durMk=()=>{const sh=rnd(6,15),sm=pick([0,15,30,45]),dur=pick([30,45,60,75,90,105,120,135,150]),t=sh*60+sm+dur;const eh=Math.floor(t/60),em=t%60;return S(`Pelajaran dimulai pukul ${pad(sh)}.${pad(sm)} dan selesai pukul ${pad(eh)}.${pad(em)}. Berapa menit lamanya?`,dur,[dur+15,dur-15,dur+30,dur-30,dur+60],`Dari ${pad(sh)}.${pad(sm)} sampai ${pad(eh)}.${pad(em)} adalah ${dur} menit.`);};

/* ---------- KELAS 3: Operasi Hitung ---------- */
const H=[
 ()=>{const a=rnd(150,799),b=rnd(150,799),s=a+b;return S(`${fmt(a)} + ${fmt(b)} = ...`,s,near(s),`${fmt(a)} + ${fmt(b)} = ${fmt(s)}.`);},
 ()=>{const a=rnd(500,999),b=rnd(111,a-120),s=a-b;return S(`${a} − ${b} = ...`,s,near(s),`${a} − ${b} = ${s}.`);},
 ()=>{const a=rnd(12,99),b=rnd(3,9),p=a*b;return S(`${a} × ${b} = ...`,p,[p+10,p-10,p+100,p-100,p+b,p-b],`${a} × ${b} = ${p}.`);},
 ()=>{const d=rnd(2,9),r=rnd(12,99);return S(`${d*r} ÷ ${d} = ...`,r,near(r),`${d*r} ÷ ${d} = ${r}.`);},
 ()=>{const a=rnd(120,480),b=rnd(130,450);return S(`${a} + ... = ${a+b}`,b,near(b),`${a+b} − ${a} = ${b}, jadi ${a} + ${b} = ${a+b}.`);},
 ()=>{const b=rnd(111,450),c=rnd(120,500);return S(`... − ${b} = ${c}`,b+c,near(b+c),`Bilangan awal = ${c} + ${b} = ${b+c}.`);},
 ()=>{const a=rnd(6,15),b=rnd(3,9);return S(`${a} × ... = ${a*b}`,b,near(b),`${a*b} ÷ ${a} = ${b}.`);},
 ()=>{const d=rnd(3,9),r=rnd(8,25);return S(`... ÷ ${d} = ${r}`,d*r,near(d*r),`${r} × ${d} = ${d*r}.`);},
 ()=>{const a=rnd(10,60),b=rnd(2,9),c=rnd(2,9),r=a+b*c;return S(`${a} + ${b} × ${c} = ...`,r,[(a+b)*c,a+b+c,r+10,r-10,a*b+c],`Kerjakan perkalian dulu: ${b} × ${c} = ${b*c}, lalu ${a} + ${b*c} = ${r}.`);},
 ()=>{const b=rnd(3,9),c=rnd(3,9),e=rnd(8,45),a=b*c+e;return S(`${a} − ${b} × ${c} = ...`,e,[a-b-c,e+10,e-10,e+b,e-b],`Kerjakan perkalian dulu: ${b} × ${c} = ${b*c}, lalu ${a} − ${b*c} = ${e}.`);},
 ()=>{const a=rnd(10,60),d=rnd(2,9),r=rnd(3,12),t=a+r;return S(`${a} + ${d*r} ÷ ${d} = ...`,t,[a+d*r,t+10,t-10,t+d,t-d],`Kerjakan pembagian dulu: ${d*r} ÷ ${d} = ${r}, lalu ${a} + ${r} = ${t}.`);},
 ()=>{const n=pick(NAMA),it=pick(BENDA),a=rnd(120,480),b=rnd(120,450);return S(`${n} menjual ${a} ${it} pada pagi hari dan ${b} ${it} pada siang hari. Berapa ${it} yang terjual seluruhnya?`,a+b,near(a+b),`${a} + ${b} = ${a+b} ${it}.`);},
 ()=>{const it=pick(BENDA),k=rnd(3,8),m=rnd(6,24),x=rnd(3,m*k-10),t=k*m-x;return S(`Ibu membeli ${k} kotak ${it}, setiap kotak berisi ${m} buah. Sebanyak ${x} buah rusak. Berapa buah ${it} yang masih bagus?`,t,near(t),`${k} × ${m} = ${k*m}, lalu ${k*m} − ${x} = ${t} buah.`);},
 ()=>{const it=pick(BENDA),d=rnd(3,8),r=rnd(4,12),t=rnd(2,9);return S(`${d*r} ${it} dibagi sama banyak kepada ${d} anak. Kemudian setiap anak mendapat tambahan ${t} ${it}. Berapa ${it} yang dimiliki setiap anak sekarang?`,r+t,near(r+t),`${d*r} ÷ ${d} = ${r}, lalu ${r} + ${t} = ${r+t} ${it}.`);},
 ()=>{const n=pick(["Budi","Sari","Dina","Raka"]),n2=pick(["Tika","Bima","Nana","Dodi"]),a=rnd(250,900),d=rnd(35,200),more=Math.random()<.5,t=more?a+d:a-d;return S(`${n} punya ${a} kelereng. ${n2} punya ${d} kelereng ${more?"lebih banyak":"lebih sedikit"} daripada ${n}. Berapa kelereng ${n2}?`,t,near(t),`${a} ${more?"+":"−"} ${d} = ${t} kelereng.`);},
 ()=>{const [br,p]=pick(BARANG),k=rnd(2,6),tot=p*k,pay=(Math.floor(tot/10000)+1)*10000,x=pay-tot;return S(`Harga 1 ${br} Rp ${fmt(p)}. Dina membeli ${k} ${br} dan membayar dengan uang Rp ${fmt(pay)}. Berapa rupiah kembaliannya?`,x,rupiahErr(x),`${k} × ${fmt(p)} = ${fmt(tot)}. Kembalian: ${fmt(pay)} − ${fmt(tot)} = ${fmt(x)}.`);},
 ()=>{const s=rnd(2,40),d=rnd(3,12),up=Math.random()<.7,t=i=>up?s+i*d:s+6*d-i*d,a=t(4);return S(`Lanjutkan pola bilangan ini: ${t(0)}, ${t(1)}, ${t(2)}, ${t(3)}, ...`,a,[a+1,a-1,a+d,a-d,a+2,a-2],`Polanya ${up?"bertambah":"berkurang"} ${d}, jadi bilangan berikutnya ${a}.`);},
 ()=>{const n=rnd(110,989),p=pick([10,100]),a=Math.round(n/p)*p;return S(`Bulatkan ${n} ke ${p===10?"puluhan":"ratusan"} terdekat = ...`,a,[Math.floor(n/p)*p,Math.ceil(n/p)*p,a+p,a-p,n],`${n} dibulatkan ke ${p===10?"puluhan":"ratusan"} terdekat menjadi ${a}.`);},
 ()=>{const ds=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3),w=[100,10,1],nm=["ratusan","puluhan","satuan"],num=ds[0]*100+ds[1]*10+ds[2],pos=rnd(0,2),d=ds[pos],val=d*w[pos];return S(`Nilai angka ${d} pada ${num} adalah ...`,val,[0,1,2].filter(i=>i!==pos).map(i=>d*w[i]),`Angka ${d} berada di tempat ${nm[pos]}, nilainya ${val}.`);},
 ()=>{const ds=shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,3),ps=shuffle(perms(ds).filter(p=>p[0]!==0)).slice(0,4).map(p=>+p.join("")),big=Math.random()<.5,a=big?Math.max(...ps):Math.min(...ps);return S(`Bilangan ${big?"terbesar":"terkecil"} adalah ...`,a,ps.filter(x=>x!==a),`${a} adalah yang ${big?"terbesar":"terkecil"} di antara ${ps.join(", ")}.`,{fill:false});},
 ()=>{const x=rnd(25,240),t=pick([["Setengah dari",2*x,x],["Dua kali",x,2*x],["Tiga kali",x,3*x],["Seperempat dari",4*x,x]]);return S(`${t[0]} ${t[1]} adalah ...`,t[2],near(t[2]),`${t[0]} ${t[1]} adalah ${t[2]}.`);},
 ()=>{const a=rnd(200,950),b=rnd(100,a-50);return S(`Selisih ${a} dan ${b} adalah ...`,a-b,near(a-b),`${a} − ${b} = ${a-b}.`);},
 ()=>{const m=rnd(12,48),k=rnd(3,9);return S(`Satu bungkus berisi ${m} permen. Ibu membeli ${k} bungkus. Berapa permen seluruhnya?`,m*k,[m*k+10,m*k-10,m*k+m,m*k-m,m+k],`${k} × ${m} = ${m*k} permen.`);},
 ()=>{const it=pick(BENDA),d=rnd(3,9),r=rnd(6,20);return S(`${d*r} ${it} dimasukkan ke ${d} kotak sama banyak. Berapa ${it} dalam setiap kotak?`,r,near(r),`${d*r} ÷ ${d} = ${r} ${it}.`);}
];

/* ---------- KELAS 3: Berat dan Panjang ---------- */
const TOOLS3=[["Panjang pensil paling tepat diukur dengan satuan ...","sentimeter"],["Panjang lapangan sekolah paling tepat diukur dengan satuan ...","meter"],["Berat sebutir telur paling tepat diukur dengan satuan ...","gram"],["Berat sekarung beras paling tepat diukur dengan satuan ...","kilogram"],["Jarak antara dua kota paling tepat diukur dengan satuan ...","kilometer"]];
const U3=[
 ()=>{const n=rnd(2,40);return S(`${n} m = ... cm`,n*100,[n*10,n*1000,n*100+10,n*100-10],`1 m = 100 cm, jadi ${n} m = ${fmt(n*100)} cm.`);},
 ()=>{const n=rnd(2,40);return S(`${fmt(n*100)} cm = ... m`,n,[n*10,n*100,n+1,n-1,n+10],`${fmt(n*100)} ÷ 100 = ${n} m.`);},
 ()=>{const a=rnd(1,9),b=rnd(5,95);return S(`${a} m ${b} cm = ... cm`,a*100+b,[a*10+b,a*1000+b,a*100+b*10,a*100+b+10],`${a} m = ${a*100} cm, lalu ${a*100} + ${b} = ${a*100+b} cm.`);},
 ()=>{const a=rnd(1,9),b=rnd(5,95);return S(`${a*100+b} cm = ... m ... cm`,`${a} m ${b} cm`,[`${b} m ${a} cm`,`${a} m ${b+10>99?b-10:b+10} cm`,`${a*10} m ${b} cm`,`${a+1} m ${b} cm`],`${a*100+b} cm = ${a} m ${b} cm.`,{fill:false});},
 ()=>{const n=rnd(2,20);return S(`${n} kg = ... gram`,n*1000,[n*100,n*10,n*10000,n*1000+100],`1 kg = 1.000 gram, jadi ${n} kg = ${fmt(n*1000)} gram.`);},
 ()=>{const n=rnd(2,20);return S(`${fmt(n*1000)} gram = ... kg`,n,[n*10,n*100,n+1,n-1,n+10],`${fmt(n*1000)} ÷ 1.000 = ${n} kg.`);},
 ()=>{const n=rnd(2,20);return S(`${n} kg = ... ons`,n*10,[n*100,n*1000,n,n*10+10],`1 kg = 10 ons, jadi ${n} kg = ${n*10} ons.`);},
 ()=>{const n=rnd(2,40);return S(`${n} ons = ... gram`,n*100,[n*10,n*1000,n,n*100+100],`1 ons = 100 gram, jadi ${n} ons = ${fmt(n*100)} gram.`);},
 ()=>{const n=rnd(2,40);return S(`${fmt(n*100)} gram = ... ons`,n,[n*10,n*100,n+1,n-1,n+10],`${fmt(n*100)} ÷ 100 = ${n} ons.`);},
 ()=>{const a=rnd(1,9),b=rnd(1,19)*50;return S(`${a} kg ${b} gram = ... gram`,a*1000+b,[a*100+b,a*10000+b,a*1000+b*10,a*1000+b+100],`${a} kg = ${fmt(a*1000)} gram, lalu ${fmt(a*1000)} + ${b} = ${fmt(a*1000+b)} gram.`);},
 ()=>{const k=rnd(0,4),[sym,g]=pick([["½",500],["¼",250],["¾",750]]),t=k*1000+g;return S(`${k?k+" ":""}${sym} kg = ... gram`,t,[t+100,t-100,t*10,t/10,t+500],`${k?k+" kg = "+fmt(k*1000)+" gram, ditambah ":""}${sym} kg = ${g} gram. Jumlahnya ${fmt(t)} gram.`);},
 ()=>{const x=rnd(3,18)*50,y=rnd(3,18)*50;return S(`Ibu membeli ${x} gram tepung dan ${y} gram gula. Berapa gram berat seluruh belanjaan?`,x+y,[x+y+50,x+y-50,x+y+100,x+y-100,x+y+500],`${x} + ${y} = ${x+y} gram.`);},
 ()=>{const a=rnd(1,5),b=rnd(4,18)*50,t=a*1000+b;return S(`Sebuah tas berisi buku seberat ${a} kg dan botol minum seberat ${b} gram. Berapa gram berat seluruh isi tas?`,t,[a*100+b,a*10000+b,t+100,t-100,a+b],`${a} kg = ${fmt(a*1000)} gram, lalu ${fmt(a*1000)} + ${b} = ${fmt(t)} gram.`);},
 ()=>{const a=rnd(1,9),b=rnd(1,9),t=(a+b)*100;return S(`Ibu membeli ${a} ons garam dan ${b} ons gula. Berapa gram belanjaan Ibu?`,t,[a+b,(a+b)*10,(a+b)*1000,t+100,t-100],`${a} + ${b} = ${a+b} ons, dan ${a+b} ons = ${fmt(t)} gram.`);},
 ()=>{const m=rnd(2,9),c=rnd(15,m*100-50),t=m*100-c;return S(`Seutas tali panjangnya ${m} m. Tali itu dipotong ${c} cm. Berapa cm sisa tali?`,t,[m*100+c,t+10,t-10,t+100,m-c<0?t+1:m-c],`${m} m = ${m*100} cm, lalu ${m*100} − ${c} = ${t} cm.`);},
 ()=>{const a=rnd(1,5),b=rnd(20,90),t=a*100+b;return S(`Kain biru panjangnya ${a} m dan kain merah ${b} cm. Jika disambung, berapa cm panjang seluruhnya?`,t,[a+b,a*10+b,a*1000+b,t+10,t-10],`${a} m = ${a*100} cm, lalu ${a*100} + ${b} = ${t} cm.`);},
 ()=>{const p=pick([12000,14000,16000,18000]),k=rnd(2,5);return S(`Harga 1 kg gula Rp ${fmt(p)}. Ibu membeli ${k} kg. Berapa rupiah yang harus dibayar?`,p*k,rupiahErr(p*k),`${k} × ${fmt(p)} = ${fmt(p*k)}.`);},
 ()=>{const p=pick([1500,2000,2500,3000]),g=pick([200,300,400,500,600]),t=p*g/100;return S(`Harga 1 ons kacang Rp ${fmt(p)}. Ibu membeli ${g} gram. Berapa rupiah yang harus dibayar?`,t,rupiahErr(t),`${g} gram = ${g/100} ons, lalu ${g/100} × ${fmt(p)} = ${fmt(t)}.`);},
 ()=>{const a=pick([2,4,5,10,20,25]),ks=[];for(let k=2;k<=20;k++)if((a*k)%10===0)ks.push(k);const k=pick(ks),t=a*k/10;return S(`Satu bungkus gula berisi ${a} ons. Ada ${k} bungkus. Berapa kg seluruh gula?`,t,[t+1,t-1,t*10,a*k,t+2],`${a} × ${k} = ${a*k} ons, dan ${a*k} ons = ${t} kg.`);},
 ()=>{const h=rnd(1,5),m=pick([15,20,30,40,45,50]),t=h*60+m;return S(`${h} jam ${m} menit = ... menit`,t,[h*100+m,t+10,t-10,t+30,h*60],`${h} jam = ${h*60} menit, lalu ${h*60} + ${m} = ${t} menit.`);},
 durMk,heavyMk,longMk,toolMk(TOOLS3)
];

/* ---------- KELAS 4: Bilangan Besar ---------- */
const B=[
 ()=>{const ds=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,5),w=[10000,1000,100,10,1],nm=["puluh ribuan","ribuan","ratusan","puluhan","satuan"],num=ds.reduce((s,d,i)=>s+d*w[i],0),pos=rnd(0,4),d=ds[pos],val=d*w[pos];return S(`Nilai angka ${d} pada ${fmt(num)} adalah ...`,val,[0,1,2,3,4].filter(i=>i!==pos).map(i=>d*w[i]),`Angka ${d} berada di tempat ${nm[pos]}, nilainya ${fmt(val)}.`);},
 ()=>{const a=rnd(1200,48000),b=rnd(1200,48000),s=a+b;return S(`${fmt(a)} + ${fmt(b)} = ...`,s,[s+100,s-100,s+1000,s-1000,s+10,s-10],`${fmt(a)} + ${fmt(b)} = ${fmt(s)}.`);},
 ()=>{const a=rnd(10000,90000),b=rnd(1500,a-1000),s=a-b;return S(`${fmt(a)} − ${fmt(b)} = ...`,s,[s+100,s-100,s+1000,s-1000,s+10,s-10],`${fmt(a)} − ${fmt(b)} = ${fmt(s)}.`);},
 ()=>{const a=rnd(120,999),b=rnd(3,9),p=a*b;return S(`${a} × ${b} = ...`,p,[p+10,p-10,p+100,p-100,p+1000,p-1000],`${a} × ${b} = ${fmt(p)}.`);},
 ()=>{const a=rnd(12,60),b=rnd(11,40),p=a*b;return S(`${a} × ${b} = ...`,p,[p+10,p-10,p+100,p-100,p+a,p-b],`${a} × ${b} = ${fmt(p)}.`);},
 ()=>{const d=rnd(3,9),r=rnd(40,250);return S(`${fmt(d*r)} ÷ ${d} = ...`,r,near(r),`${fmt(d*r)} ÷ ${d} = ${r}.`);},
 ()=>{const d=rnd(11,25),r=rnd(10,60);return S(`${fmt(d*r)} ÷ ${d} = ...`,r,near(r),`${fmt(d*r)} ÷ ${d} = ${r}.`);},
 ()=>{const p=pick([100,1000]),n=rnd(1100,98999),a=Math.round(n/p)*p;return S(`Bulatkan ${fmt(n)} ke ${p===100?"ratusan":"ribuan"} terdekat = ...`,a,[Math.floor(n/p)*p,Math.ceil(n/p)*p,a+p,a-p,n],`${fmt(n)} dibulatkan ke ${p===100?"ratusan":"ribuan"} terdekat menjadi ${fmt(a)}.`);},
 ()=>{const k=rnd(2,90)*1000,b=Math.random()<.5;return S(`Bilangan ${b?"sebelum":"sesudah"} ${fmt(k)} adalah ...`,b?k-1:k+1,[b?k+1:k-1,b?k-10:k+10,b?k-100:k+100,k],`Bilangan ${b?"sebelum":"sesudah"} ${fmt(k)} adalah ${fmt(b?k-1:k+1)}.`);},
 ()=>{const a=rnd(1,9),b=rnd(1,9),c=rnd(1,9),d=rnd(1,9),n=a*1000+b*100+c*10+d;return S(`${fmt(a*1000)} + ${b*100} + ${c*10} + ${d} = ...`,n,[n+10,n-10,n+100,n-100,a*100+b*10+c+d],`${fmt(a*1000)} + ${b*100} + ${c*10} + ${d} = ${fmt(n)}.`);},
 ()=>{const ds=shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,4),ps=shuffle(perms(ds).filter(p=>p[0]!==0)).slice(0,4).map(p=>+p.join("")),big=Math.random()<.5,a=big?Math.max(...ps):Math.min(...ps);return S(`Bilangan ${big?"terbesar":"terkecil"} adalah ...`,a,ps.filter(x=>x!==a),`${fmt(a)} adalah yang ${big?"terbesar":"terkecil"} di antara ${ps.map(fmt).join(", ")}.`,{fill:false});},
 ()=>{const base=rnd(15,35)*100,set=new Set();while(set.size<3)set.add(base+rnd(-3,3)*100+rnd(-3,3)*10);const n=[...set],asc=[...n].sort((a,b)=>a-b),desc=[...asc].reverse(),line=a=>a.map(fmt).join(", ");const rest=perms(asc).map(line).filter(s=>s!==line(asc)&&s!==line(desc));return S(`Urutan dari terkecil: ${line(shuffle(n))}`,line(asc),[line(desc),...shuffle(rest).slice(0,2)],`Urutannya ${line(asc)}.`,{fill:false});},
 ()=>{const a=rnd(2500,48000),b=rnd(2500,48000),s=a+b;return S(`Pada hari Senin ada ${fmt(a)} penumpang kereta dan hari Selasa ${fmt(b)} penumpang. Berapa jumlah penumpang kedua hari itu?`,s,[s+100,s-100,s+1000,s-1000],`${fmt(a)} + ${fmt(b)} = ${fmt(s)} penumpang.`);},
 ()=>{const a=rnd(120,950),k=rnd(3,9),t=a*k;return S(`Sebuah pabrik membuat ${a} botol setiap hari. Berapa botol yang dibuat dalam ${k} hari?`,t,[t+100,t-100,t+a,t-a,a+k],`${a} × ${k} = ${fmt(t)} botol.`);},
 ()=>{const d=rnd(11,25),r=rnd(10,40);return S(`Ada ${fmt(d*r)} kursi disusun dalam baris, tiap baris ${d} kursi. Berapa banyak baris?`,r,near(r),`${fmt(d*r)} ÷ ${d} = ${r} baris.`);},
 ()=>{const a=rnd(1250,4800),b=rnd(500,a-300),t=a-b;return S(`Sekolah A memiliki ${fmt(a)} siswa dan sekolah B memiliki ${fmt(b)} siswa. Berapa selisih jumlah siswanya?`,t,[t+100,t-100,t+10,t-10,a+b],`${fmt(a)} − ${fmt(b)} = ${fmt(t)} siswa.`);},
 ()=>{const a=rnd(3000,9000),b=rnd(500,2500),c=rnd(500,2500),t=a-b+c;return S(`Toko memiliki ${fmt(a)} buku. Terjual ${fmt(b)} buku, lalu datang kiriman ${fmt(c)} buku. Berapa buku sekarang?`,t,[a+b+c,a-b-c,t+100,t-100,t+1000],`${fmt(a)} − ${fmt(b)} + ${fmt(c)} = ${fmt(t)} buku.`);},
 ()=>{const a=rnd(2000,9000),b=rnd(1500,6000);return S(`${fmt(a)} + ... = ${fmt(a+b)}`,b,[b+100,b-100,b+1000,b-1000,b+10],`${fmt(a+b)} − ${fmt(a)} = ${fmt(b)}.`);},
 ()=>{const n=rnd(4,99);return S(`Angka Romawi ${toRoman(n)} sama dengan ...`,n,[n+1,n-1,n+10,n-10,n+5],`${toRoman(n)} sama dengan ${n}.`);},
 ()=>{const n=rnd(6,99);return S(`Bilangan ${n} ditulis dengan angka Romawi ...`,toRoman(n),[toRoman(n+1),toRoman(n-1),toRoman(n+10),toRoman(n-5)],`${n} ditulis ${toRoman(n)}.`);}
];

/* ---------- KELAS 4: Pecahan ---------- */
const KATA=["nol","satu","dua","tiga","empat","lima","enam","tujuh","delapan","sembilan"];
const BASEFR=[[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5]];
const F=[
 ()=>{const b=rnd(3,9),a=rnd(1,b-1);return S(`${a}/${b} dibaca ...`,cap(`${KATA[a]} per ${KATA[b]}`),[cap(`${KATA[b]} per ${KATA[a]}`),cap(`${KATA[a]} dan ${KATA[b]}`),cap(`${KATA[b]} dan ${KATA[a]}`)],`${a}/${b} dibaca ${KATA[a]} per ${KATA[b]}.`,{fill:false});},
 ()=>{const b=rnd(3,9),a=rnd(1,b-1);return S(`${cap(KATA[a])} per ${KATA[b]} ditulis dengan pecahan ...`,`${a}/${b}`,[`${b}/${a}`,`${a}/${b+1}`,`${a+1}/${b}`,`${a}/${b-1}`],`${cap(KATA[a])} per ${KATA[b]} ditulis ${a}/${b}.`);},
 ()=>{const [a,b]=pick(BASEFR),k=rnd(2,4);const wr=[[a+k,b+k],[a*k,b+k],[a+1,b*k],[a,b*k],[a*k,b],[a+k,b*k]].filter(([x,y])=>x*b!==y*a).map(([x,y])=>`${x}/${y}`);return S(`Pecahan yang senilai dengan ${a}/${b} adalah ...`,`${a*k}/${b*k}`,wr,`${a}/${b} sama dengan ${a*k}/${b*k} (pembilang dan penyebut sama-sama dikali ${k}).`,{fill:false});},
 ()=>{const [a,b]=pick(BASEFR),k=rnd(2,5);return S(`${a}/${b} = ${a*k}/...`,b*k,[b*k+1,b*k-1,b+k,b*k+k,a*k],`Pembilang dikali ${k}, maka penyebut juga dikali ${k}: ${b} × ${k} = ${b*k}.`);},
 ()=>{const d=rnd(3,9),x=rnd(1,d-1);let y=rnd(1,d-1);while(y===x)y=rnd(1,d-1);const big=Math.max(x,y),small=Math.min(x,y);return S(`Mana yang lebih besar: ${x}/${d} atau ${y}/${d}?`,`${big}/${d}`,[`${small}/${d}`,"Sama besar","Tidak bisa dibandingkan"],`Penyebutnya sama, jadi ${big}/${d} lebih besar daripada ${small}/${d}.`,{fill:false});},
 ()=>{const d=rnd(5,12),a=rnd(1,d-2),b=rnd(1,d-1-a),s=a+b;return S(`${a}/${d} + ${b}/${d} = ...`,`${s}/${d}`,[`${s}/${d*2}`,`${a*b}/${d}`,`${s}/${d+1}`,`${s+1}/${d}`,`${s-1}/${d}`],`Penyebut sama, jadi pembilang dijumlahkan: ${a} + ${b} = ${s}. Hasilnya ${s}/${d}.`);},
 ()=>{const d=rnd(5,12),a=rnd(3,d-1),b=rnd(1,a-1),s=a-b;return S(`${a}/${d} − ${b}/${d} = ...`,`${s}/${d}`,[`${s}/${d-1}`,`${a+b}/${d}`,`${s+1}/${d}`,`${s}/${d*2}`],`Penyebut sama, jadi pembilang dikurangkan: ${a} − ${b} = ${s}. Hasilnya ${s}/${d}.`);},
 ()=>{const b=rnd(2,6),a=rnd(1,b-1),m=rnd(2,12),t=a*m;return S(`${a}/${b} dari ${b*m} adalah ...`,t,[m,t+b,t-1,t+1,t+m],`${b*m} ÷ ${b} = ${m}, lalu ${m} × ${a} = ${t}.`);},
 ()=>{const b=rnd(2,6),a=rnd(1,b-1),m=rnd(3,10),n=b*m,t=a*m;return S(`Ibu punya ${n} kue. ${a}/${b} dari kue itu diberikan kepada tetangga. Berapa kue yang diberikan?`,t,[n-t,t+1,t-1,m,t+b],`${n} ÷ ${b} = ${m}, lalu ${m} × ${a} = ${t} kue.`);},
 ()=>{const b=rnd(3,6),a=rnd(1,b-1),m=rnd(3,10),n=b*m,t=n-a*m;return S(`Ada ${n} kelereng. ${a}/${b} dari kelereng itu berwarna merah. Berapa kelereng yang tidak merah?`,t,[a*m,t+1,t-1,m,t+b],`Yang merah ${a}/${b} × ${n} = ${a*m}, sisanya ${n} − ${a*m} = ${t} kelereng.`);},
 ()=>{const [a,b]=pick(BASEFR),k=rnd(2,4);const wr=[[a*k,b],[a+k,b+k],[a*k,b+k],[a+1,b*k],[a,b*k]].filter(([x,y])=>x*b!==y*a&&!(x===a*k&&y===b*k)).map(([x,y])=>`${x}/${y}`);return S(`${a*k}/${b*k} disederhanakan menjadi ...`,`${a}/${b}`,wr,`${a*k} ÷ ${k} = ${a} dan ${b*k} ÷ ${k} = ${b}, jadi ${a}/${b}.`);},
 ()=>{const n=rnd(3,8);return S(`Satu pizza dibagi ${n} sama besar. Satu potong adalah ...`,`1/${n}`,[`1/${n+1}`,`1/${n-1}`,`${n}/1`],`Satu dari ${n} bagian yang sama besar adalah 1/${n}.`);},
 ()=>{const n=rnd(4,9);let x=rnd(1,n-1);while(2*x===n)x=rnd(1,n-1);const it=pick(["roti","kue","cokelat"]);return S(`Sebuah ${it} dipotong menjadi ${n} bagian sama besar. ${x} bagian dimakan. Pecahan bagian yang dimakan adalah ...`,`${x}/${n}`,[`${n-x}/${n}`,`${n}/${x}`,`${x}/${n+1}`,`${x}/${n-x}`],`${x} dari ${n} bagian ditulis ${x}/${n}.`);},
 ()=>{const d=rnd(3,9),a=rnd(1,d-1),t=d-a;return S(`Sebuah dinding dicat ${a}/${d} bagian dengan warna merah. Pecahan bagian yang belum dicat adalah ...`,`${t}/${d}`,[`${a}/${d}`,`${t}/${d+1}`,`${d}/${t}`,`${t+1}/${d}`],`Seluruhnya ${d}/${d}. ${d}/${d} − ${a}/${d} = ${t}/${d}.`);},
 ()=>{const d=rnd(4,9),xs=shuffle([...Array(d-1).keys()].map(i=>i+1)).slice(0,3).sort((a,b)=>a-b),line=a=>a.map(x=>`${x}/${d}`).join(", "),desc=[...xs].reverse(),rest=perms(xs).filter(p=>line(p)!==line(xs)&&line(p)!==line(desc)).map(line);return S(`Urutan dari yang terkecil: ${line(shuffle(xs))}`,line(xs),[line(desc),...shuffle(rest).slice(0,2)],`Penyebut sama, jadi bandingkan pembilangnya: ${line(xs)}.`,{fill:false});},
 ()=>{const [a,b,tot,u1,u2]=pick([[1,2,60,"jam","menit"],[1,4,60,"jam","menit"],[3,4,60,"jam","menit"],[1,2,1000,"kg","gram"],[1,4,1000,"kg","gram"],[3,4,1000,"kg","gram"],[1,2,1000,"liter","mL"],[1,4,1000,"liter","mL"],[1,2,100,"meter","cm"],[1,4,100,"meter","cm"]]),t=a*tot/b;return S(`${a}/${b} ${u1} = ... ${u2}`,t,[t*2,t/2,t+10,t-10,tot-t],`1 ${u1} = ${fmt(tot)} ${u2}, jadi ${a}/${b} ${u1} = ${fmt(t)} ${u2}.`);}
];

/* ---------- KELAS 4: Faktor dan Kelipatan ---------- */
const pairL=()=>{let a,b;do{a=rnd(3,12);b=rnd(3,15);}while(a===b||b%a===0||a%b===0||lcm(a,b)>120);return [a,b];};
const pairG=()=>{let x,y,g;do{g=rnd(2,9);x=g*rnd(2,8);y=g*rnd(2,8);}while(x===y||gcd(x,y)!==g||x>64||y>64);return [x,y];};
const compo=()=>{let n;do{n=rnd(12,60);}while(isPrime(n));return n;};
const K=[
 ()=>{const k=rnd(3,12),j=rnd(4,12);return S(`Kelipatan ${k} yang ke-${j} adalah ...`,k*j,[k*j+k,k*j-k,k*j+1,k*j-1,k*(j+2)],`${k} × ${j} = ${k*j}.`);},
 ()=>{const k=rnd(3,9),m=rnd(3,9);return S(`Bilangan yang merupakan kelipatan ${k} adalah ...`,k*m,[k*m+1,k*m-1,k*m+2],`${k*m} adalah ${k} × ${m}, jadi ${k*m} kelipatan ${k}.`,{fill:false});},
 ()=>{const n=compo(),fs=[],non=[];for(let i=2;i<n;i++)(n%i===0?fs:non).push(i);const f=pick(fs);return S(`Bilangan yang merupakan faktor dari ${n} adalah ...`,f,shuffle(non).slice(0,3),`${n} ÷ ${f} = ${n/f} tanpa sisa, jadi ${f} adalah faktor dari ${n}.`,{fill:false});},
 ()=>{const n=compo();let c=0;for(let i=1;i<=n;i++)if(n%i===0)c++;return S(`Ada berapa banyak faktor dari ${n}?`,c,[c+1,c-1,c+2,c-2,n/2],`Faktor dari ${n}: ${[...Array(n).keys()].map(i=>i+1).filter(i=>n%i===0).join(", ")}. Banyaknya ${c}.`);},
 ()=>{const [a,b]=pairL(),l=lcm(a,b);return S(`KPK dari ${a} dan ${b} adalah ...`,l,[a*b,a+b,l*2,l+a,l+b,l-a],`Kelipatan persekutuan terkecil dari ${a} dan ${b} adalah ${l}.`);},
 ()=>{const [a,b]=pairG(),g=gcd(a,b);return S(`FPB dari ${a} dan ${b} adalah ...`,g,[g*2,g+1,g-1,a,b,g*3],`Faktor persekutuan terbesar dari ${a} dan ${b} adalah ${g}.`);},
 ()=>{const [a,b]=pairL(),l=lcm(a,b);return S(`Lampu merah menyala setiap ${a} detik dan lampu hijau setiap ${b} detik. Jika keduanya menyala bersama sekarang, keduanya akan menyala bersama lagi setelah ... detik`,l,[a*b===l?l+a:a*b,a+b,l*2,l+a,l-a],`KPK dari ${a} dan ${b} adalah ${l}, jadi menyala bersama lagi setelah ${l} detik.`);},
 ()=>{const [x,y]=pairG(),g=gcd(x,y);return S(`Ada ${x} pensil dan ${y} buku yang akan dibagi sama banyak ke beberapa kelompok tanpa sisa. Paling banyak ada ... kelompok`,g,[g*2,g+1,g-1,Math.min(x,y),g*3],`FPB dari ${x} dan ${y} adalah ${g}, jadi paling banyak ${g} kelompok.`);},
 ()=>{const p=pick([11,13,17,19,23,29,31,37]),cs=shuffle([15,21,25,27,33,35,39,45,49,51]).slice(0,3);return S("Manakah yang merupakan bilangan prima?",p,cs,`${p} hanya habis dibagi 1 dan ${p}, jadi ${p} adalah bilangan prima.`,{fill:false});},
 ()=>{const a=pick([1,10,20,30,40]),b=a+pick([10,12,15]);let c=0;for(let i=a+1;i<b;i++)if(isPrime(i))c++;const l=[];for(let i=a+1;i<b;i++)if(isPrime(i))l.push(i);return S(`Ada berapa bilangan prima di antara ${a} dan ${b}?`,c,[c+1,c-1,c+2,c+3],`Bilangan prima di antara ${a} dan ${b}: ${l.join(", ")}. Banyaknya ${c}.`);},
 ()=>{const [a,b]=pick([[12,18],[12,16],[18,24],[20,30],[24,36],[16,24]]);let c=0;for(let i=1;i<=Math.min(a,b);i++)if(a%i===0&&b%i===0)c++;return S(`Ada berapa banyak faktor persekutuan dari ${a} dan ${b}?`,c,[c+1,c-1,c+2,c+3],`Faktor persekutuan ${a} dan ${b} ada ${c}.`);},
 ()=>{const k=rnd(2,9),line=(...n)=>n.join(", ");return S(`Tiga kelipatan pertama dari ${k} adalah ...`,line(k,2*k,3*k),[line(k,k+1,k+2),line(k,2*k,4*k),line(2*k,3*k,4*k),line(k,k*k,k*k*k)],`Kelipatan ${k}: ${line(k,2*k,3*k)}, ...`,{fill:false});},
 ()=>{const k=rnd(3,9),N=rnd(30,100),t=Math.floor((N-1)/k);return S(`Ada berapa banyak kelipatan ${k} yang kurang dari ${N}?`,t,[t+1,t-1,t+2,N-k],`Kelipatan ${k} sebelum ${N}: ${k}, ${2*k}, ... sampai ${t*k}. Banyaknya ${t}.`);},
 ()=>{const [a,b]=pairL(),l=lcm(a,b);return S(`Bilangan terkecil yang habis dibagi ${a} dan ${b} adalah ...`,l,[a*b===l?l+a:a*b,a+b,l*2,l+a,l-a],`Bilangan terkecil yang habis dibagi ${a} dan ${b} adalah KPK-nya, yaitu ${l}.`);}
];

/* ---------- KELAS 4: Pengukuran ---------- */
const TOOLS4=[["Panjang meja belajar paling tepat diukur dengan satuan ...","sentimeter"],["Jarak antarkota paling tepat diukur dengan satuan ...","kilometer"],["Berat sebutir telur paling tepat diukur dengan satuan ...","gram"],["Berat sekarung beras paling tepat diukur dengan satuan ...","kilogram"],["Isi air dalam galon paling tepat diukur dengan satuan ...","liter"],["Lamanya waktu istirahat sekolah paling tepat diukur dengan satuan ...","menit"]];
const U4=[
 ()=>{const n=rnd(2,40);return S(`${n} km = ... m`,n*1000,[n*100,n*10,n*10000,n*1000+100],`1 km = 1.000 m, jadi ${n} km = ${fmt(n*1000)} m.`);},
 ()=>{const n=rnd(2,40);return S(`${fmt(n*1000)} m = ... km`,n,[n*10,n*100,n+1,n-1,n+10],`${fmt(n*1000)} ÷ 1.000 = ${n} km.`);},
 ()=>{const a=rnd(1,9),b=rnd(1,19)*50;return S(`${a} km ${b} m = ... m`,a*1000+b,[a*100+b,a*10000+b,a*1000+b*10,a*1000+b+100],`${a} km = ${fmt(a*1000)} m, lalu ${fmt(a*1000)} + ${b} = ${fmt(a*1000+b)} m.`);},
 ()=>{const n=rnd(2,30);return S(`${n} ton = ... kg`,n*1000,[n*100,n*10,n*10000,n*1000+100],`1 ton = 1.000 kg, jadi ${n} ton = ${fmt(n*1000)} kg.`);},
 ()=>{const n=rnd(2,30);return S(`${n} liter = ... mL`,n*1000,[n*100,n*10,n*10000,n*1000+100],`1 liter = 1.000 mL, jadi ${n} liter = ${fmt(n*1000)} mL.`);},
 ()=>{const n=rnd(2,30);return S(`${fmt(n*1000)} mL = ... liter`,n,[n*10,n*100,n+1,n-1,n+10],`${fmt(n*1000)} ÷ 1.000 = ${n} liter.`);},
 ()=>{const n=rnd(2,15);return S(`${n} menit = ... detik`,n*60,[n*100,n*50,n*60+60,n*60-60,n*10],`1 menit = 60 detik, jadi ${n} menit = ${n*60} detik.`);},
 ()=>{const h=rnd(1,9),m=pick([10,15,20,25,30,40,45,50]),t=h*60+m;return S(`${h} jam ${m} menit = ... menit`,t,[h*100+m,t+10,t-10,t+30,h*60],`${h} jam = ${h*60} menit, lalu ${h*60} + ${m} = ${t} menit.`);},
 ()=>{const [n,u1,k,u2]=pick([[rnd(2,12),"minggu",7,"hari"],[rnd(2,12),"tahun",12,"bulan"],[rnd(2,9),"hari",24,"jam"]]);return S(`${n} ${u1} = ... ${u2}`,n*k,[n*k+k,n*k-k,n+k,n*k+1,n*k*2],`1 ${u1} = ${k} ${u2}, jadi ${n} ${u1} = ${n*k} ${u2}.`);},
 ()=>{const w=rnd(1,6),d=rnd(1,6);return S(`${w} minggu ${d} hari = ... hari`,w*7+d,[w*10+d,w+d,w*7,w*7+d+7,w*7+d-1],`${w} × 7 = ${w*7}, lalu ${w*7} + ${d} = ${w*7+d} hari.`);},
 ()=>{const d=pick([500,1000,1500,2000,2500]),k=rnd(2,5),t=d*2*k;return S(`Jarak rumah Dina ke sekolah ${fmt(d)} m. Setiap hari ia berjalan pulang-pergi. Berapa meter jarak yang ditempuh dalam ${k} hari?`,t,[d*k,t+d,t-d,t+1000,t-1000],`Sehari ${fmt(d)} × 2 = ${fmt(d*2)} m, lalu × ${k} = ${fmt(t)} m.`);},
 ()=>{const w=pick([20,25,40,50,100]),k=1000/w*rnd(1,4),t=w*k/1000;return S(`Sebuah truk mengangkut ${k} karung beras, setiap karung ${w} kg. Berapa ton berat seluruhnya?`,t,[t+1,t-1,t*10,w*k,t*100].filter(x=>x>0),`${k} × ${w} = ${fmt(w*k)} kg = ${t} ton.`);},
 ()=>{const s=pick([250,500]),k=s===250?4*rnd(1,5):2*rnd(1,8),t=s*k/1000;return S(`Satu botol berisi ${s} mL air. Ada ${k} botol. Berapa liter seluruh air?`,t,[t+1,t-1,t*10,s*k,t*100].filter(x=>x>0),`${k} × ${s} = ${fmt(s*k)} mL = ${t} liter.`);},
 ()=>{const h=rnd(1,3),m=pick([10,15,20,30,40,45]),t=h*60+m;return S(`Film itu berlangsung selama ${h} jam ${m} menit. Berapa menit lamanya film itu?`,t,[h*100+m,t+10,t-10,h*60],`${h} jam = ${h*60} menit, lalu ${h*60} + ${m} = ${t} menit.`);},
 heavyMk,longMk,toolMk(TOOLS4)
];

/* ---------- KELAS 4: Logika Aritmatika ---------- */
const L=[
 ()=>{const s=rnd(2,40),d1=rnd(2,9),d2=rnd(2,9),t=[s];for(let i=0;i<5;i++)t.push(t[i]+(i%2===0?d1:d2));const a=t[4]+d1;return S(`Lanjutkan pola bilangan ini: ${t.join(", ")}, ...`,a,[a+1,a-1,a+d2,a-d1,t[4]+d2],`Pola: +${d1}, +${d2} bergantian. Setelah ${t[4]} ditambah ${d1} menjadi ${a}.`);},
 ()=>{const s=rnd(1,5),r=pick([2,3]),a=s*r**4;return S(`Lanjutkan pola bilangan ini: ${s}, ${s*r}, ${s*r**2}, ${s*r**3}, ...`,a,[a+r,a-r,a*r,a+s*r**3,s*r**3+r],`Setiap bilangan dikali ${r}: ${s*r**3} × ${r} = ${a}.`);},
 ()=>{const j=rnd(1,6),a=(j+4)**2;return S(`Lanjutkan pola bilangan ini: ${j**2}, ${(j+1)**2}, ${(j+2)**2}, ${(j+3)**2}, ...`,a,[a+1,a-1,a+j,(j+3)**2+(2*j+7)+2,a+2],`Bilangan kuadrat: ${j+4} × ${j+4} = ${a}.`);},
 ()=>{const x=rnd(3,20),a=rnd(2,9),b=rnd(3,30);return S(`Aku sebuah bilangan. Jika aku dikali ${a} lalu ditambah ${b}, hasilnya ${x*a+b}. Aku adalah ...`,x,near(x),`${x*a+b} − ${b} = ${x*a}, lalu ${x*a} ÷ ${a} = ${x}.`);},
 ()=>{const x=rnd(3,20),a=rnd(2,9),b=rnd(3,30),n=a*x+b;return S(`Aku sebuah bilangan. Jika aku dikurangi ${b} lalu dibagi ${a}, hasilnya ${x}. Aku adalah ...`,n,near(n),`${x} × ${a} = ${a*x}, lalu ${a*x} + ${b} = ${n}.`);},
 ()=>{const B_=rnd(20,60),Sm=rnd(5,B_-5),s=B_+Sm,d=B_-Sm;return S(`Jumlah dua bilangan adalah ${s} dan selisihnya ${d}. Berapa bilangan yang lebih besar?`,B_,[Sm,B_+5,B_-5,s-d,B_+1],`(${s} + ${d}) ÷ 2 = ${B_}.`);},
 ()=>{const k=rnd(3,5),a=rnd(5,12);return S(`Umur Ayah ${k} kali umur Ani. Jumlah umur mereka ${(k+1)*a} tahun. Berapa tahun umur Ani?`,a,[a+1,a-1,a*k,a+2,(k+1)*a-a],`Umur Ani + Ayah = ${k+1} bagian. ${(k+1)*a} ÷ ${k+1} = ${a} tahun.`);},
 ()=>{const [nm]=pick(BARANG),p=pick([500,750,1000,1500,2000,2500,3000]),a=rnd(3,8),b=rnd(a+1,a+8);return S(`${a} ${nm} harganya Rp ${fmt(a*p)}. Berapa rupiah harga ${b} ${nm}?`,b*p,rupiahErr(b*p),`1 ${nm} = ${fmt(a*p)} ÷ ${a} = ${fmt(p)}. ${b} × ${fmt(p)} = ${fmt(b*p)}.`);},
 ()=>{const p=pick([500,750,1000,1500,2000]),k=rnd(3,15),rem=pick([250,500].filter(x=>x<p)),m=p*k+rem;return S(`Uang Rp ${fmt(m)} dipakai membeli permen seharga Rp ${fmt(p)} per buah. Paling banyak Dina dapat membeli ... permen`,k,[k+1,k-1,k+2,k+3],`${fmt(m)} ÷ ${fmt(p)} = ${k} sisa ${fmt(rem)}, jadi paling banyak ${k} permen.`);},
 ()=>{const d=rnd(4,9),r=rnd(1,d-1),qq=rnd(5,30),n=d*qq+r;return S(`${n} dibagi ${d}, sisanya adalah ...`,r,[qq,r+1,r-1,d,d-r],`${n} = ${d} × ${qq} + ${r}, jadi sisanya ${r}.`);},
 ()=>{const a=rnd(6,15),b=rnd(3,9),d=rnd(2,9),r=rnd(3,12),t=a*b-r;return S(`${a} × ${b} − ${d*r} ÷ ${d} = ...`,t,[t+10,t-10,a*b-d*r,t+d,t-d],`Kerjakan × dan ÷ dulu: ${a*b} dan ${r}. Lalu ${a*b} − ${r} = ${t}.`);},
 ()=>{const a=rnd(5,30),b=rnd(5,30),c=rnd(2,9),t=(a+b)*c;return S(`(${a} + ${b}) × ${c} = ...`,t,[a+b*c,a*c+b,t+c,t-c,t+10],`Kerjakan yang dalam kurung dulu: ${a} + ${b} = ${a+b}, lalu × ${c} = ${t}.`);},
 ()=>{let a,b;do{b=rnd(2,9);a=b*rnd(2,9);}while(a===b||a-b===a/b||a+b===a*b||a+b===a-b);const ops=[["+",a+b],["−",a-b],["×",a*b],["÷",a/b]],[sym,val]=pick(ops);return S(`${a} ... ${b} = ${val}`,sym,["+","−","×","÷"].filter(x=>x!==sym),`${a} ${sym} ${b} = ${val}.`,{fill:false});},
 ()=>{const gen=[()=>{const a=rnd(3,15),b=rnd(3,15);return [`${a} × ${b}`,a*b];},()=>{const a=rnd(20,120),b=rnd(20,120);return [`${a} + ${b}`,a+b];},()=>{const a=rnd(100,220),b=rnd(10,60);return [`${a} − ${b}`,a-b];},()=>{const d=rnd(2,9),r=rnd(20,60);return [`${d*r} ÷ ${d}`,r];}];let e;do{e=gen.map(g=>g());}while(new Set(e.map(x=>x[1])).size<4);const big=Math.random()<.5,t=big?Math.max(...e.map(x=>x[1])):Math.min(...e.map(x=>x[1])),ans=e.find(x=>x[1]===t)[0];return S(`Manakah yang hasilnya paling ${big?"besar":"kecil"}?`,ans,e.filter(x=>x[0]!==ans).map(x=>x[0]),`${e.map(x=>`${x[0]} = ${x[1]}`).join("; ")}. Paling ${big?"besar":"kecil"}: ${ans}.`,{fill:false});},
 ()=>{const [t,r,ans]=pick([["bilangan ganjil + bilangan ganjil","genap","Genap"],["bilangan genap + bilangan genap","genap","Genap"],["bilangan ganjil + bilangan genap","ganjil","Ganjil"],["bilangan ganjil × bilangan ganjil","ganjil","Ganjil"],["bilangan genap × bilangan ganjil","genap","Genap"]]);return S(`Hasil dari ${t} selalu bilangan ...`,ans,["Ganjil","Genap","Nol","Bisa genap atau ganjil"].filter(x=>x!==ans).slice(0,3),`Hasilnya selalu ${r}. Coba dengan contoh bilangan kecil.`,{fill:false});},
 ()=>{const k=rnd(3,12),m=rnd(2,9);return S(`Aku bilangan kelipatan ${k}. Aku lebih besar dari ${k*m} dan kurang dari ${k*(m+2)}. Aku adalah ...`,k*(m+1),[k*m+1,k*(m+1)+1,k*(m+1)-1,k*(m+2)-1],`Kelipatan ${k} di antara ${k*m} dan ${k*(m+2)} hanya ${k*(m+1)}.`);},
 ()=>{const v=pick([20,30,40,50,60,80]),t=rnd(2,6);return S(`Sebuah motor melaju ${v} km setiap jam. Berapa km jarak yang ditempuh selama ${t} jam?`,v*t,[v*t+10,v*t-10,v+t,v*t+v,v*t-v],`${v} × ${t} = ${v*t} km.`);},
 ()=>{const m=rnd(60,90),d1=rnd(-8,8),d2=rnd(-8,8),v=[m+d1,m+d2,m-d1-d2];return S(`Nilai ulangan Dina adalah ${v[0]}, ${v[1]}, dan ${v[2]}. Berapa rata-rata nilainya?`,m,[m+1,m-1,m+2,m-2,Math.max(...v)],`(${v[0]} + ${v[1]} + ${v[2]}) ÷ 3 = ${v[0]+v[1]+v[2]} ÷ 3 = ${m}.`);},
 ()=>{const p=pick([1000,2000,2500,3000,5000]),n=rnd(4,9),tot=p*n,u=rnd(1,Math.floor(tot/1000)-1)*1000,t=tot-u;return S(`Dina menabung Rp ${fmt(p)} setiap hari selama ${n} hari. Ia memakai Rp ${fmt(u)} untuk membeli buku. Berapa rupiah sisa tabungannya?`,t,rupiahErr(t),`${n} × ${fmt(p)} = ${fmt(tot)}, lalu ${fmt(tot)} − ${fmt(u)} = ${fmt(t)}.`);},
 ()=>{const a=pick([6,8,10,12,15,18,20,24]),k=rnd(3,9),tot=a*k,ds=[];for(let d=2;d<=12;d++)if(tot%d===0)ds.push(d);const d=pick(ds),t=tot/d;return S(`Satu kotak berisi ${a} kue. Ada ${k} kotak, dibagikan sama banyak kepada ${d} anak. Berapa kue yang diterima setiap anak?`,t,near(t),`${k} × ${a} = ${tot}, lalu ${tot} ÷ ${d} = ${t} kue.`);}
];

/* ---------- Kumpulan soal per materi ---------- */
function hashKey(t){let h=5381;for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return (h>>>0).toString(36);}
function buildSet(pool,seen){
  const used=new Set(),out=[];
  const take=(count,wantFill)=>{
    let queue=[];
    for(let n=0;n<count;n++){
      let done=false;
      for(let t=0;t<150&&!done;t++){
        if(!queue.length)queue=shuffle(pool);
        const mk=queue.pop();let sp,item;
        try{sp=mk();if(wantFill&&!sp.fill)continue;item=wantFill?asFill(sp):asMC(sp);}catch(e){continue;}
        const key=hashKey(sp.text);
        if(used.has(key)||(t<110&&seen.has(key)))continue;
        used.add(key);out.push(item);done=true;
      }
      if(!done)throw new Error("Gagal membuat soal");
    }
  };
  take(10,false);take(10,true);return out;
}

/* ===================================================================
   v2.0: SOAL BERTINGKAT
   Tingkat 1 = Mudah (pool E...), tingkat 2 = Sedang (pool lama), tingkat 3 = Sangat Sulit (pool X...)
   =================================================================== */
const sm=n=>[n+1,n-1,n+2,n-2,n+5,n-5,n+10,n-10];
const timeStr=m=>{m=((m%1440)+1440)%1440;return `${pad(Math.floor(m/60))}.${pad(m%60)}`;};
const sub=(a,idx)=>idx.map(i=>a[i]);
const rest=(a,idx)=>a.filter((_,i)=>!idx.includes(i));
const facs=n=>{const r=[];for(let i=1;i<=n;i++)if(n%i===0)r.push(i);return r;};
const fac=n=>facs(n).join(", ");
const primesOf=n=>{const r=[];for(let p=2;n>1;p++)while(n%p===0){r.push(p);n/=p;}return r;};
const pf=n=>primesOf(n).join(" × ");
function pfWrong(n){const ps=primesOf(n),w=new Set();for(let d=2;d*d<=n;d++)if(n%d===0&&!(isPrime(d)&&isPrime(n/d)))w.add(`${d} × ${n/d}`);
  const mod=a=>{if(a.length&&a.reduce((x,y)=>x*y,1)!==n)w.add(a.join(" × "));};
  mod(ps.slice(0,-1).concat(ps[ps.length-1]+1));mod([...ps,2]);mod(ps.map((p,i)=>i===0?p+1:p));mod(ps.slice(1).concat(ps[0]*2));mod(ps.slice(0,-1));mod([...ps,3]);
  w.delete(pf(n));return [...w];}
const mcm=t=>{const a=Math.floor(t/100),b=t%100;return a&&b?`${a} m ${b} cm`:a?`${a} m`:`${b} cm`;};
const cmpS=(text,sym,explain)=>S(text,sym,[">","<","="].filter(x=>x!==sym).concat("tidak bisa dibandingkan"),explain,{fill:false});

/* ---------- Kelas 3: Operasi Hitung ---------- */
const EH=[
 ()=>{const a=rnd(11,60),b=rnd(11,59);return S(`${a} + ${b} = ...`,a+b,sm(a+b),`${a} + ${b} = ${a+b}.`);},
 ()=>{const a=rnd(35,99),b=rnd(11,a-10);return S(`${a} − ${b} = ...`,a-b,sm(a-b),`${a} − ${b} = ${a-b}.`);},
 ()=>{const a=rnd(2,10),b=rnd(2,6);return S(`${a} × ${b} = ...`,a*b,[a*b+a,a*b-a,a*b+b,a*b-b,a*b+1,a*b-1],`${a} × ${b} = ${a*b}.`);},
 ()=>{const d=rnd(2,6),r=rnd(2,10);return S(`${d*r} ÷ ${d} = ...`,r,sm(r),`${d*r} ÷ ${d} = ${r}.`);},
 ()=>{const a=rnd(10,50),b=rnd(5,40);return S(`${a} + ... = ${a+b}`,b,sm(b),`${a+b} − ${a} = ${b}.`);},
 ()=>{const b=rnd(5,30),c=rnd(10,50);return S(`... − ${b} = ${c}`,b+c,sm(b+c),`Bilangan awal = ${c} + ${b} = ${b+c}.`);},
 ()=>{const n=pick(NAMA),it=pick(BENDA),a=rnd(10,60),b=rnd(5,40);return S(`${n} punya ${a} ${it}, lalu mendapat ${b} lagi. Berapa jumlah ${it} sekarang?`,a+b,sm(a+b),`${a} + ${b} = ${a+b} ${it}.`);},
 ()=>{const it=pick(BENDA),a=rnd(30,99),b=rnd(5,a-10);return S(`Ada ${a} ${it}. ${b} di antaranya diberikan kepada teman. Berapa sisa ${it}?`,a-b,sm(a-b),`${a} − ${b} = ${a-b} ${it}.`);},
 ()=>{const it=pick(BENDA),k=rnd(2,6),m=rnd(2,9);return S(`Ada ${k} kotak, setiap kotak berisi ${m} ${it}. Berapa ${it} seluruhnya?`,k*m,[k*m+k,k*m-k,k*m+m,k*m-m,k+m],`${k} × ${m} = ${k*m} ${it}.`);},
 ()=>{const it=pick(BENDA),d=rnd(2,6),r=rnd(2,9);return S(`${d*r} ${it} dibagi sama banyak kepada ${d} anak. Berapa ${it} untuk tiap anak?`,r,sm(r),`${d*r} ÷ ${d} = ${r} ${it}.`);},
 ()=>{const a=rnd(5,30),b=rnd(5,30),c=rnd(5,30);return S(`${a} + ${b} + ${c} = ...`,a+b+c,sm(a+b+c),`${a} + ${b} = ${a+b}, lalu ${a+b} + ${c} = ${a+b+c}.`);},
 ()=>{const x=rnd(5,40),t=pick([["Setengah dari",2*x,x],["Dua kali",x,2*x],["Tiga kali",x,3*x]]);return S(`${t[0]} ${t[1]} adalah ...`,t[2],sm(t[2]),`${t[0]} ${t[1]} adalah ${t[2]}.`);}
];
const XH=[
 ()=>{const a=rnd(1250,6800),b=rnd(1250,3200),s=a+b;return S(`${fmt(a)} + ${fmt(b)} = ...`,s,[s+100,s-100,s+1000,s-1000,s+10,s-10],`${fmt(a)} + ${fmt(b)} = ${fmt(s)}.`);},
 ()=>{const a=rnd(4000,9999),b=rnd(1100,a-900),s=a-b;return S(`${fmt(a)} − ${fmt(b)} = ...`,s,[s+100,s-100,s+1000,s-1000,s+10,s-10],`${fmt(a)} − ${fmt(b)} = ${fmt(s)}.`);},
 ()=>{const a=rnd(12,48),b=rnd(11,38),p=a*b;return S(`${a} × ${b} = ...`,p,[p+10,p-10,p+100,p-100,p+a,p-b],`${a} × ${b} = ${fmt(p)}.`);},
 ()=>{const a=rnd(123,987),b=rnd(3,9),p=a*b;return S(`${a} × ${b} = ...`,p,[p+10,p-10,p+100,p-100,p+1000,p-1000],`${a} × ${b} = ${fmt(p)}.`);},
 ()=>{const d=rnd(3,9),r=rnd(60,180);return S(`${fmt(d*r)} ÷ ${d} = ...`,r,near(r),`${fmt(d*r)} ÷ ${d} = ${r}.`);},
 ()=>{const d=rnd(4,9),qq=rnd(120,240);return S(`${fmt(d*qq)} ÷ ${d} = ...`,qq,near(qq),`${fmt(d*qq)} ÷ ${d} = ${qq}.`);},
 ()=>{const d=rnd(4,9),qq=rnd(30,150),r=rnd(1,d-1),n=d*qq+r;return S(`${n} dibagi ${d}. Berapa hasil bagi (bilangan bulat)-nya?`,qq,[qq+1,qq-1,r,qq+d,qq-d],`${n} = ${d} × ${qq} + ${r}, jadi hasil bagi ${qq} dan sisa ${r}.`);},
 ()=>{const d=rnd(4,9),qq=rnd(30,150),r=rnd(1,d-1),n=d*qq+r;return S(`${n} dibagi ${d}, sisanya adalah ...`,r,[qq,r+1,r-1,d,d-r],`${n} = ${d} × ${qq} + ${r}, jadi sisanya ${r}.`);},
 ()=>{const a=rnd(20,80),b=rnd(3,9),c=rnd(3,9),d=rnd(5,40),t=a+b*c-d;return S(`${a} + ${b} × ${c} − ${d} = ...`,t,[(a+b)*c-d,a+b+c-d,t+10,t-10,t+b,t-c],`Kerjakan perkalian dulu: ${b} × ${c} = ${b*c}. Lalu ${a} + ${b*c} − ${d} = ${t}.`);},
 ()=>{const a=rnd(40,99),b=rnd(10,39),c=rnd(3,9),t=(a-b)*c;return S(`(${a} − ${b}) × ${c} = ...`,t,[a-b*c,a*c-b,t+c,t-c,t+10,t-10],`Kerjakan yang dalam kurung dulu: ${a} − ${b} = ${a-b}, lalu ${a-b} × ${c} = ${t}.`);},
 ()=>{const it=pick(BENDA),k=rnd(6,12),m=rnd(15,36),x=rnd(30,k*m-50),y=rnd(20,150),t=k*m-x+y;return S(`Toko punya ${k} kardus ${it}, setiap kardus berisi ${m}. Terjual ${x}, lalu datang kiriman ${y}. Berapa ${it} sekarang?`,t,[k*m+x+y,k*m-x-y,t+10,t-10,t+m,t-m],`${k} × ${m} = ${k*m}. Lalu ${k*m} − ${x} + ${y} = ${t}.`);},
 ()=>{const [b1,p1]=pick(BARANG),[b2,p2]=pick(BARANG.filter(x=>x[0]!==b1)),k1=rnd(2,5),k2=rnd(2,5),tot=k1*p1+k2*p2,pay=(Math.floor(tot/5000)+1)*5000+pick([0,5000]),x=pay-tot;return S(`Dina membeli ${k1} ${b1} @ Rp ${fmt(p1)} dan ${k2} ${b2} @ Rp ${fmt(p2)}. Ia membayar Rp ${fmt(pay)}. Berapa rupiah kembaliannya?`,x,rupiahErr(x),`${k1} × ${fmt(p1)} + ${k2} × ${fmt(p2)} = ${fmt(tot)}. Kembalian: ${fmt(pay)} − ${fmt(tot)} = ${fmt(x)}.`);},
 ()=>{const B_=rnd(40,150),Sm=rnd(10,B_-5),s=B_+Sm,d=B_-Sm;return S(`Jumlah dua bilangan adalah ${s} dan selisihnya ${d}. Berapa bilangan yang lebih besar?`,B_,[Sm,B_+5,B_-5,B_+10,s-d],`Bilangan besar = (${s} + ${d}) ÷ 2 = ${B_}.`);},
 ()=>{const a=rnd(12,99),b=rnd(3,9);return S(`... × ${b} = ${fmt(a*b)}`,a,near(a),`${fmt(a*b)} ÷ ${b} = ${a}.`);}
];

/* ---------- Kelas 3: Berat dan Panjang ---------- */
const EU3=[
 ()=>{const n=rnd(1,9);return S(`${n} m = ... cm`,n*100,[n*10,n*1000,n*100+10,n*100-10],`1 m = 100 cm, jadi ${n} m = ${n*100} cm.`);},
 ()=>{const n=rnd(1,9);return S(`${n*100} cm = ... m`,n,sm(n),`${n*100} ÷ 100 = ${n} m.`);},
 ()=>{const n=rnd(1,9);return S(`${n} kg = ... gram`,n*1000,[n*100,n*10,n*10000,n*1000+100],`1 kg = 1.000 gram, jadi ${n} kg = ${fmt(n*1000)} gram.`);},
 ()=>{const n=rnd(1,9);return S(`${fmt(n*1000)} gram = ... kg`,n,sm(n),`${fmt(n*1000)} ÷ 1.000 = ${n} kg.`);},
 ()=>{const n=rnd(1,9);return S(`${n} ons = ... gram`,n*100,[n*10,n*1000,n,n*100+100],`1 ons = 100 gram, jadi ${n} ons = ${n*100} gram.`);},
 ()=>{const n=rnd(1,9);return S(`${n} kg = ... ons`,n*10,[n*100,n*1000,n,n*10+10],`1 kg = 10 ons, jadi ${n} kg = ${n*10} ons.`);},
 ()=>{const n=rnd(1,5);return S(`${n} jam = ... menit`,n*60,[n*100,n*50,n*30,n*60+30],`1 jam = 60 menit, jadi ${n} jam = ${n*60} menit.`);},
 ()=>{const n=rnd(1,9);return S(`${n} menit = ... detik`,n*60,[n*100,n*50,n*10,n*60+60],`1 menit = 60 detik, jadi ${n} menit = ${n*60} detik.`);},
 ()=>{const n=rnd(1,6);return S(`${n} hari = ... jam`,n*24,[n*12,n*60,n*20,n*24+12],`1 hari = 24 jam, jadi ${n} hari = ${n*24} jam.`);},
 ()=>{const n=rnd(1,8);return S(`${n} minggu = ... hari`,n*7,[n*10,n*5,n*30,n*7+7],`1 minggu = 7 hari, jadi ${n} minggu = ${n*7} hari.`);},
 ()=>{const a=rnd(1,9),b=rnd(1,9);return S(`Ibu membeli ${a} kg beras dan ${b} kg gula. Berapa kg belanjaan Ibu?`,a+b,sm(a+b),`${a} + ${b} = ${a+b} kg.`);},
 ()=>{const m=rnd(4,9),c=rnd(1,m-2);return S(`Tali panjangnya ${m} m. Tali itu dipotong ${c} m. Berapa m sisa tali?`,m-c,sm(m-c),`${m} − ${c} = ${m-c} m.`);},
 ()=>{const k=rnd(1,5),dl=pick([-300,-200,0,200,300]),g=k*1000+dl,sym=dl<0?">":dl>0?"<":"=";return cmpS(`Tanda yang tepat: ${k} kg ... ${fmt(g)} gram`,sym,`${k} kg = ${fmt(k*1000)} gram. Dibandingkan ${fmt(g)} gram, tandanya ${sym}.`);},
 toolMk(TOOLS3)
];
const XU3=[
 ()=>{const a=rnd(1,9),b=rnd(1,9);return S(`${a} kg ${b} ons = ... gram`,a*1000+b*100,[a*100+b*10,a*1000+b*10,a*1000+b,a*1000+b*100+100],`${a} kg = ${fmt(a*1000)} gram dan ${b} ons = ${b*100} gram. Jumlahnya ${fmt(a*1000+b*100)} gram.`);},
 ()=>{const a=rnd(1,9),b=rnd(1,19)*50;return S(`${fmt(a*1000+b)} gram = ... kg ... gram`,`${a} kg ${b} gram`,[`${b} kg ${a} gram`,`${a} kg ${b+100} gram`,`${a+1} kg ${b} gram`,`${a*10} kg ${b} gram`],`${fmt(a*1000+b)} gram = ${a} kg ${b} gram.`,{fill:false});},
 ()=>{const a=rnd(1,5),b=rnd(10,95),c=rnd(1,5),d=rnd(10,95),t=(a+c)*100+b+d;return S(`${a} m ${b} cm + ${c} m ${d} cm = ... cm`,t,[(a+c)*100+b,t+100,t-100,t+10,t-10],`${a} m ${b} cm = ${a*100+b} cm dan ${c} m ${d} cm = ${c*100+d} cm. Jumlahnya ${t} cm.`);},
 ()=>{const a=rnd(2,6),b=rnd(1,18)*50,c=rnd(5,18)*100,t=a*1000+b-c;return S(`${a} km ${b} m − ${fmt(c)} m = ... m`,t,[t+100,t-100,t+1000,t-1000,a*100+b-c],`${a} km ${b} m = ${fmt(a*1000+b)} m. Lalu ${fmt(a*1000+b)} − ${fmt(c)} = ${fmt(t)} m.`);},
 ()=>{const a=rnd(1,5),c=rnd(1,9),d=rnd(1,9)*50,t=a*1000+c*100+d;return S(`${a} kg + ${c} ons + ${d} gram = ... gram`,t,[a*100+c*10+d,t+100,t-100,t+50,t-50],`${a} kg = ${fmt(a*1000)} gram dan ${c} ons = ${c*100} gram. Jumlah: ${fmt(a*1000)} + ${c*100} + ${d} = ${fmt(t)} gram.`);},
 ()=>{const y=pick([2,4,5,8,10]),x=rnd(2,20),t=x*1000/y;return S(`${x} kg gula dibagi sama banyak ke ${y} kantong. Berapa gram gula tiap kantong?`,t,[t*10,t+100,t-100,t+50,x*y],`${x} kg = ${fmt(x*1000)} gram. ${fmt(x*1000)} ÷ ${y} = ${fmt(t)} gram.`);},
 ()=>{const p=pick([2500,3000,3500,4000,4500]);return S(`Harga 1 ons daging Rp ${fmt(p)}. Berapa rupiah harga 1 kg daging?`,p*10,[p*100,p,p*10+1000,p*10-1000,p*5],`1 kg = 10 ons, jadi ${fmt(p)} × 10 = ${fmt(p*10)}.`);},
 ()=>{const a=rnd(2,9),b=rnd(5,55);return S(`${a} menit ${b} detik = ... detik`,a*60+b,[a*100+b,a*60,a*60+b+60,a*60+b-10,a+b],`${a} menit = ${a*60} detik, lalu ${a*60} + ${b} = ${a*60+b} detik.`);},
 ()=>{const n=rnd(2,3);return S(`${n} jam = ... detik`,n*3600,[n*360,n*600,n*60,n*3600+600,n*3000],`1 jam = 60 menit = 3.600 detik, jadi ${n} jam = ${fmt(n*3600)} detik.`);},
 ()=>{const sh=rnd(6,11),sm_=pick([0,10,15,20,30,40,45,50]),h=rnd(1,4),m=pick([10,15,20,30,40,45,50]),t=sh*60+sm_+h*60+m;return S(`Kereta berangkat pukul ${pad(sh)}.${pad(sm_)} dan perjalanan ${h} jam ${m} menit. Pukul berapa kereta tiba?`,timeStr(t),[timeStr(t+10),timeStr(t-10),timeStr(t+60),timeStr(t-60),timeStr(t+30)],`${pad(sh)}.${pad(sm_)} + ${h} jam ${m} menit = ${timeStr(t)}.`,{fill:false});},
 ()=>{const per=rnd(25,95),k=pick([2,3,4,5,6]),tot=per*k;return S(`Kain ${mcm(tot)} dipotong menjadi ${k} bagian sama panjang. Berapa cm panjang tiap bagian?`,per,[per+10,per-10,per+k,tot,Math.round(tot/(k+1))],`${mcm(tot)} = ${tot} cm. ${tot} ÷ ${k} = ${per} cm.`);},
 ()=>{const p=pick([12000,15000,16000,18000,20000]),k=rnd(2,9),t=p/10*k;return S(`Harga 1 kg gula Rp ${fmt(p)}. Berapa rupiah harga ${k} ons gula?`,t,rupiahErr(t),`1 ons = 1/10 kg, harganya Rp ${fmt(p/10)}. ${k} × ${fmt(p/10)} = ${fmt(t)}.`);},
 durMk,heavyMk,longMk
];

/* ---------- Kelas 4: Bilangan Besar ---------- */
const EB=[
 ()=>{const ds=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4),w=[1000,100,10,1],nm=["ribuan","ratusan","puluhan","satuan"],num=ds.reduce((s,d,i)=>s+d*w[i],0),pos=rnd(0,3),d=ds[pos],val=d*w[pos];return S(`Nilai angka ${d} pada ${fmt(num)} adalah ...`,val,[0,1,2,3].filter(i=>i!==pos).map(i=>d*w[i]),`Angka ${d} berada di tempat ${nm[pos]}, nilainya ${fmt(val)}.`);},
 ()=>{const a=rnd(10,50)*100,b=rnd(10,40)*100,s=a+b;return S(`${fmt(a)} + ${fmt(b)} = ...`,s,[s+100,s-100,s+1000,s-1000,s+10],`${fmt(a)} + ${fmt(b)} = ${fmt(s)}.`);},
 ()=>{const a=rnd(30,90)*100,b=rnd(10,a/100-10)*100,s=a-b;return S(`${fmt(a)} − ${fmt(b)} = ...`,s,[s+100,s-100,s+1000,s-1000,s+10],`${fmt(a)} − ${fmt(b)} = ${fmt(s)}.`);},
 ()=>{const ns=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4).map(d=>d*1000+rnd(0,999)),big=Math.random()<.5,a=big?Math.max(...ns):Math.min(...ns);return S(`Bilangan ${big?"terbesar":"terkecil"} adalah ...`,a,ns.filter(x=>x!==a),`${fmt(a)} adalah yang ${big?"terbesar":"terkecil"} di antara ${ns.map(fmt).join(", ")}.`);},
 ()=>{const n=rnd(1000,9998),b=Math.random()<.5;return S(`Bilangan ${b?"sebelum":"sesudah"} ${fmt(n)} adalah ...`,b?n-1:n+1,[b?n+1:n-1,b?n-10:n+10,b?n-100:n+100,n],`Bilangan ${b?"sebelum":"sesudah"} ${fmt(n)} adalah ${fmt(b?n-1:n+1)}.`);},
 ()=>{const k=rnd(2,9),h=rnd(2,9);return S(`${cap(KATA[k])} ribu ${KATA[h]} ratus ditulis ...`,k*1000+h*100,[k*100+h*10,k*1000+h*10,h*1000+k*100,k*1000+h,k*1000+h*100+100],`${cap(KATA[k])} ribu = ${fmt(k*1000)} dan ${KATA[h]} ratus = ${h*100}. Jadi ${fmt(k*1000+h*100)}.`);},
 ()=>{const n=rnd(12,99),m=pick([10,100]);return S(`${n} × ${m} = ...`,n*m,[n*m*10,n*m/10,n*m+m,n*m-m,n+m],`${n} × ${m} = ${fmt(n*m)}.`);},
 ()=>{const n=rnd(1100,9899),p=pick([10,100]),a=Math.round(n/p)*p,u=p===10?"puluhan":"ratusan";return S(`Bulatkan ${fmt(n)} ke ${u} terdekat = ...`,a,[Math.floor(n/p)*p,Math.ceil(n/p)*p,a+p,a-p,n],`${fmt(n)} dibulatkan ke ${u} terdekat menjadi ${fmt(a)}.`);},
 ()=>{const a=rnd(1000,9999);let b=rnd(1000,9999);while(b===a)b=rnd(1000,9999);const sym=a>b?">":"<";return cmpS(`Tanda yang tepat: ${fmt(a)} ... ${fmt(b)}`,sym,`${fmt(a)} ${sym} ${fmt(b)}.`);},
 ()=>{const n=rnd(1,20);return S(`Angka Romawi ${toRoman(n)} sama dengan ...`,n,[n+1,n-1,n+5,n-5,n+10],`${toRoman(n)} sama dengan ${n}.`);},
 ()=>{const s=rnd(10,60)*100,d=pick([100,200,500]),t=[0,1,2,3].map(i=>s+i*d);return S(`Lanjutkan pola: ${t.map(fmt).join(", ")}, ...`,s+4*d,[s+3*d+100,s+5*d,s+4*d-100,s+4*d+100,s+3*d],`Polanya bertambah ${d} setiap langkah, jadi bilangan berikutnya ${fmt(s+4*d)}.`);},
 ()=>{const it=pick(["buku","kursi","meja"]),a=rnd(10,40)*100,b=rnd(3,9)*100;return S(`Perpustakaan punya ${fmt(a)} ${it}. Dibeli ${b} ${it} lagi. Berapa ${it} sekarang?`,a+b,[a+b+100,a+b-100,a+b+1000,a+b-1000,a],`${fmt(a)} + ${b} = ${fmt(a+b)}.`);}
];
const XB=[
 ()=>{const ds=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,6),w=[100000,10000,1000,100,10,1],nm=["ratus ribuan","puluh ribuan","ribuan","ratusan","puluhan","satuan"],num=ds.reduce((s,d,i)=>s+d*w[i],0),pos=rnd(0,5),d=ds[pos],val=d*w[pos];return S(`Nilai angka ${d} pada ${fmt(num)} adalah ...`,val,[0,1,2,3,4,5].filter(i=>i!==pos).map(i=>d*w[i]),`Angka ${d} berada di tempat ${nm[pos]}, nilainya ${fmt(val)}.`);},
 ()=>{const a=rnd(100000,499999),b=rnd(100000,399999),s=a+b;return S(`${fmt(a)} + ${fmt(b)} = ...`,s,[s+1000,s-1000,s+10000,s-10000,s+100,s-100],`${fmt(a)} + ${fmt(b)} = ${fmt(s)}.`);},
 ()=>{const a=rnd(300000,999999),b=rnd(100001,a-50000),s=a-b;return S(`${fmt(a)} − ${fmt(b)} = ...`,s,[s+1000,s-1000,s+10000,s-10000,s+100,s-100],`${fmt(a)} − ${fmt(b)} = ${fmt(s)}.`);},
 ()=>{const a=rnd(1200,4800),b=rnd(11,45),p=a*b;return S(`${fmt(a)} × ${b} = ...`,p,[p+1000,p-1000,p+100,p-100,p+a,p-a],`${fmt(a)} × ${b} = ${fmt(p)}.`);},
 ()=>{const d=rnd(12,45),r=rnd(120,900);return S(`${fmt(d*r)} ÷ ${d} = ...`,r,near(r),`${fmt(d*r)} ÷ ${d} = ${r}.`);},
 ()=>{const ds=shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,5),big=Math.random()<.5,so=[...ds].sort((a,b)=>big?b-a:a-b);if(!big&&so[0]===0){const i=so.findIndex(x=>x!==0);[so[0],so[i]]=[so[i],so[0]];}const a=+so.join(""),sw=(i,j)=>{const c=[...so];[c[i],c[j]]=[c[j],c[i]];return +c.join("");},wr=[sw(3,4),sw(0,1),sw(1,2),sw(2,3)].filter(x=>x>=10000&&x!==a);return S(`Dengan angka ${ds.join(", ")} (tiap angka dipakai satu kali), bilangan ${big?"terbesar":"terkecil"} yang dapat dibentuk adalah ...`,a,wr,`Susun angka dari yang ${big?"terbesar":"terkecil"}${big?"":" (angka pertama tidak boleh 0)"}: ${fmt(a)}.`);},
 ()=>{const n=rnd(100001,999999),p=pick([1000,10000]),a=Math.round(n/p)*p,u=p===1000?"ribuan":"puluh ribuan";return S(`Bulatkan ${fmt(n)} ke ${u} terdekat = ...`,a,[Math.floor(n/p)*p,Math.ceil(n/p)*p,a+p,a-p,n],`${fmt(n)} dibulatkan ke ${u} terdekat menjadi ${fmt(a)}.`);},
 ()=>{const vs=shuffle([5800,12350,7420,9990,15600,3250,21400,8800]).slice(0,4),mx=Math.max(...vs),mn=Math.min(...vs),t=mx-mn;return S(`Selisih bilangan terbesar dan terkecil dari ${vs.map(fmt).join(", ")} adalah ...`,t,[mx+mn,t+1000,t-1000,t+100,t-100,mx],`Terbesar ${fmt(mx)} dan terkecil ${fmt(mn)}. ${fmt(mx)} − ${fmt(mn)} = ${fmt(t)}.`);},
 ()=>{const n=rnd(101,399);return S(`Angka Romawi ${toRoman(n)} sama dengan ...`,n,[n+1,n-1,n+10,n-10,n+5,n-5,n+50],`${toRoman(n)} sama dengan ${n}.`);},
 ()=>{const a=rnd(1000,9000),b=rnd(11,50),c=rnd(3,9),t=a+b*c;return S(`${fmt(a)} + ${b} × ${c} = ...`,t,[(a+b)*c,a+b+c,t+100,t-100,t+b,t-c],`Kerjakan perkalian dulu: ${b} × ${c} = ${b*c}. Lalu ${fmt(a)} + ${b*c} = ${fmt(t)}.`);},
 ()=>{const k=rnd(120,480),h=rnd(8,15),rus=rnd(100,900),t=k*h-rus;return S(`Pabrik membuat ${k} sepatu setiap hari. Setelah ${h} hari, ${rus} sepatu rusak. Berapa sepatu yang baik?`,t,[k*h+rus,k*h,t+100,t-100,k+h-rus],`${k} × ${h} = ${fmt(k*h)}. Lalu ${fmt(k*h)} − ${rus} = ${fmt(t)}.`);},
 ()=>{const h=rnd(2,9),t=rnd(2,9);return S(`${cap(KATA[h])} ratus ${KATA[t]} puluh ribu ditulis ...`,h*100000+t*10000,[h*10000+t*1000,h*100000+t*1000,t*100000+h*10000,h*100000+t*10000+1000,h*100000+t*100],`${cap(KATA[h])} ratus ribu = ${fmt(h*100000)} dan ${KATA[t]} puluh ribu = ${fmt(t*10000)}. Jumlahnya ${fmt(h*100000+t*10000)}.`);}
];

/* ---------- Kelas 4: Pecahan ---------- */
const F_EASY=[0,1,4,11,12,13];
const EF=[...sub(F,F_EASY),
 ()=>{const b=rnd(3,9),a=rnd(1,b-1),pn=Math.random()<.5;return S(`Pada pecahan ${a}/${b}, ${pn?"pembilangnya":"penyebutnya"} adalah ...`,pn?a:b,[pn?b:a,a+b,a+1,b+1,a-1],`Pada ${a}/${b}, bilangan di atas garis pecahan adalah pembilang (${a}) dan bilangan di bawah garis adalah penyebut (${b}).`);},
 ()=>{const x=rnd(2,20);return S(`½ dari ${2*x} adalah ...`,x,sm(x),`${2*x} ÷ 2 = ${x}.`);},
 ()=>{const x=rnd(2,15);return S(`¼ dari ${4*x} adalah ...`,x,sm(x),`${4*x} ÷ 4 = ${x}.`);},
 ()=>{const x=rnd(2,12),t=3*x;return S(`⅓ dari ${t} adalah ...`,x,sm(x),`${t} ÷ 3 = ${x}.`);},
 ()=>{const d=rnd(4,9),a=rnd(1,d-2),b=rnd(1,d-1-a);return S(`${a}/${d} + ${b}/${d} = ...`,`${a+b}/${d}`,[`${a+b}/${d*2}`,`${a*b}/${d}`,`${a+b+1}/${d}`,`${a+b}/${d+1}`],`Penyebut sama, jumlahkan pembilangnya: ${a} + ${b} = ${a+b}. Hasilnya ${a+b}/${d}.`);},
 ()=>{const d=rnd(4,9),n=rnd(1,d-1),m=d-n;return S(`${n}/${d} + ... = 1`,`${m}/${d}`,[`${m+1}/${d}`,`${Math.max(m-1,1)}/${d}`,`${n}/${d}`,`${d}/${n}`],`1 = ${d}/${d}, jadi ${d}/${d} − ${n}/${d} = ${m}/${d}.`);}
];
function sumFr(){for(let t=0;t<300;t++){const b=pick([2,3,4,5,6,8]),k=pick([2,3]),a=rnd(1,b-1),d=b*k,c=rnd(1,d-1),n=a*k+c;if(gcd(n,d)===1)return {a,b,c,d,n,k};}throw new Error("sumFr");}
function difFr(){for(let t=0;t<300;t++){const b=pick([2,3,4,5,6,8]),k=pick([2,3]),d=b*k,a=rnd(1,b),c=rnd(1,d-1),n=a*k-c;if(n>0&&gcd(n,d)===1)return {a,b,c,d,n,k};}throw new Error("difFr");}
const XF=[
 ()=>{const {a,b,c,d,n,k}=sumFr();return S(`${a}/${b} + ${c}/${d} = ...`,`${n}/${d}`,[`${a+c}/${b+d}`,`${a+c}/${d}`,`${n+1}/${d}`,`${n}/${b}`,`${Math.max(n-1,1)}/${d}`],`Samakan penyebut: ${a}/${b} = ${a*k}/${d}. Lalu ${a*k}/${d} + ${c}/${d} = ${n}/${d}.`);},
 ()=>{const {a,b,c,d,n,k}=difFr();return S(`${a}/${b} − ${c}/${d} = ...`,`${n}/${d}`,[`${n+1}/${d}`,`${n}/${b}`,`${Math.max(n-1,1)}/${d}`,`${a+c}/${d}`,`${a+c}/${b}`],`Samakan penyebut: ${a}/${b} = ${a*k}/${d}. Lalu ${a*k}/${d} − ${c}/${d} = ${n}/${d}.`);},
 ()=>{const [b,d]=pick([[2,3],[3,4],[2,5],[3,5],[4,5],[2,7]]);let a,c,n,t=0;do{a=rnd(1,b-1);c=rnd(1,d-1);n=a*d+c*b;t++;}while(gcd(n,b*d)!==1&&t<80);if(gcd(n,b*d)!==1)throw new Error("fr");return S(`${a}/${b} + ${c}/${d} = ...`,`${n}/${b*d}`,[`${a+c}/${b+d}`,`${a+c}/${b*d}`,`${n+1}/${b*d}`,`${n}/${b+d}`],`Penyebut persekutuan ${b*d}: ${a}/${b} = ${a*d}/${b*d} dan ${c}/${d} = ${c*b}/${b*d}. Jumlahnya ${n}/${b*d}.`);},
 ()=>{const [a,b]=pick(BASEFR),k=rnd(2,7);return S(`${a*k}/${b*k} disederhanakan menjadi ...`,`${a}/${b}`,[`${a*k}/${b}`,`${a}/${b*k}`,`${a+1}/${b}`,`${a}/${b+1}`],`Bagi pembilang dan penyebut dengan ${k}: ${a*k}/${b*k} = ${a}/${b}.`);},
 ()=>{const d=rnd(3,8),w=rnd(1,5),r=rnd(1,d-1),n=w*d+r;return S(`${n}/${d} jika ditulis sebagai pecahan campuran adalah ...`,`${w} ${r}/${d}`,[`${w+1} ${r}/${d}`,`${w} ${d-r}/${d}`,`${r} ${w}/${d}`,`${w} ${r}/${d+1}`,`${w+2} ${r}/${d}`,`${w} ${r}/${d*2}`],`${n} ÷ ${d} = ${w} sisa ${r}, jadi ${w} ${r}/${d}.`,{fill:false});},
 ()=>{const d=rnd(3,8),w=rnd(1,5),r=rnd(1,d-1),n=w*d+r;return S(`${w} ${r}/${d} = .../${d}`,n,[n+1,n-1,n+d,w+r,w*r],`${w} × ${d} + ${r} = ${n}, jadi ${w} ${r}/${d} = ${n}/${d}.`);},
 ()=>{const b=rnd(3,8),a=rnd(1,b-2),m=rnd(4,15),n=b*m,t=n-a*m;return S(`Sebuah buku tebalnya ${n} halaman. Dina sudah membaca ${a}/${b} bagian. Berapa halaman yang belum dibaca?`,t,[a*m,n,t+m,t-m,t+a],`${a}/${b} dari ${n} = ${a*m} halaman sudah dibaca. Sisa: ${n} − ${a*m} = ${t} halaman.`);},
 ()=>{const [b,d]=pick([[2,3],[3,4],[2,5],[3,5],[4,5],[3,7]]);let a,c;do{a=rnd(1,b-1);c=rnd(1,d-1);}while(a*d===c*b);const big=a*d>c*b,bigS=big?`${a}/${b}`:`${c}/${d}`,smS=big?`${c}/${d}`:`${a}/${b}`;return S(`Mana yang lebih besar: ${a}/${b} atau ${c}/${d}?`,bigS,[smS,"Sama besar","Tidak bisa dibandingkan"],`Samakan penyebut ${b*d}: ${a}/${b} = ${a*d}/${b*d} dan ${c}/${d} = ${c*b}/${b*d}. Yang lebih besar adalah ${bigS}.`,{fill:false});},
 ()=>{const fr=shuffle([[1,2],[1,3],[1,4],[2,3],[3,4],[5,6],[1,6],[5,12],[7,12],[1,12]]).slice(0,3),asc=[...fr].sort((x,y)=>x[0]*y[1]-y[0]*x[1]),desc=[...asc].reverse(),line=a=>a.map(([a1,b1])=>`${a1}/${b1}`).join(", "),others=perms(asc).map(line).filter(s=>s!==line(asc)&&s!==line(desc));return S(`Urutan dari yang terkecil: ${line(shuffle(fr))}`,line(asc),[line(desc),...shuffle(others).slice(0,2)],`Samakan penyebut 12: ${asc.map(([a1,b1])=>`${a1*12/b1}/12`).join(", ")}. Urutannya ${line(asc)}.`,{fill:false});},
 ()=>{const {a,b,c,d,n,k}=sumFr();return S(`Ibu membeli ${a}/${b} kg gula dan ${c}/${d} kg tepung. Berapa kg seluruh belanjaan?`,`${n}/${d}`,[`${a+c}/${b+d}`,`${a+c}/${d}`,`${n+1}/${d}`,`${n}/${b}`],`${a}/${b} = ${a*k}/${d}, lalu ${a*k}/${d} + ${c}/${d} = ${n}/${d} kg.`);}
];

/* ---------- Kelas 4: Faktor dan Kelipatan ---------- */
const K_EASY=[1,11];
const EK=[...sub(K,K_EASY),
 ()=>{const k=pick([2,3,4,5,10]),j=rnd(3,7);return S(`Kelipatan ${k} yang ke-${j} adalah ...`,k*j,[k*j+k,k*j-k,k*j+1,k*j-1],`${k} × ${j} = ${k*j}.`);},
 ()=>{const k=pick([2,5,10]),m=rnd(3,9);return S(`Bilangan yang merupakan kelipatan ${k} adalah ...`,k*m,[k*m+1,k*m-1,k*m+3,k*m-3],`${k*m} = ${k} × ${m}, jadi ${k*m} adalah kelipatan ${k}.`);},
 ()=>{const ev=Math.random()<.5,x=rnd(2,40),good=ev?x*2:x*2+1,bad=shuffle([...Array(30).keys()].map(i=>ev?i*2+1:i*2+2)).slice(0,3);return S(`Mana yang merupakan bilangan ${ev?"genap":"ganjil"}?`,good,bad,`${good} ${ev?"habis":"tidak habis"} dibagi 2, jadi ${good} adalah bilangan ${ev?"genap":"ganjil"}.`);},
 ()=>{const n=pick([6,8,10,12,15,16,18,20]),fs=[],non=[];for(let i=2;i<n+8;i++)(n%i===0&&i<n?fs:non).push(i);const f=pick(fs);return S(`Bilangan yang merupakan faktor dari ${n} adalah ...`,f,shuffle(non).slice(0,3),`${n} ÷ ${f} = ${n/f} tanpa sisa, jadi ${f} adalah faktor dari ${n}.`);},
 ()=>{const [a,b]=pick([[2,3],[2,5],[3,4],[2,4],[3,6],[4,6],[2,6],[3,5]]),l=lcm(a,b),ms=n=>[1,2,3,4,5,6].map(i=>n*i).join(", ");return S(`KPK dari ${a} dan ${b} adalah ...`,l,[a*b===l?l+a:a*b,a+b,l*2,l+a,l+b],`Kelipatan ${a}: ${ms(a)}. Kelipatan ${b}: ${ms(b)}. KPK-nya ${l}.`);},
 ()=>{const [a,b]=pick([[4,6],[6,9],[8,12],[10,15],[6,8],[9,12],[12,16]]),g=gcd(a,b);return S(`FPB dari ${a} dan ${b} adalah ...`,g,[g*2,g+1,g-1,a,b],`Faktor ${a}: ${fac(a)}. Faktor ${b}: ${fac(b)}. FPB-nya ${g}.`);},
 ()=>{const p=pick([2,3,5,7,11,13]),cs=shuffle([4,6,8,9,10,12,14,15]).slice(0,3);return S("Manakah yang merupakan bilangan prima?",p,cs,`${p} hanya dapat dibagi 1 dan ${p}.`);},
 ()=>{const k=pick([3,4,5]),N=pick([20,30]),t=Math.floor((N-1)/k);return S(`Ada berapa banyak kelipatan ${k} yang kurang dari ${N}?`,t,[t+1,t-1,t+2,N-k],`Kelipatan ${k} sebelum ${N}: ${Array.from({length:t},(_,i)=>k*(i+1)).join(", ")}. Ada ${t}.`);},
 ()=>{const n=pick([6,8,9,10,12,15,16,18,20]),c=facs(n).length;return S(`Ada berapa banyak faktor dari ${n}?`,c,[c+1,c-1,c+2,c-2],`Faktor ${n}: ${fac(n)}. Ada ${c} faktor.`);},
 ()=>{const [a,b]=pick([[2,3],[2,5],[3,4],[2,4]]),l=lcm(a,b);return S(`Lampu A menyala setiap ${a} detik dan lampu B setiap ${b} detik. Keduanya menyala bersama sekarang. Berapa detik lagi keduanya menyala bersama?`,l,[a*b===l?l+a:a*b,a+b,l*2,l+1],`KPK ${a} dan ${b} adalah ${l}, jadi ${l} detik lagi.`);}
];
const XK=[
 ()=>{let x,y;do{x=rnd(8,30);y=rnd(8,30);}while(x===y||x%y===0||y%x===0||lcm(x,y)>300||gcd(x,y)===1);const l=lcm(x,y);return S(`KPK dari ${x} dan ${y} adalah ...`,l,[x*y,x+y,l*2,l+x,l+y,l-x],`KPK ${x} dan ${y} adalah ${l}.`);},
 ()=>{let g,x,y,t=0;do{g=rnd(3,12);x=g*rnd(3,12);y=g*rnd(3,12);t++;}while((x===y||gcd(x,y)!==g||x>150||y>150)&&t<500);if(gcd(x,y)!==g)throw new Error("fpb");return S(`FPB dari ${x} dan ${y} adalah ...`,g,[g*2,g+1,g-1,Math.abs(x-y),g*3],`Faktor persekutuan terbesar dari ${x} dan ${y} adalah ${g}.`);},
 ()=>{const [a,b,c]=pick([[2,3,4],[3,4,6],[2,4,5],[4,6,8],[3,5,6],[6,8,12],[4,5,6],[2,3,5],[3,6,9]]),l=lcm(lcm(a,b),c);return S(`KPK dari ${a}, ${b}, dan ${c} adalah ...`,l,[a*b*c,l*2,l/2,l+a,l-a],`KPK ${a}, ${b}, dan ${c} adalah ${l}.`);},
 ()=>{let g,x,y,z,t=0;do{g=rnd(3,10);x=g*rnd(2,9);y=g*rnd(2,9);z=g*rnd(2,9);t++;}while((new Set([x,y,z]).size<3||gcd(gcd(x,y),z)!==g||Math.max(x,y,z)>90)&&t<800);if(gcd(gcd(x,y),z)!==g)throw new Error("fpb3");return S(`FPB dari ${x}, ${y}, dan ${z} adalah ...`,g,[g*2,g+1,g-1,g*3,Math.min(x,y,z)],`Faktor persekutuan terbesar dari ${x}, ${y}, dan ${z} adalah ${g}.`);},
 ()=>{const n=pick([12,18,20,24,28,30,36,40,42,45,48,50,60,63,72,75,90]);return S(`Faktorisasi prima dari ${n} adalah ...`,pf(n),pfWrong(n),`${n} = ${pf(n)}.`,{fill:false});},
 ()=>{const n=pick([36,48,60,72,84,90,96,100]),c=facs(n).length;return S(`Ada berapa banyak faktor dari ${n}?`,c,[c+1,c-1,c+2,c-2,c+4],`Faktor ${n}: ${fac(n)}. Ada ${c} faktor.`);},
 ()=>{const [a,b]=pick([[10,15],[12,18],[15,20],[20,30],[12,20],[8,12],[18,24]]),l=lcm(a,b),t0=pick([6,7,8])*60,t=t0+l;return S(`Bus A berangkat setiap ${a} menit dan bus B setiap ${b} menit. Keduanya berangkat bersama pukul ${timeStr(t0)}. Pukul berapa keduanya berangkat bersama lagi?`,timeStr(t),[timeStr(t0+a*b),timeStr(t0+a+b),timeStr(t0+l*2),timeStr(t0+l+a),timeStr(t0+l-a)],`KPK ${a} dan ${b} adalah ${l}. ${timeStr(t0)} + ${l} menit = ${timeStr(t)}.`,{fill:false});},
 ()=>{let g,x,y,z,t=0;do{g=rnd(3,8);x=g*rnd(2,6);y=g*rnd(2,6);z=g*rnd(2,6);t++;}while((new Set([x,y,z]).size<3||gcd(gcd(x,y),z)!==g)&&t<800);if(gcd(gcd(x,y),z)!==g)throw new Error("fpb3w");return S(`Ibu punya ${x} apel, ${y} jeruk, dan ${z} pisang. Semua buah dibagi ke beberapa piring dengan isi sama banyak untuk tiap jenis. Paling banyak ada ... piring.`,g,[g*2,g+1,g-1,g*3,x],`Banyak piring terbanyak = FPB ${x}, ${y}, dan ${z} = ${g}.`);},
 ()=>{const [a,b]=pick([[3,4],[4,5],[5,6],[6,8],[4,6],[3,5]]),l=lcm(a,b);return S(`Bilangan terkecil yang lebih dari 1 dan jika dibagi ${a} maupun ${b} sama-sama bersisa 1 adalah ...`,l+1,[l,l*2+1,l-1,l+a,a*b+2],`KPK ${a} dan ${b} adalah ${l}. Bilangan itu ${l} + 1 = ${l+1}.`);},
 ()=>{const n=pick([12,18,20,24,28,30]),s=facs(n).reduce((x,y)=>x+y,0);return S(`Berapa jumlah semua faktor dari ${n}?`,s,[s+n,s-n,s+1,s-1,s*2],`Faktor ${n}: ${fac(n)}. Jumlahnya ${s}.`);},
 ()=>{const a=pick([20,30,40,50,60,70,80]),b=a+pick([12,15,18,20]),ps=[];for(let i=a+1;i<b;i++)if(isPrime(i))ps.push(i);if(!ps.length)throw new Error("np");const c=ps.length;return S(`Ada berapa banyak bilangan prima antara ${a} dan ${b}?`,c,[c+1,c+2,c-1,c+3],`Bilangan prima antara ${a} dan ${b}: ${ps.join(", ")}. Ada ${c}.`);},
 ()=>{const [a,b]=pick([[6,8],[4,6],[10,15],[12,18],[9,12],[8,12]]),l=lcm(a,b),N=pick([100,150,200]),t=Math.floor((N-1)/l);return S(`Ada berapa banyak kelipatan persekutuan ${a} dan ${b} yang kurang dari ${N}?`,t,[t+1,t-1,t+2,Math.floor(N/a),N-l],`KPK ${a} dan ${b} adalah ${l}. Kelipatan persekutuannya adalah kelipatan ${l}: ada ${t} yang kurang dari ${N}.`);}
];

/* ---------- Kelas 4: Pengukuran ---------- */
const EU4=[
 ()=>{const n=rnd(1,9);return S(`${n} km = ... m`,n*1000,[n*100,n*10,n*10000,n*1000+100],`1 km = 1.000 m, jadi ${n} km = ${fmt(n*1000)} m.`);},
 ()=>{const n=rnd(1,9);return S(`${n} m = ... cm`,n*100,[n*10,n*1000,n*100+10,n*100-10],`1 m = 100 cm, jadi ${n} m = ${n*100} cm.`);},
 ()=>{const n=rnd(1,9);return S(`${n} kg = ... gram`,n*1000,[n*100,n*10,n*10000,n*1000+100],`1 kg = 1.000 gram, jadi ${n} kg = ${fmt(n*1000)} gram.`);},
 ()=>{const n=rnd(1,9);return S(`${n} ton = ... kg`,n*1000,[n*100,n*10,n*10000,n*1000+100],`1 ton = 1.000 kg, jadi ${n} ton = ${fmt(n*1000)} kg.`);},
 ()=>{const n=rnd(1,9);return S(`${n} liter = ... mL`,n*1000,[n*100,n*10,n*10000,n*1000+100],`1 liter = 1.000 mL, jadi ${n} liter = ${fmt(n*1000)} mL.`);},
 ()=>{const n=rnd(1,6);return S(`${n} jam = ... menit`,n*60,[n*100,n*50,n*30,n*60+30],`1 jam = 60 menit, jadi ${n} jam = ${n*60} menit.`);},
 ()=>{const n=rnd(1,9);return S(`${n} menit = ... detik`,n*60,[n*100,n*50,n*10,n*60+60],`1 menit = 60 detik, jadi ${n} menit = ${n*60} detik.`);},
 ()=>{const n=rnd(1,6);return S(`${n} hari = ... jam`,n*24,[n*12,n*60,n*20,n*24+12],`1 hari = 24 jam, jadi ${n} hari = ${n*24} jam.`);},
 ()=>{const n=rnd(1,8);return S(`${n} minggu = ... hari`,n*7,[n*10,n*5,n*30,n*7+7],`1 minggu = 7 hari, jadi ${n} minggu = ${n*7} hari.`);},
 ()=>{const n=rnd(1,6);return S(`${n} tahun = ... bulan`,n*12,[n*10,n*30,n*52,n*12+12],`1 tahun = 12 bulan, jadi ${n} tahun = ${n*12} bulan.`);},
 ()=>{const n=rnd(1,9);return S(`${n} ons = ... gram`,n*100,[n*10,n*1000,n,n*100+100],`1 ons = 100 gram, jadi ${n} ons = ${n*100} gram.`);},
 toolMk(TOOLS4)
];
const XU4=[
 ()=>{const n=rnd(2,9);return S(`${n} km = ... cm`,n*100000,[n*10000,n*1000000,n*1000,n*100000+1000],`${n} km = ${fmt(n*1000)} m = ${fmt(n*100000)} cm.`);},
 ()=>{const n=rnd(2,20);return S(`${n} m = ... mm`,n*1000,[n*100,n*10,n*10000,n*1000+100],`1 m = 1.000 mm, jadi ${n} m = ${fmt(n*1000)} mm.`);},
 ()=>{const a=rnd(2,6),b=rnd(1,18)*50,c=rnd(1,9)*50,t=a*1000+b+c;return S(`${a} km ${b} m + ${c} m = ... m`,t,[t+100,t-100,t+1000,t-1000,a*100+b+c],`${a} km = ${fmt(a*1000)} m. ${fmt(a*1000)} + ${b} + ${c} = ${fmt(t)} m.`);},
 ()=>{const a=rnd(1,5),b=rnd(10,95),t=a*1000+b*10;return S(`${a} m ${b} cm = ... mm`,t,[a*100+b,a*1000+b,a*100+b*10,t+100,t-100],`${a} m = ${fmt(a*1000)} mm dan ${b} cm = ${b*10} mm. Jumlahnya ${fmt(t)} mm.`);},
 ()=>{const a=rnd(1,5),b=rnd(1,9),t=a*1000+b*100;return S(`${a} ton ${b} kuintal = ... kg`,t,[a*100+b*10,a*1000+b*10,a*1000+b,t+100,t-100],`1 ton = 1.000 kg dan 1 kuintal = 100 kg. ${fmt(a*1000)} + ${b*100} = ${fmt(t)} kg.`);},
 ()=>{const k=rnd(2,9);return Math.random()<.5?S(`${k*10} kuintal = ... ton`,k,[k+1,k-1,k*10,k*100,k+2],`1 ton = 10 kuintal, jadi ${k*10} kuintal = ${k} ton.`):S(`${k} ton = ... kuintal`,k*10,[k,k*100,k*10+10,k*10-10],`1 ton = 10 kuintal, jadi ${k} ton = ${k*10} kuintal.`);},
 ()=>{const a=rnd(1,9),b=rnd(1,19)*50,t=a*1000+b;return S(`${a} liter ${b} mL = ... mL`,t,[a*100+b,a*1000+b*10,a*10000+b,t+100,t-100],`${a} liter = ${fmt(a*1000)} mL. ${fmt(a*1000)} + ${b} = ${fmt(t)} mL.`);},
 ()=>{const Lt=rnd(2,10),cup=pick([100,200,250,500]),t=Lt*1000/cup;return S(`Sebuah ember berisi ${Lt} liter air. Air dituang ke gelas yang masing-masing berisi ${cup} mL. Berapa gelas yang terisi penuh?`,t,[t*2,t+10,t+5,t-5,Lt*cup],`${Lt} liter = ${fmt(Lt*1000)} mL. ${fmt(Lt*1000)} ÷ ${cup} = ${t} gelas.`);},
 ()=>{const y=rnd(2,6),m=rnd(1,11);return S(`${y} tahun ${m} bulan = ... bulan`,y*12+m,[y*10+m,y*12,y*12+m+12,y+m,y*30+m],`${y} × 12 = ${y*12}, lalu ${y*12} + ${m} = ${y*12+m} bulan.`);},
 ()=>{const sh=rnd(18,23),sm_=pick([0,10,20,30,40,45,50]),h=rnd(2,5),m=pick([10,20,30,40,50]),t=sh*60+sm_+h*60+m;return S(`Pesawat lepas landas pukul ${pad(sh)}.${pad(sm_)} dan terbang selama ${h} jam ${m} menit. Pukul berapa pesawat mendarat (dalam waktu 24 jam)?`,timeStr(t),[timeStr(t+10),timeStr(t-10),timeStr(t+60),timeStr(t-60),timeStr(t+30)],`${pad(sh)}.${pad(sm_)} + ${h} jam ${m} menit = ${timeStr(t)}.`,{fill:false});},
 ()=>{const v=pick([40,60,80,100]),h=rnd(1,4),t=v*h+v/2;return S(`Sebuah mobil melaju ${v} km setiap jam. Berapa km jarak yang ditempuh selama ${h} jam 30 menit?`,t,[v*h,v*(h+1),t+10,t-10,v*h*2],`${h} jam 30 menit = ${h} jam + 1/2 jam. ${v} × ${h} = ${v*h} dan ${v} ÷ 2 = ${v/2}. Jaraknya ${v*h} + ${v/2} = ${t} km.`);},
 ()=>{const w=pick([20,25,40,50]),tn=rnd(2,6),k=tn*1000/w;return S(`${tn} ton beras dimasukkan ke dalam karung, tiap karung ${w} kg. Berapa karung yang diperlukan?`,k,[k*2,k+10,k-10,k+w,tn*w],`${tn} ton = ${fmt(tn*1000)} kg. ${fmt(tn*1000)} ÷ ${w} = ${k} karung.`);},
 ()=>{const sh=rnd(6,10),sm_=pick([0,5,10,15,20,30,40,50]),eh=sh+rnd(3,7),em=pick([0,5,10,15,20,30,40,50]),t=(eh*60+em)-(sh*60+sm_),hh=Math.floor(t/60),mm=t%60,ans=`${hh} jam ${mm} menit`;return S(`Kegiatan dimulai pukul ${pad(sh)}.${pad(sm_)} dan selesai pukul ${pad(eh)}.${pad(em)}. Berapa lama kegiatan itu?`,ans,[`${hh} jam ${(mm+10)%60} menit`,`${hh+1} jam ${mm} menit`,`${hh-1} jam ${mm} menit`,`${hh} jam ${(mm+30)%60} menit`],`Dari ${pad(sh)}.${pad(sm_)} sampai ${pad(eh)}.${pad(em)} = ${ans}.`,{fill:false});}
];

/* ---------- Kelas 4: Logika Aritmatika ---------- */
const EL=[
 ()=>{const s=rnd(1,30),d=pick([2,3,4,5,10]),t=[0,1,2,3,4].map(i=>s+i*d);return S(`Lanjutkan pola: ${t.join(", ")}, ...`,s+5*d,sm(s+5*d),`Setiap bilangan bertambah ${d}, jadi bilangan berikutnya ${s+5*d}.`);},
 ()=>{const s=rnd(60,100),d=pick([2,3,4,5,10]),t=[0,1,2,3,4].map(i=>s-i*d);return S(`Lanjutkan pola: ${t.join(", ")}, ...`,s-5*d,sm(s-5*d),`Setiap bilangan berkurang ${d}, jadi bilangan berikutnya ${s-5*d}.`);},
 ()=>{const s=rnd(1,5);return S(`Lanjutkan pola: ${s}, ${s*2}, ${s*4}, ${s*8}, ...`,s*16,[s*12,s*10,s*16+s,s*16-s,s*15],`Setiap bilangan dikali 2, jadi bilangan berikutnya ${s*16}.`);},
 ()=>{const a=rnd(2,9),x=rnd(3,30);return S(`Aku sebuah bilangan. Jika aku ditambah ${a}, hasilnya ${x+a}. Aku adalah ...`,x,sm(x),`${x+a} − ${a} = ${x}.`);},
 ()=>{const a=rnd(2,5),x=rnd(2,12);return S(`Aku sebuah bilangan. Jika aku dikali ${a}, hasilnya ${a*x}. Aku adalah ...`,x,sm(x),`${a*x} ÷ ${a} = ${x}.`);},
 ()=>{const n=rnd(11,90),ev=Math.random()<.5,t=ev?n+(n%2===0?2:1):n+(n%2===1?2:1);return S(`Bilangan ${ev?"genap":"ganjil"} terkecil yang lebih besar dari ${n} adalah ...`,t,[n,n+1,n+2,n+3,n+4].filter(x=>x!==t),`Bilangan ${ev?"genap":"ganjil"} setelah ${n} adalah ${t}.`);},
 ()=>{const a=rnd(10,40),b=rnd(5,30),n=pick(NAMA),m=pick(NAMA.filter(x=>x!==n));return S(`${n} punya ${a} kelereng. ${m} punya ${b} kelereng lebih banyak daripada ${n}. Berapa kelereng ${m}?`,a+b,sm(a+b),`${a} + ${b} = ${a+b} kelereng.`);},
 ()=>{const a=rnd(30,50),b=rnd(1,6);return S(`Ayah berumur ${a} tahun. Ibu lebih muda ${b} tahun dari Ayah. Berapa umur Ibu?`,a-b,sm(a-b),`${a} − ${b} = ${a-b} tahun.`);},
 ()=>{const n=rnd(100,999),s=String(n).split("").reduce((x,y)=>x+Number(y),0);return S(`Jumlah semua angka pada bilangan ${n} adalah ...`,s,sm(s),`${String(n).split("").join(" + ")} = ${s}.`);},
 ()=>{const vs=shuffle([12,25,38,47,53,66,71,89,90]).slice(0,3),big=Math.random()<.5,a=big?Math.max(...vs):Math.min(...vs);return S(`Bilangan ${big?"terbesar":"terkecil"} dari ${vs.join(", ")} adalah ...`,a,vs.filter(x=>x!==a).concat([a+1,a-1]),`${a} adalah yang ${big?"terbesar":"terkecil"} di antara ${vs.join(", ")}.`);},
 ()=>{const a=rnd(20,60),b=rnd(5,19),c=rnd(2,15),t=a+b-c;return S(`${a} + ${b} − ${c} = ...`,t,sm(t),`${a} + ${b} = ${a+b}, lalu ${a+b} − ${c} = ${t}.`);},
 ()=>{const x=rnd(3,20),s=x+rnd(5,20);return S(`... + ${s-x} = ${s}`,x,sm(x),`${s} − ${s-x} = ${x}.`);}
];
const XL=[
 ()=>{const s=rnd(1,5),c=rnd(1,3),t=[s];for(let i=0;i<4;i++)t.push(t[i]*2+c);const a=t[4]*2+c;return S(`Lanjutkan pola: ${t.join(", ")}, ...`,a,[a+1,a-1,a+c,t[4]*2,t[4]+t[3]],`Aturannya: kalikan 2 lalu tambah ${c}. ${t[4]} × 2 + ${c} = ${a}.`);},
 ()=>{const n=rnd(2,6),t=[0,1,2,3].map(i=>(n+i)**2+1),a=(n+4)**2+1;return S(`Lanjutkan pola: ${t.join(", ")}, ...`,a,[a+1,a-1,a+2,a+n,t[3]+n],`Polanya kuadrat bilangan berurutan lalu ditambah 1. (${n+4})² + 1 = ${a}.`);},
 ()=>{const x=rnd(2,9),y=rnd(2,9),t=[x,y];for(let i=2;i<6;i++)t.push(t[i-1]+t[i-2]);return S(`Lanjutkan pola: ${t.slice(0,5).join(", ")}, ...`,t[5],[t[5]+1,t[5]-1,t[4]*2,t[4]+t[2],t[5]+t[0]],`Setiap bilangan adalah jumlah dua bilangan sebelumnya: ${t[3]} + ${t[4]} = ${t[5]}.`);},
 ()=>{const x=rnd(10,60);return S(`Jumlah tiga bilangan berurutan adalah ${3*x}. Berapa bilangan yang terbesar?`,x+1,[x,x-1,x+2,x*3,x+3],`Bilangan tengah = ${3*x} ÷ 3 = ${x}, jadi ketiganya ${x-1}, ${x}, ${x+1}. Yang terbesar ${x+1}.`);},
 ()=>{const x=rnd(6,15),d=2*x;return S(`Umur Ibu 3 kali umur Ani. Selisih umur mereka ${d} tahun. Berapa umur Ani?`,x,[x+1,x-1,3*x,d,x+2],`Selisih = 3 × umur Ani − umur Ani = 2 × umur Ani = ${d}, jadi umur Ani ${x} tahun.`);},
 ()=>{const k=rnd(2,15),c=rnd(2,15),h=k+c,f=4*k+2*c;return S(`Di kandang ada ayam dan kambing. Jumlah kepalanya ${h} dan jumlah kakinya ${f}. Berapa ekor kambing?`,k,[c,k+1,k-1,k+2,h],`Jika semuanya ayam: ${h} × 2 = ${2*h} kaki. Kelebihannya ${f} − ${2*h} = ${f-2*h} kaki. Tiap kambing menambah 2 kaki, jadi ada ${k} ekor kambing.`);},
 ()=>{const q_=pick([3000,4000,5000,6000,7000]),p=pick([1000,1500,2000,2500]),a=2*q_+p,b=q_+p;return S(`2 buku dan 1 pensil harganya Rp ${fmt(a)}. 1 buku dan 1 pensil harganya Rp ${fmt(b)}. Berapa rupiah harga 1 buku?`,q_,[p,q_+500,q_-500,q_+1000,b],`(2 buku + 1 pensil) − (1 buku + 1 pensil) = 1 buku = ${fmt(a)} − ${fmt(b)} = ${fmt(q_)}.`);},
 ()=>{const n=rnd(4,10),t=n*(n-1)/2;return S(`Ada ${n} anak. Setiap dua anak berjabat tangan satu kali. Berapa jabat tangan seluruhnya?`,t,[n*(n-1),n*n,t+n,t-n,n+n-1],`Tiap anak berjabat tangan dengan ${n-1} anak lain: ${n} × ${n-1} = ${n*(n-1)}. Karena dihitung dua kali, dibagi 2 menjadi ${t}.`);},
 ()=>{const a=rnd(6,15),b=rnd(3,9),d=rnd(2,9),r=rnd(3,12),e=rnd(5,40),t=a*b-r+e;return S(`${a} × ${b} − ${d*r} ÷ ${d} + ${e} = ...`,t,[a*b-d*r+e,t+10,t-10,t+d,a*b-r-e],`Kerjakan × dan ÷ dulu: ${a*b} − ${r} + ${e} = ${t}.`);},
 ()=>{const k=pick([7,8,9,12,15]),n=rnd(100,500),t=Math.floor(n/k)*k+k;return S(`Bilangan terkecil yang lebih besar dari ${n} dan habis dibagi ${k} adalah ...`,t,[t-k,t+k,n+1,n+k,t+1],`${n} ÷ ${k} = ${Math.floor(n/k)} sisa ${n%k}. Kelipatan ${k} berikutnya adalah ${t}.`);},
 ()=>{const a=rnd(2,6),x=rnd(3,12),y=rnd(2,9),t=a*x+y;return S(`Jika p ★ q = ${a} × p + q, maka ${x} ★ ${y} = ...`,t,[x+y,a*y+x,t+a,t-a,a*(x+y)],`${a} × ${x} + ${y} = ${a*x} + ${y} = ${t}.`);},
 ()=>{const x=rnd(2,5)*1000,y=rnd(2,5)*500,n=rnd(4,9),t=x+(n-1)*y;return S(`Dina menabung Rp ${fmt(x)} pada hari pertama. Setiap hari berikutnya tabungannya naik Rp ${fmt(y)} dari hari sebelumnya. Berapa rupiah tabungan pada hari ke-${n}?`,t,[x+n*y,x+(n-2)*y,x*n,t+y,t-y],`Hari ke-${n}: ${fmt(x)} + ${n-1} × ${fmt(y)} = ${fmt(t)}.`);},
 ()=>{const a=rnd(3,9),b=rnd(3,9),c=rnd(2,9),t=(a+b)*c-a;return S(`(${a} + ${b}) × ${c} − ${a} = ...`,t,[a+b*c-a,(a+b)*(c-a),t+c,t-c,(a+b)*c],`Kurung dulu: ${a} + ${b} = ${a+b}. Lalu ${a+b} × ${c} = ${(a+b)*c}, dikurangi ${a} = ${t}.`);}
];

/* ---------- Kumpulan soal per materi dan tingkat ---------- */
const POOLS={
  hitung:{1:EH,2:H,3:XH},
  ukur3:{1:EU3,2:U3,3:XU3},
  besar:{1:EB,2:B,3:XB},
  pecahan:{1:EF,2:rest(F,F_EASY),3:XF},
  kpk:{1:EK,2:rest(K,K_EASY),3:XK},
  ukur:{1:EU4,2:U4,3:XU4},
  logika:{1:EL,2:L,3:XL}
};
const lvUnion=ids=>({1:ids.flatMap(i=>POOLS[i][1]),2:ids.flatMap(i=>POOLS[i][2]),3:ids.flatMap(i=>POOLS[i][3])});
POOLS.gabung3=lvUnion(["hitung","ukur3"]);
POOLS.gabung4=lvUnion(["besar","pecahan","kpk","ukur","logika"]);

const SUBJECTS=[{id:"mtk",title:"Matematika",icon:"🔢"},{id:"arab",title:"Bahasa Arab",icon:"🕌"}];
const LEVELS={1:{name:"Mudah",icon:"🌱"},2:{name:"Sedang",icon:"🔥"},3:{name:"Sangat Sulit",icon:"🚀"}};
const CURRICULUM={
  3:{mtk:[
    {id:"hitung",title:"Operasi Hitung",desc:"Tambah, kurang, kali, bagi, dan soal cerita.",icon:"🧮"},
    {id:"ukur3",title:"Berat dan Panjang",desc:"Kg, ons, gram, meter, cm, dan waktu.",icon:"⚖️"},
    {id:"gabung3",title:"Tantangan Gabungan",desc:"Campuran semua materi matematika kelas 3.",icon:"🏅"}
  ],arab:[]},
  4:{mtk:[
    {id:"besar",title:"Bilangan Besar",desc:"Nilai tempat, hitung bilangan besar, angka Romawi.",icon:"🔢"},
    {id:"pecahan",title:"Pecahan",desc:"Pecahan senilai, tambah-kurang, pecahan dari bilangan.",icon:"🍕"},
    {id:"kpk",title:"Faktor dan Kelipatan",desc:"Faktor, kelipatan, KPK, FPB, bilangan prima.",icon:"🔁"},
    {id:"ukur",title:"Pengukuran",desc:"Km, ton, kuintal, liter, mL, dan waktu.",icon:"📏"},
    {id:"logika",title:"Logika Aritmatika",desc:"Pola bilangan, teka-teki angka, soal cerita bertingkat.",icon:"🧠"},
    {id:"gabung4",title:"Tantangan Gabungan",desc:"Campuran semua materi matematika kelas 4.",icon:"🏅"}
  ],arab:[]}
};
function makeQuestions(lesson,level,profile){
  const pool=POOLS[lesson.id][level];
  const prev=profile&&Array.isArray(profile.seen)?profile.seen:[];
  const list=buildSet(pool,new Set(prev));
  if(profile)profile.seen=[...prev,...list.map(x=>hashKey(x.text))].slice(-500);
  return list;
}
