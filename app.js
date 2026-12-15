const $ = (id) => document.getElementById(id);
const AVATARS = ["🦊","🐼","🐱","🦁","🐸","🐰","🐻","🦄"];
const DB_KEY = "petualanganMatematika_v1";
// Tempel URL Web App Apps Script (berakhiran /exec) di sini agar profil tersimpan di cloud.
// Jika dikosongkan, aplikasi tetap jalan tetapi profil hanya tersimpan di perangkat.
const API_URL = "";
const BANK = {
  3: [
    {id:"tambah",title:"Penjumlahan",desc:"Menjumlahkan bilangan dengan tepat.",icon:"➕",questions:[
      q("245 + 132 = ...",["367","377","387","357"],1,"245 + 132 = 377."),
      q("125 + 240 = ...",["355","365","375","345"],1,"125 + 240 = 365."),
      q("316 + 121 = ...",["427","437","447","417"],1,"316 + 121 = 437."),
      q("Ibu punya 125 apel lalu membeli 25 lagi. Berapa apel ibu?",["140","145","150","155"],2,"125 + 25 = 150 apel."),
      q("450 + 230 = ...",["670","680","690","660"],1,"450 + 230 = 680.")
    ]},
    {id:"kurang",title:"Pengurangan",desc:"Belajar mengurangi bilangan.",icon:"➖",questions:[
      q("500 − 125 = ...",["375","385","365","475"],0,"500 − 125 = 375."),
      q("348 − 120 = ...",["218","228","238","248"],1,"348 − 120 = 228."),
      q("700 − 250 = ...",["400","450","500","550"],1,"700 − 250 = 450."),
      q("Ada 240 buku, 35 dipinjam. Sisa buku?",["195","205","215","225"],1,"240 − 35 = 205 buku."),
      q("625 − 300 = ...",["315","325","335","345"],1,"625 − 300 = 325.")
    ]},
    {id:"kali",title:"Perkalian",desc:"Menguasai perkalian dasar.",icon:"✖️",questions:[
      q("7 × 8 = ...",["54","56","58","64"],1,"7 × 8 = 56."),
      q("9 × 6 = ...",["45","52","54","56"],2,"9 × 6 = 54."),
      q("4 × 12 = ...",["36","42","48","52"],2,"4 × 12 = 48."),
      q("Ada 5 kantong berisi 6 kelereng. Jumlahnya?",["11","25","30","35"],2,"5 × 6 = 30 kelereng."),
      q("8 × 7 = ...",["54","56","64","72"],1,"8 × 7 = 56.")
    ]},
    {id:"bagi",title:"Pembagian",desc:"Membagi sama banyak.",icon:"➗",questions:[
      q("36 ÷ 6 = ...",["5","6","7","8"],1,"36 ÷ 6 = 6."),
      q("48 ÷ 8 = ...",["5","6","7","8"],1,"48 ÷ 8 = 6."),
      q("45 ÷ 5 = ...",["8","9","10","11"],1,"45 ÷ 5 = 9."),
      q("24 permen dibagi kepada 4 anak. Tiap anak mendapat?",["4","5","6","7"],2,"24 ÷ 4 = 6 permen."),
      q("63 ÷ 7 = ...",["7","8","9","10"],2,"63 ÷ 7 = 9.")
    ]}
  ],
  4: [
    {id:"besar",title:"Bilangan Besar",desc:"Mengenal dan menghitung bilangan besar.",icon:"🔢",questions:[
      q("Nilai angka 5 pada 3.542 adalah ...",["5","50","500","5.000"],2,"Angka 5 berada di tempat ratusan, nilainya 500."),
      q("2.350 + 1.200 = ...",["3.450","3.550","3.650","3.750"],1,"2.350 + 1.200 = 3.550."),
      q("4.000 − 1.750 = ...",["2.150","2.250","2.350","2.450"],1,"4.000 − 1.750 = 2.250."),
      q("Bilangan terbesar adalah ...",["3.405","3.450","3.054","3.504"],3,"3.504 adalah yang terbesar."),
      q("Urutan dari terkecil: 2.100, 1.900, 2.010",["1.900, 2.010, 2.100","2.100, 2.010, 1.900","2.010, 1.900, 2.100","1.900, 2.100, 2.010"],0,"Urutannya 1.900, 2.010, 2.100.")
    ]},
    {id:"pecahan",title:"Pecahan",desc:"Mengenal bagian dari satu keseluruhan.",icon:"🍕",questions:[
      q("Setengah ditulis ...",["1/3","1/2","2/3","2/4"],1,"Setengah ditulis 1/2."),
      q("Pecahan yang senilai dengan 1/2 adalah ...",["1/3","2/4","3/4","2/3"],1,"1/2 sama dengan 2/4."),
      q("Mana yang lebih besar?",["1/4","3/4","Sama besar","Tidak bisa dibandingkan"],1,"3/4 lebih besar daripada 1/4."),
      q("Satu pizza dibagi 4 sama besar. Satu potong adalah ...",["1/2","1/3","1/4","4/1"],2,"Satu dari empat bagian adalah 1/4."),
      q("2/5 dibaca ...",["Dua per lima","Lima per dua","Dua perlima puluh","Dua dan lima"],0,"2/5 dibaca dua per lima.")
    ]},
    {id:"kpk",title:"Faktor dan Kelipatan",desc:"Latihan faktor dan kelipatan sederhana.",icon:"🔁",questions:[
      q("Kelipatan 4 yang paling kecil setelah 4 adalah ...",["6","8","10","12"],1,"Kelipatan 4: 4, 8, 12, 16, ..."),
      q("Faktor dari 12 adalah ...",["1, 2, 3, 4, 6, 12","1, 3, 5, 12","2, 4, 8, 12","1, 2, 6, 8"],0,"Faktor 12 membagi 12 tanpa sisa."),
      q("KPK dari 2 dan 3 adalah ...",["4","5","6","9"],2,"Kelipatan persekutuan terkecilnya adalah 6."),
      q("FPB dari 8 dan 12 adalah ...",["2","4","6","8"],1,"Faktor persekutuan terbesar 8 dan 12 adalah 4."),
      q("Kelipatan 5 adalah ...",["12","15","18","22"],1,"15 adalah 5 × 3.")
    ]},
    {id:"ukur",title:"Pengukuran",desc:"Mengenal satuan panjang dan waktu.",icon:"📏",questions:[
      q("2 meter sama dengan ... cm",["20","100","200","2.000"],2,"1 meter = 100 cm, jadi 2 meter = 200 cm."),
      q("1 kilogram sama dengan ... gram",["10","100","500","1.000"],3,"1 kilogram = 1.000 gram."),
      q("1 jam sama dengan ... menit",["30","45","60","100"],2,"1 jam = 60 menit."),
      q("Panjang pensil paling tepat diukur dengan ...",["kilometer","sentimeter","kilogram","liter"],1,"Panjang pensil biasa diukur dalam sentimeter."),
      q("3 jam sama dengan ... menit",["120","150","180","240"],2,"3 × 60 = 180 menit.")
    ]}
  ]
};
function q(text,answers,correct,explain){return {text,answers,correct,explain};}
/*GEN-START*/
/* ===== Pembuat soal otomatis: setiap latihan mendapat 5 soal baru dengan angka acak ===== */
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const pick=a=>a[rnd(0,a.length-1)];
function shuffle(a){const r=[...a];for(let i=r.length-1;i>0;i--){const j=rnd(0,i);[r[i],r[j]]=[r[j],r[i]];}return r;}
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,".");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
function mc(text,correct,wrongs,explain,f=fmt){
  const c=f(correct),w=[];
  wrongs.forEach(x=>{if(typeof x==="number"&&x<0)return;const s=f(x);if(s!==c&&!w.includes(s))w.push(s);});
  if(typeof correct==="number"){for(let k=1;w.length<3&&k<200;k++){for(const x of [correct+k,correct-k]){const s=f(x);if(x>=0&&s!==c&&!w.includes(s)&&w.length<3)w.push(s);}}}
  if(w.length<3)throw new Error("pilihan jawaban kurang: "+text);
  const answers=shuffle([c,...shuffle(w).slice(0,3)]);
  return q(text,answers,answers.indexOf(c),explain);
}
function five(makers){const out=[],seen=new Set();for(const mk of makers){let item,t=0;do{item=mk();t++;}while(seen.has(item.text)&&t<40);seen.add(item.text);out.push(item);}return out;}
const NAMA=["Ibu","Ayah","Budi","Sari","Dina","Raka","Tika","Bima","Nana","Dodi"];
const BENDA=["apel","jeruk","kelereng","buku","permen","stiker","pensil","kue","balon","mangga"];
const near=n=>[n+1,n-1,n+10,n-10,n+100,n-100,n+2,n-2];

/* Kelas 3 */
const plusPlain=()=>{const a=rnd(100,499),b=rnd(100,499);return mc(`${a} + ${b} = ...`,a+b,near(a+b),`${a} + ${b} = ${a+b}.`);};
const plusWord=()=>{const n=pick(NAMA),it=pick(BENDA),a=rnd(110,480),b=rnd(20,300);return mc(`${n} punya ${a} ${it}, lalu mendapat ${b} lagi. Berapa jumlah ${it} sekarang?`,a+b,near(a+b),`${a} + ${b} = ${a+b} ${it}.`);};
const plusMiss=()=>{const a=rnd(100,400),b=rnd(50,300);return mc(`${a} + ... = ${a+b}`,b,near(b),`${a+b} − ${a} = ${b}, jadi ${a} + ${b} = ${a+b}.`);};
const minusPlain=()=>{const a=rnd(300,900),b=rnd(100,a-100);return mc(`${a} − ${b} = ...`,a-b,near(a-b),`${a} − ${b} = ${a-b}.`);};
const minusWord=()=>{const it=pick(BENDA),a=rnd(200,900),b=rnd(20,Math.min(300,a-50));return mc(`Ada ${a} ${it}, ${b} di antaranya diberikan kepada teman. Berapa sisa ${it}?`,a-b,near(a-b),`${a} − ${b} = ${a-b} ${it}.`);};
const minusMiss=()=>{const a=rnd(300,900),b=rnd(50,a-100);return mc(`${a} − ... = ${a-b}`,b,near(b),`${a} − ${a-b} = ${b}, jadi ${a} − ${b} = ${a-b}.`);};
const timesPlain=()=>{const a=rnd(3,9),b=rnd(3,12);return mc(`${a} × ${b} = ...`,a*b,[a*b+a,a*b-a,a*b+b,a*b-b,a*b+1,a*b-1,a*b+10],`${a} × ${b} = ${a*b}.`);};
const timesWord=()=>{const it=pick(BENDA),a=rnd(3,9),b=rnd(3,9);return mc(`Ada ${a} kantong, setiap kantong berisi ${b} ${it}. Berapa jumlah seluruh ${it}?`,a*b,[a*b+a,a*b-a,a*b+b,a*b-b,a+b,a*b+1],`${a} × ${b} = ${a*b} ${it}.`);};
const timesMiss=()=>{const a=rnd(3,9),b=rnd(3,9);return mc(`${a} × ... = ${a*b}`,b,near(b),`${a*b} ÷ ${a} = ${b}, jadi ${a} × ${b} = ${a*b}.`);};
const divPlain=()=>{const d=rnd(2,9),r=rnd(3,12);return mc(`${d*r} ÷ ${d} = ...`,r,[r+1,r-1,r+2,r-2,d,r+d],`${d*r} ÷ ${d} = ${r}.`);};
const divWord=()=>{const it=pick(BENDA),d=rnd(2,9),r=rnd(3,9);return mc(`${d*r} ${it} dibagi sama banyak kepada ${d} anak. Berapa ${it} yang diterima setiap anak?`,r,[r+1,r-1,r+2,r-2,d,r+d],`${d*r} ÷ ${d} = ${r} ${it}.`);};
const divMiss=()=>{const d=rnd(2,9),r=rnd(3,9);return mc(`${d*r} ÷ ... = ${r}`,d,near(d),`${d*r} ÷ ${d} = ${r}.`);};

/* Kelas 4: bilangan besar */
function perms(a){return a.length<=1?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));}
const bigPlace=()=>{const ds=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4),w=[1000,100,10,1],nm=["ribuan","ratusan","puluhan","satuan"];const num=ds.reduce((s,d,i)=>s+d*w[i],0),pos=rnd(0,3),d=ds[pos],val=d*w[pos];return mc(`Nilai angka ${d} pada ${fmt(num)} adalah ...`,val,[0,1,2,3].filter(i=>i!==pos).map(i=>d*w[i]),`Angka ${d} berada di tempat ${nm[pos]}, nilainya ${fmt(val)}.`);};
const bigPlus=()=>{const a=rnd(10,60)*50,b=rnd(10,60)*50;return mc(`${fmt(a)} + ${fmt(b)} = ...`,a+b,[a+b+100,a+b-100,a+b+1000,a+b-1000,a+b+50,a+b-50],`${fmt(a)} + ${fmt(b)} = ${fmt(a+b)}.`);};
const bigMinus=()=>{const a=rnd(40,95)*100,b=rnd(5,35)*50;return mc(`${fmt(a)} − ${fmt(b)} = ...`,a-b,[a-b+100,a-b-100,a-b+1000,a-b-1000,a-b+50,a-b-50],`${fmt(a)} − ${fmt(b)} = ${fmt(a-b)}.`);};
const bigMax=()=>{const ds=shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,4);const ps=shuffle(perms(ds).filter(p=>p[0]!==0)).slice(0,4).map(p=>+p.join(""));const big=Math.random()<.5,ans=big?Math.max(...ps):Math.min(...ps);return mc(`Bilangan ${big?"terbesar":"terkecil"} adalah ...`,ans,ps.filter(x=>x!==ans),`${fmt(ans)} adalah yang ${big?"terbesar":"terkecil"} di antara ${ps.map(fmt).join(", ")}.`);};
const bigOrder=()=>{const base=rnd(15,35)*100,set=new Set();while(set.size<3)set.add(base+rnd(-3,3)*100+rnd(-3,3)*10);const n=[...set],asc=[...n].sort((a,b)=>a-b),desc=[...asc].reverse(),line=a=>a.map(fmt).join(", ");const rest=perms(asc).map(line).filter(s=>s!==line(asc)&&s!==line(desc));return mc(`Urutan dari terkecil: ${line(shuffle(n))}`,line(asc),[line(desc),...shuffle(rest).slice(0,2)],`Urutannya ${line(asc)}.`,String);};

/* Kelas 4: pecahan */
const KATA=["nol","satu","dua","tiga","empat","lima","enam","tujuh","delapan","sembilan"];
const BASEFR=[[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5]];
const fracRead=()=>{const b=rnd(3,9),a=rnd(1,b-1);return mc(`${a}/${b} dibaca ...`,cap(`${KATA[a]} per ${KATA[b]}`),[cap(`${KATA[b]} per ${KATA[a]}`),cap(`${KATA[a]} dan ${KATA[b]}`),cap(`${KATA[b]} dan ${KATA[a]}`)],`${a}/${b} dibaca ${KATA[a]} per ${KATA[b]}.`,String);};
const fracEqual=()=>{const [a,b]=pick(BASEFR),k=rnd(2,4);const wr=[[a+k,b+k],[a*k,b+k],[a+1,b*k],[a,b*k],[a*k,b],[a+k,b*k]].filter(([x,y])=>x*b!==y*a&&!(x===a*k&&y===b*k)).map(([x,y])=>`${x}/${y}`);return mc(`Pecahan yang senilai dengan ${a}/${b} adalah ...`,`${a*k}/${b*k}`,wr,`${a}/${b} sama dengan ${a*k}/${b*k} (pembilang dan penyebut sama-sama dikali ${k}).`,String);};
const fracCompare=()=>{const d=rnd(3,9),x=rnd(1,d-1);let y=rnd(1,d-1);while(y===x)y=rnd(1,d-1);const big=Math.max(x,y),small=Math.min(x,y);return mc(`Mana yang lebih besar: ${x}/${d} atau ${y}/${d}?`,`${big}/${d}`,[`${small}/${d}`,"Sama besar","Tidak bisa dibandingkan"],`Penyebutnya sama, jadi ${big}/${d} lebih besar daripada ${small}/${d}.`,String);};
const fracSlice=()=>{const n=rnd(3,8);return mc(`Satu pizza dibagi ${n} sama besar. Satu potong adalah ...`,`1/${n}`,[`1/${n+1}`,`1/${n-1}`,`${n}/1`],`Satu dari ${n} bagian yang sama besar adalah 1/${n}.`,String);};
const fracEaten=()=>{const n=rnd(4,9);let x=rnd(1,n-1);while(2*x===n)x=rnd(1,n-1);const it=pick(["roti","kue","cokelat"]);return mc(`Sebuah ${it} dipotong menjadi ${n} bagian sama besar. ${x} bagian dimakan. Pecahan bagian yang dimakan adalah ...`,`${x}/${n}`,[`${n-x}/${n}`,`${n}/${x}`,`${x}/${n+1}`,`${x}/${n-x}`],`${x} dari ${n} bagian ditulis ${x}/${n}.`,String);};

/* Kelas 4: faktor dan kelipatan */
const kpMult=()=>{const k=rnd(3,9),m=rnd(3,9);return mc(`Bilangan yang merupakan kelipatan ${k} adalah ...`,k*m,[k*m+1,k*m-1,k*m+2],`${k*m} adalah ${k} × ${m}, jadi ${k*m} kelipatan ${k}.`);};
const kpFactor=()=>{const n=pick([12,18,20,24,30,36,40,42]);const fs=[];for(let i=2;i<n;i++)if(n%i===0)fs.push(i);const non=[];for(let i=2;i<n;i++)if(n%i!==0)non.push(i);const f=pick(fs);return mc(`Bilangan yang merupakan faktor dari ${n} adalah ...`,f,shuffle(non).slice(0,3),`${n} ÷ ${f} = ${n/f} tanpa sisa, jadi ${f} adalah faktor dari ${n}.`);};
const kpKpk=()=>{const [a,b]=pick([[2,3],[3,4],[2,5],[4,6],[3,5],[2,6],[3,6],[4,5],[6,8],[4,10]]);const l=lcm(a,b);return mc(`KPK dari ${a} dan ${b} adalah ...`,l,[a*b,a+b,l*2,l+a,l+b,l-a],`Kelipatan persekutuan terkecil dari ${a} dan ${b} adalah ${l}.`);};
const kpFpb=()=>{const [a,b]=pick([[8,12],[12,18],[10,15],[6,9],[16,24],[18,24],[20,30],[12,16],[14,21],[15,25]]);const g=gcd(a,b);return mc(`FPB dari ${a} dan ${b} adalah ...`,g,[g*2,g+1,g-1,a,b,g*3],`Faktor persekutuan terbesar dari ${a} dan ${b} adalah ${g}.`);};
const kpThree=()=>{const k=rnd(2,9),line=(...n)=>n.join(", ");return mc(`Tiga kelipatan pertama dari ${k} adalah ...`,line(k,2*k,3*k),[line(k,k+1,k+2),line(k,2*k,4*k),line(2*k,3*k,4*k),line(k,k*k,k*k*k)],`Kelipatan ${k}: ${line(k,2*k,3*k)}, ...`,String);};

/* Kelas 4: pengukuran */
const UNITS=["kilometer","meter","sentimeter","kilogram","gram","liter","menit","jam"];
const TOOLS=[["Panjang pensil paling tepat diukur dengan satuan ...","sentimeter"],["Jarak rumah ke kota lain paling tepat diukur dengan satuan ...","kilometer"],["Berat sebutir telur paling tepat diukur dengan satuan ...","gram"],["Berat sekarung beras paling tepat diukur dengan satuan ...","kilogram"],["Isi air dalam galon paling tepat diukur dengan satuan ...","liter"],["Panjang lapangan sepak bola paling tepat diukur dengan satuan ...","meter"],["Lamanya waktu istirahat sekolah paling tepat diukur dengan satuan ...","menit"]];
const ukM=()=>{const n=rnd(2,9);return mc(`${n} meter sama dengan ... cm`,n*100,[n*10,n*1000,n*100+100],`1 meter = 100 cm, jadi ${n} meter = ${n*100} cm.`);};
const ukKg=()=>{const n=rnd(2,9);return mc(`${n} kilogram sama dengan ... gram`,n*1000,[n*100,n*10,n*10000],`1 kilogram = 1.000 gram, jadi ${n} kilogram = ${fmt(n*1000)} gram.`);};
const ukJam=()=>{const n=rnd(2,6);return mc(`${n} jam sama dengan ... menit`,n*60,[n*50,n*100,n*30,n*60+30],`${n} × 60 = ${n*60} menit.`);};
const ukKm=()=>{const n=rnd(2,9);return mc(`${n} kilometer sama dengan ... meter`,n*1000,[n*100,n*10,n*10000],`1 kilometer = 1.000 meter, jadi ${n} kilometer = ${fmt(n*1000)} meter.`);};
const ukTool=()=>{const [t,u]=pick(TOOLS);return mc(t,u,shuffle(UNITS.filter(x=>x!==u)).slice(0,3),`Satuan yang paling tepat adalah ${u}.`,String);};

const GEN={
  tambah:()=>five([plusPlain,plusPlain,plusWord,plusWord,plusMiss]),
  kurang:()=>five([minusPlain,minusPlain,minusWord,minusWord,minusMiss]),
  kali:()=>five([timesPlain,timesPlain,timesWord,timesWord,timesMiss]),
  bagi:()=>five([divPlain,divPlain,divWord,divWord,divMiss]),
  besar:()=>five([bigPlace,bigPlus,bigMinus,bigMax,bigOrder]),
  pecahan:()=>five([fracRead,fracEqual,fracCompare,fracSlice,fracEaten]),
  kpk:()=>five([kpMult,kpFactor,kpKpk,kpFpb,kpThree]),
  ukur:()=>five([ukM,ukKg,ukJam,ukKm,ukTool])
};
Object.values(BANK).flat().forEach(l=>{if(GEN[l.id])l.gen=GEN[l.id];});
function makeQuestions(lesson){
  if(lesson.gen){try{const list=lesson.gen();if(Array.isArray(list)&&list.length===5)return list;}catch(err){console.warn("Pembuat soal gagal, memakai soal cadangan.",err);}}
  return shuffle(lesson.questions).slice(0,5);
}
/*GEN-END*/

let state = loadState(), activeProfile = null, currentLesson = null, currentGrade = 3, questions = [], questionRecords = [], questionIndex = 0, score = 0, answered = false, selectedAvatar = AVATARS[0], selectedPhoto = null, deferredInstall = null;
function loadState(){try{const s=JSON.parse(localStorage.getItem(DB_KEY));return s&&Array.isArray(s.profiles)?s:{profiles:[]};}catch{return {profiles:[]};}}
function saveState(){localStorage.setItem(DB_KEY,JSON.stringify(state));}
function show(screen){["homeScreen","learningScreen","quizScreen","resultScreen"].forEach(id=>$(id).hidden=id!==screen);}
function renderProfiles(){
 const root=$("profiles");root.innerHTML="";
 state.profiles.forEach(p=>{
  const b=document.createElement("button");b.className="profile-card";
  const visual=document.createElement("span");visual.className="profile-avatar";
  if(p.photo){const img=document.createElement("img");img.className="profile-photo";img.src=p.photo;img.alt="Foto profil";visual.appendChild(img);}else{visual.textContent=p.avatar||AVATARS[0];}
  const name=document.createElement("strong");name.textContent=p.name;
  const hint=document.createElement("small");hint.textContent="Pilih profil";
  b.append(visual,name,hint);b.onclick=()=>selectProfile(p.id);root.appendChild(b);
 });
 const add=document.createElement("button");add.className="profile-card add-card";add.innerHTML='<span class="profile-avatar">＋</span><strong>Buat Profile untuk memulai</strong><small>Tambah profil anak</small>';add.onclick=openProfileDialog;root.appendChild(add);
}
function openProfileDialog(){selectedAvatar=AVATARS[0];selectedPhoto=null;$("childName").value="";$("profilePhoto").value="";$("photoPreviewWrap").hidden=true;renderAvatarChoices();$("profileDialog").showModal();}
function renderAvatarChoices(){const root=$("avatarChoices");root.innerHTML="";AVATARS.forEach(a=>{const b=document.createElement("button");b.type="button";b.className="avatar-choice"+(a===selectedAvatar?" selected":"");b.textContent=a;b.onclick=()=>{selectedAvatar=a;selectedPhoto=null;$("profilePhoto").value="";$("photoPreviewWrap").hidden=true;renderAvatarChoices();};root.appendChild(b);});}
function compressProfilePhoto(file){
 return new Promise((resolve,reject)=>{
  if(!file || !file.type.startsWith("image/")){reject(new Error("Pilih file gambar yang valid."));return;}
  const reader=new FileReader();
  reader.onerror=()=>reject(new Error("Foto tidak bisa dibaca."));
  reader.onload=()=>{const img=new Image();img.onerror=()=>reject(new Error("Format foto ini belum didukung browser. Coba JPG atau PNG."));img.onload=()=>{
   const max=240,scale=Math.min(1,max/Math.max(img.width,img.height));
   const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
   const ctx=canvas.getContext("2d");ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
   resolve(canvas.toDataURL("image/jpeg",0.7));
  };img.src=reader.result;};
  reader.readAsDataURL(file);
 });
}
$("profilePhoto").addEventListener("change",async e=>{
 const file=e.target.files&&e.target.files[0];if(!file)return;
 try{selectedPhoto=await compressProfilePhoto(file);$("photoPreview").src=selectedPhoto;$("photoPreviewWrap").hidden=false;renderAvatarChoices();}
 catch(err){alert(err.message);e.target.value="";selectedPhoto=null;}
});
$("removePhotoBtn").onclick=()=>{selectedPhoto=null;$("profilePhoto").value="";$("photoPreviewWrap").hidden=true;};
$("profileForm").addEventListener("submit",e=>{if(e.submitter?.value==="cancel")return;e.preventDefault();const name=$("childName").value.trim();if(!name)return;const p={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),name,avatar:selectedAvatar,photo:selectedPhoto,stars:0,completed:0,history:[],code:newCode()};state.profiles.push(p);try{saveState();}catch(err){state.profiles.pop();alert("Penyimpanan perangkat penuh. Coba pilih foto yang lebih kecil atau hapus beberapa data situs.");return;}$("profileDialog").close();renderProfiles();selectProfile(p.id);syncProfile(p);if(API_URL)alert("Profil dibuat. Kode profil: "+p.code+"\nCatat kode ini untuk memulihkan profil jika data browser terhapus. Kode juga ada di menu Bimbingan Orang Tua.");});

function selectProfile(id){activeProfile=state.profiles.find(p=>p.id===id);if(!activeProfile)return;$("childTitle").textContent=`Halo, ${activeProfile.name}!`; if(activeProfile.photo){$("childAvatar").innerHTML="";const img=document.createElement("img");img.src=activeProfile.photo;img.alt="Foto profil";img.className="large-profile-photo";$("childAvatar").appendChild(img);}else{$("childAvatar").textContent=activeProfile.avatar||AVATARS[0];}$("totalStars").textContent=`${activeProfile.stars||0} ⭐`;$("completedCount").textContent=activeProfile.completed||0;closeAllGrades();$("parentReviewArea").hidden=true;$("parentReviewBtn").classList.remove("active");updateStats();show("learningScreen");}
$("backBtn").onclick=()=>{activeProfile=null;renderProfiles();show("homeScreen");};
function closeAllGrades(){document.querySelectorAll(".grade-choice").forEach(b=>{b.classList.remove("active");b.setAttribute("aria-expanded","false");});document.querySelectorAll(".lesson-list").forEach(l=>{l.hidden=true;});}
document.querySelectorAll(".grade-choice").forEach(b=>b.onclick=()=>{const grade=Number(b.dataset.grade);const wasOpen=b.classList.contains("active");closeAllGrades();if(wasOpen)return;b.classList.add("active");b.setAttribute("aria-expanded","true");renderLessons(grade);b.scrollIntoView({behavior:"smooth",block:"start"});});
function updateStats(){if(!activeProfile)return;$("totalStars").textContent=`${activeProfile.stars||0} ⭐`;$("completedCount").textContent=activeProfile.completed||0;}
function renderLessons(grade){const root=$("lessonList"+grade);root.hidden=false;root.innerHTML="";BANK[grade].forEach(lesson=>{const card=document.createElement("article");card.className="lesson-card";card.innerHTML=`<h3>${lesson.icon} ${lesson.title}</h3><p>${lesson.desc}</p><button class="primary-btn">Mulai latihan</button>`;card.querySelector("button").onclick=()=>startQuiz(grade,lesson);root.appendChild(card);});}
function startQuiz(grade,lesson){currentGrade=grade;currentLesson=lesson;questions=makeQuestions(lesson);questionIndex=0;score=0;questionRecords=[];show("quizScreen");$("quizLessonName").textContent=`Kelas ${grade} • ${lesson.title}`;renderQuestion();}
function renderQuestion(){answered=false;const item=questions[questionIndex];$("questionCounter").textContent=`Soal ${questionIndex+1}/${questions.length}`;$("progressBar").style.width=`${questionIndex/questions.length*100}%`;$("questionText").textContent=item.text;$("feedback").textContent="";$("nextQuestionBtn").disabled=true;$("nextQuestionBtn").textContent=questionIndex===questions.length-1?"Lihat hasil 🏆":"Soal berikutnya →";const root=$("answers");root.innerHTML="";item.answers.forEach((a,i)=>{const b=document.createElement("button");b.className="answer-btn";b.textContent=`${String.fromCharCode(65+i)}. ${a}`;b.onclick=()=>chooseAnswer(i,b);root.appendChild(b);});}
function chooseAnswer(index,button){if(answered)return;answered=true;const item=questions[questionIndex];questionRecords.push({question:item.text,answers:[...item.answers],selectedIndex:index,correctIndex:item.correct,correct:index===item.correct,explanation:item.explain});const buttons=[...$("answers").children];buttons.forEach((b,i)=>{b.disabled=true;if(i===item.correct)b.classList.add("correct");});if(index===item.correct){score++;$("feedback").textContent="Hebat! Jawabanmu benar 🎉";$("feedback").style.color="#15803d";}else{$("feedback").textContent=`Belum tepat. ${item.explain}`;$("feedback").style.color="#b45309";button.classList.add("wrong");}if(index===item.correct)$("feedback").textContent+=` ${item.explain}`;$("nextQuestionBtn").disabled=false;}
$("nextQuestionBtn").onclick=()=>{if(!answered)return;questionIndex++;if(questionIndex<questions.length)renderQuestion();else finishQuiz();};
function finishQuiz(){const stars=score===5?3:score>=3?2:score>=1?1:0;activeProfile.stars=(activeProfile.stars||0)+stars;activeProfile.completed=(activeProfile.completed||0)+1;activeProfile.history=activeProfile.history||[];activeProfile.history.push({date:new Date().toISOString(),grade:currentGrade,lesson:currentLesson.title,score,total:questions.length,stars,details:questionRecords.map(x=>({...x}))});try{saveState();}catch(err){alert("Penyimpanan perangkat penuh, hasil latihan ini mungkin tidak tersimpan.");}syncProfile(activeProfile);$("resultScore").textContent=`${score}/${questions.length}`;$("resultStars").textContent=`Kamu mendapat ${stars} bintang ⭐`;$("resultSummary").textContent=`Latihan ${currentLesson.title} selesai. ${score===5?"Luar biasa, semua jawaban benar!":"Terus berlatih, kamu pasti makin hebat!"}`;show("resultScreen");}
$("quizBackBtn").onclick=()=>show("learningScreen");
$("resultHomeBtn").onclick=()=>{updateStats();show("learningScreen");};
$("installBtn").onclick=async()=>{if(deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("installBtn").hidden=true;}else{alert("Untuk memasang di iPhone/iPad, buka menu Bagikan lalu pilih 'Tambahkan ke Layar Utama'. Di Android, gunakan menu browser lalu pilih 'Install aplikasi' atau 'Tambahkan ke layar utama'.");}};
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("installBtn").hidden=false;});
window.addEventListener("appinstalled",()=>{$("installBtn").hidden=true;deferredInstall=null;});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.error));
function renderParentHistory(){
 const root=$("parentHistoryList");root.innerHTML="";
 const history=[...(activeProfile?.history||[])].reverse();
 if(!history.length){root.innerHTML='<p class="hint">Belum ada latihan yang selesai untuk profil ini. Setelah anak menyelesaikan latihan, hasil koreksinya akan muncul di sini.</p>';return;}
 history.forEach((attempt,idx)=>{
  const card=document.createElement("article");card.className="lesson-card";
  const date=attempt.date?new Date(attempt.date).toLocaleString("id-ID"):"Tanggal tidak tersedia";
  const heading=document.createElement("h3");heading.textContent=`${attempt.lesson||"Latihan"} • ${attempt.score||0}/${attempt.total||0}`;
  const meta=document.createElement("p");meta.textContent=`Kelas ${attempt.grade||"-"} • ${date} • ${attempt.stars||0} ⭐`;
  card.append(heading,meta);
  if(!attempt.details||!attempt.details.length){const old=document.createElement("p");old.className="hint";old.textContent="Rincian jawaban tidak tersedia untuk latihan lama. Rincian akan tersimpan untuk latihan berikutnya.";card.appendChild(old);}
  else attempt.details.forEach((d,i)=>{
   const item=document.createElement("div");item.className="review-item";
   const q=document.createElement("strong");q.textContent=`${i+1}. ${d.question}`;
   const child=document.createElement("p");child.textContent=`Jawaban anak: ${d.answers?.[d.selectedIndex]??"Tidak diketahui"}`;
   const correct=document.createElement("p");correct.textContent=`Jawaban benar: ${d.answers?.[d.correctIndex]??"Tidak diketahui"}`;
   const status=document.createElement("p");status.className=d.correct?"review-correct":"review-wrong";status.textContent=d.correct?"✓ Benar":"✗ Perlu dibahas bersama";
   const explain=document.createElement("p");explain.textContent=`Pembahasan: ${d.explanation||"Belum ada pembahasan."}`;
   item.append(q,child,correct,status,explain);card.appendChild(item);
  });
  root.appendChild(card);
 });
}
$("parentReviewBtn").onclick=()=>{const area=$("parentReviewArea");if(!area.hidden){closeParentReview();return;}renderProfileCode();renderParentHistory();area.hidden=false;$("parentReviewBtn").classList.add("active");area.scrollIntoView({behavior:"smooth",block:"start"});};
function closeParentReview(){$("parentReviewArea").hidden=true;$("parentReviewBtn").classList.remove("active");}
$("closeParentReviewBtn").onclick=closeParentReview;

/* ===== Batal / tutup dialog profil (type="button" supaya tidak terblokir validasi nama) ===== */
$("cancelProfileBtn").onclick=()=>$("profileDialog").close();
$("closeProfileBtn").onclick=()=>$("profileDialog").close();

/* ===== Kode profil & sinkron cloud (Google Apps Script) ===== */
function newCode(){const abc="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";const r=new Uint32Array(8);crypto.getRandomValues(r);const c=[...r].map(n=>abc[n%abc.length]).join("");return c.slice(0,4)+"-"+c.slice(4);}
function renderProfileCode(){const box=$("profileCodeBox");if(!API_URL||!activeProfile||!activeProfile.code){box.hidden=true;return;}$("profileCode").textContent=activeProfile.code;box.hidden=false;}
const syncing=new Set();
async function syncProfile(p){
 if(!API_URL||!p||!p.code||syncing.has(p.id)||navigator.onLine===false)return;
 syncing.add(p.id);
 const pending=(p.history||[]).filter(h=>!h.synced);
 try{
  const res=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"sync",code:p.code,name:p.name,avatar:p.avatar||"",photo:p.photo||"",stars:p.stars||0,completed:p.completed||0,attempts:pending})});
  const data=await res.json();
  if(data&&data.ok){pending.forEach(h=>{h.synced=true;});try{saveState();}catch{}}
 }catch(err){console.warn("Sinkronisasi ditunda, akan dicoba lagi.",err);}
 finally{syncing.delete(p.id);}
}
async function restoreByCode(raw){
 let code=String(raw||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
 if(code.length!==8)throw new Error("Kode harus 8 karakter, contoh: ABCD-EFGH.");
 code=code.slice(0,4)+"-"+code.slice(4);
 const res=await fetch(`${API_URL}?action=restore&kode=${encodeURIComponent(code)}`);
 const data=await res.json();
 if(!data||!data.ok)throw new Error((data&&data.error)||"Kode tidak ditemukan.");
 const r=data.profile||{};const hist=(data.history||[]).map(h=>({...h,synced:true}));
 let p=state.profiles.find(x=>x.code===code);
 if(!p){p={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),name:r.name||"Petualang",avatar:r.avatar||AVATARS[0],photo:r.photo||null,stars:Number(r.stars)||0,completed:Number(r.completed)||0,history:hist,code};state.profiles.push(p);}
 else{const have=new Set((p.history||[]).map(h=>h.date));hist.forEach(h=>{if(!have.has(h.date))p.history.push(h);});p.history.sort((a,b)=>String(a.date).localeCompare(String(b.date)));p.stars=Math.max(p.stars||0,Number(r.stars)||0);p.completed=Math.max(p.completed||0,Number(r.completed)||0);}
 saveState();renderProfiles();return p;
}
$("restoreBtn").onclick=()=>{$("restoreCode").value="";$("restoreMsg").textContent="";$("restoreDialog").showModal();};
$("cancelRestoreBtn").onclick=()=>$("restoreDialog").close();
$("closeRestoreBtn").onclick=()=>$("restoreDialog").close();
$("confirmRestoreBtn").onclick=async()=>{
 const btn=$("confirmRestoreBtn"),msg=$("restoreMsg");btn.disabled=true;msg.textContent="Mencari profil...";
 try{const p=await restoreByCode($("restoreCode").value);$("restoreDialog").close();selectProfile(p.id);}
 catch(err){msg.textContent=err.message||"Gagal memulihkan profil. Periksa koneksi internet.";}
 finally{btn.disabled=false;}
};

/* ===== Mulai aplikasi ===== */
state.profiles.forEach(p=>{if(!p.code)p.code=newCode();});
try{saveState();}catch{}
renderProfiles();
if(API_URL){$("restoreBtn").hidden=false;state.profiles.forEach(syncProfile);window.addEventListener("online",()=>state.profiles.forEach(syncProfile));}
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
