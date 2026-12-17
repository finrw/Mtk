/* arab.js: Bahasa Arab (kosakata dan percakapan) kelas 3 dan 4, tiga tingkat.
   Dimuat setelah soal.js dan sebelum app.js. Untuk menambah kata, cukup tambah baris di daftar V (format: arab|latin|arti;arti lain|emoji). */
(function(){
const CAT={sekolah:"benda di sekolah",keluarga:"anggota keluarga",tubuh:"anggota tubuh",warna:"warna",angka:"angka",hewan:"hewan",makanan:"makanan dan minuman",rumah:"benda di rumah",kegiatan:"kegiatan (kata kerja)",tempat:"tempat",profesi:"pekerjaan",hari:"hari dan waktu",sifat:"sifat",alam:"alam",pakaian:"pakaian dan perlengkapan",kendaraan:"kendaraan"};
const parse=(cat,rows)=>rows.map(r=>{const p=r.split("|"),m=p[2].split(";");return {cat,ar:p[0],lat:p[1],id:m[0],alt:m.slice(1),em:p[3]||""};});
const V={
sekolah:parse("sekolah",["كتاب|kitab|buku|📘","قلم|qalam|pena;pensil|✏️","دفتر|daftar|buku tulis|📓","مدرسة|madrasah|sekolah|🏫","فصل|fashl|kelas","سبورة|sabburah|papan tulis","كرسي|kursi|kursi|🪑","مكتب|maktab|meja tulis","مسطرة|mistharah|penggaris|📏","ممحاة|mimhah|penghapus","حقيبة|haqibah|tas|🎒","معلم|mu'allim|guru","طالب|thalib|siswa","باب|bab|pintu|🚪","نافذة|nafidzah|jendela","ساعة|sa'ah|jam|⏰"]),
keluarga:parse("keluarga",["أب|ab|ayah|👨","أم|umm|ibu|👩","أخ|akh|saudara laki-laki;kakak laki-laki;adik laki-laki","أخت|ukht|saudara perempuan;kakak perempuan;adik perempuan","جد|jadd|kakek|👴","جدة|jaddah|nenek|👵","ابن|ibn|anak laki-laki|👦","بنت|bint|anak perempuan|👧","أسرة|usrah|keluarga|👪"]),
tubuh:parse("tubuh",["رأس|ra's|kepala","عين|'ain|mata|👁️","أذن|udzun|telinga|👂","أنف|anf|hidung|👃","فم|fam|mulut|👄","يد|yad|tangan|✋","رجل|rijl|kaki|🦶","سن|sinn|gigi|🦷","شعر|sya'r|rambut","وجه|wajh|wajah","بطن|bathn|perut","ظهر|zhahr|punggung","لسان|lisan|lidah|👅","قلب|qalb|hati;jantung|❤️"]),
warna:parse("warna",["أحمر|ahmar|merah|🔴","أزرق|azraq|biru|🔵","أخضر|akhdhar|hijau|🟢","أصفر|ashfar|kuning|🟡","أبيض|abyadh|putih|⚪","أسود|aswad|hitam|⚫","برتقالي|burtuqali|oranye;jingga|🟠","بني|bunni|cokelat;coklat|🟤","رمادي|ramadi|abu-abu;abu abu","وردي|wardi|merah muda;pink|🎀"]),
angka:parse("angka",["واحد|wahid|satu;1|1️⃣","اثنان|itsnan|dua;2|2️⃣","ثلاثة|tsalatsah|tiga;3|3️⃣","أربعة|arba'ah|empat;4|4️⃣","خمسة|khamsah|lima;5|5️⃣","ستة|sittah|enam;6|6️⃣","سبعة|sab'ah|tujuh;7|7️⃣","ثمانية|tsamaniyah|delapan;8|8️⃣","تسعة|tis'ah|sembilan;9|9️⃣","عشرة|'asyarah|sepuluh;10|🔟"]),
hewan:parse("hewan",["قطة|qiththah|kucing|🐱","كلب|kalb|anjing|🐶","عصفور|'ushfur|burung|🐦","سمكة|samakah|ikan|🐟","حصان|hishan|kuda|🐴","بقرة|baqarah|sapi|🐄","أسد|asad|singa|🦁","فيل|fil|gajah|🐘","دجاجة|dajajah|ayam|🐔","جمل|jamal|unta|🐪","أرنب|arnab|kelinci|🐰","خروف|kharuf|domba;kambing|🐑","فأر|fa'r|tikus|🐭","بطة|baththah|bebek|🦆","حمار|himar|keledai"]),
makanan:parse("makanan",["خبز|khubz|roti|🍞","ماء|ma'|air|💧","حليب|halib|susu|🥛","تفاحة|tuffahah|apel|🍎","موز|mauz|pisang|🍌","أرز|aruzz|nasi;beras|🍚","لحم|lahm|daging|🥩","بيض|baidh|telur|🥚","عصير|'ashir|jus|🧃","شاي|syay|teh|🍵","جبن|jubn|keju|🧀","برتقال|burtuqal|jeruk|🍊","عنب|'inab|anggur|🍇","تمر|tamr|kurma"]),
rumah:parse("rumah",["بيت|bait|rumah|🏠","غرفة|ghurfah|kamar","مطبخ|mathbakh|dapur","حمام|hammam|kamar mandi","سرير|sarir|tempat tidur|🛏️","طاولة|thawilah|meja","مفتاح|miftah|kunci|🔑","حديقة|hadiqah|taman|🌳","سيارة|sayyarah|mobil|🚗","مصباح|mishbah|lampu|💡","تلفاز|tilfaz|televisi|📺"]),
kegiatan:parse("kegiatan",["كتب|kataba|menulis|✍️","قرأ|qara'a|membaca|📖","ذهب|dzahaba|pergi","رجع|raja'a|pulang;kembali","أكل|akala|makan|🍽️","شرب|syariba|minum|🥤","جلس|jalasa|duduk","وقف|waqafa|berdiri","نام|nama|tidur|😴","فتح|fataha|membuka","أغلق|aghlaqa|menutup","لعب|la'iba|bermain|⚽","سمع|sami'a|mendengar","رأى|ra'a|melihat|👀","فهم|fahima|memahami;mengerti","درس|darasa|belajar|📚","ركض|rakadha|berlari|🏃","سبح|sabaha|berenang|🏊","غسل|ghasala|mencuci","طبخ|thabakha|memasak|🍳","دخل|dakhala|masuk","خرج|kharaja|keluar","ضحك|dhahika|tertawa|😂","بكى|baka|menangis|😭","صعد|sha'ida|naik","نزل|nazala|turun"]),
tempat:parse("tempat",["مسجد|masjid|masjid|🕌","مدرسة|madrasah|sekolah|🏫","سوق|suq|pasar","مستشفى|mustasyfa|rumah sakit|🏥","مكتبة|maktabah|perpustakaan","ملعب|mal'ab|lapangan","محطة|mahatthah|stasiun","مطعم|math'am|restoran","متجر|matjar|toko|🏪","مزرعة|mazra'ah|ladang;kebun","شارع|syari'|jalan","مدينة|madinah|kota|🏙️","قرية|qaryah|desa","بنك|bank|bank|🏦","فندق|funduq|hotel|🏨"]),
profesi:parse("profesi",["معلم|mu'allim|guru","طبيب|thabib|dokter","ممرضة|mumarridhah|perawat","شرطي|syurthi|polisi|👮","مزارع|muzari'|petani","تاجر|tajir|pedagang","سائق|sa'iq|sopir","خباز|khabbaz|tukang roti","طباخ|thabbakh|koki;juru masak","نجار|najjar|tukang kayu","طيار|thayyar|pilot","مهندس|muhandis|insinyur","جندي|jundi|tentara"]),
hari:parse("hari",["الأحد|al-ahad|Ahad;Minggu;Hari Ahad;Hari Minggu","الاثنين|al-itsnain|Senin;Hari Senin","الثلاثاء|ats-tsulatsa'|Selasa;Hari Selasa","الأربعاء|al-arbi'a'|Rabu;Hari Rabu","الخميس|al-khamis|Kamis;Hari Kamis","الجمعة|al-jum'ah|Jumat;Hari Jumat","السبت|as-sabt|Sabtu;Hari Sabtu","يوم|yaum|hari","أسبوع|usbu'|pekan","شهر|syahr|bulan","سنة|sanah|tahun","صباح|shabah|pagi","مساء|masa'|sore","ليل|lail|malam","أمس|amsi|kemarin","غدا|ghadan|besok","اليوم|al-yaum|hari ini"]),
sifat:parse("sifat",["كبير|kabir|besar","صغير|shaghir|kecil","طويل|thawil|tinggi;panjang","قصير|qashir|pendek","جديد|jadid|baru","قديم|qadim|lama","جميل|jamil|indah;cantik;bagus","قبيح|qabih|jelek;buruk","سريع|sari'|cepat","بطيء|bathi'|lambat","سهل|sahl|mudah","صعب|sha'b|sulit;susah","نظيف|nazhif|bersih","قذر|qadzir|kotor","حار|har|panas","بارد|barid|dingin","ثقيل|tsaqil|berat","خفيف|khafif|ringan","كثير|katsir|banyak","قليل|qalil|sedikit"]),
alam:parse("alam",["شمس|syams|matahari|☀️","قمر|qamar|bulan|🌙","نجم|najm|bintang|⭐","سماء|sama'|langit","مطر|mathar|hujan|🌧️","ريح|rih|angin|💨","نهر|nahr|sungai","بحر|bahr|laut|🌊","جبل|jabal|gunung|⛰️","شجرة|syajarah|pohon|🌳","زهرة|zahrah|bunga|🌸","أرض|ardh|bumi;tanah","نار|nar|api|🔥","ثلج|tsalj|salju|❄️","سحاب|sahab|awan|☁️"]),
pakaian:parse("pakaian",["قميص|qamish|baju;kemeja|👕","بنطلون|banthalun|celana|👖","حذاء|hidza'|sepatu|👟","قبعة|qubba'ah|topi|🧢","ثوب|tsaub|gamis;pakaian","حجاب|hijab|kerudung;jilbab|🧕","نظارة|nazharah|kacamata|👓","معطف|mi'thaf|jaket;mantel|🧥","جورب|jaurab|kaus kaki|🧦","خاتم|khatim|cincin|💍"]),
kendaraan:parse("kendaraan",["سيارة|sayyarah|mobil|🚗","دراجة|darrajah|sepeda|🚲","طائرة|tha'irah|pesawat|✈️","قطار|qithar|kereta|🚆","سفينة|safinah|kapal|🚢","حافلة|hafilah|bus|🚌","دراجة نارية|darrajah nariyyah|motor|🏍️","شاحنة|syahinah|truk|🚚"])
};
const flat=(...c)=>c.flatMap(k=>V[k]);
const lab=(w,withLat)=>withLat?`${w.ar} (${w.lat})`:w.ar;

/* ---------- Kosakata ---------- */
function vocabPool(W,lv){
  const P=[],cats=[...new Set(W.map(x=>x.cat))],same=lv>=2;
  const dist=(w,n,sc)=>{const c=W.filter(x=>x!==w&&x.id!==w.id&&!x.alt.includes(w.id)&&!w.alt.includes(x.id)),pref=c.filter(x=>sc?x.cat===w.cat:x.cat!==w.cat);return shuffle(pref.length>=n?pref:c).slice(0,n);};
  P.push(()=>{const w=pick(W),d=dist(w,3,same);return S(lv===1?`Arti kata ${w.ar} (${w.lat}) adalah ...`:`Arti kata ${w.ar} adalah ...`,w.id,d.map(x=>x.id),`${w.ar} (${w.lat}) artinya ${w.id}.`,{alt:w.alt});});
  if(lv<=2)P.push(()=>{const w=pick(W),d=dist(w,3,same);return S(`Kata "${w.lat}" artinya ...`,w.id,d.map(x=>x.id),`${w.lat} (${w.ar}) artinya ${w.id}.`,{alt:w.alt});});
  P.push(()=>{const w=pick(W),d=dist(w,3,same),f=x=>lab(x,lv<=2);return S(`Bahasa Arab dari "${w.id}" adalah ...`,f(w),d.map(f),`"${w.id}" dalam bahasa Arab adalah ${w.ar} (${w.lat}).`,{fill:false});});
  if(lv===1){const E=W.filter(x=>x.em);if(E.length>=4)P.push(()=>{const w=pick(E),d=dist(w,3,false);return S(`Bahasa Arab dari ${w.em} adalah ...`,lab(w,true),d.map(x=>lab(x,true)),`${w.em} dalam bahasa Arab adalah ${w.ar} (${w.lat}).`,{fill:false});});}
  if(cats.length>=2){
    P.push(()=>{const c=pick(cats),w=pick(W.filter(x=>x.cat===c)),o=shuffle(W.filter(x=>x.cat!==c)).slice(0,3),f=x=>lab(x,lv<=2);return S(`Mana yang termasuk ${CAT[c]}?`,f(w),o.map(f),`${w.ar} (${w.lat}) artinya ${w.id}, termasuk ${CAT[c]}.`,{fill:false});});
    if(lv>=2)P.push(()=>{const cs=cats.filter(c=>W.filter(x=>x.cat===c).length>=3),c=pick(cs),ws=shuffle(W.filter(x=>x.cat===c)).slice(0,3),odd=pick(W.filter(x=>x.cat!==c)),f=x=>lab(x,lv===2);return S(`Mana yang BUKAN termasuk ${CAT[c]}?`,f(odd),ws.map(f),`${odd.ar} (${odd.lat}) artinya ${odd.id}, bukan ${CAT[c]}.`,{fill:false});});
  }
  if(lv>=2){
    P.push(()=>{const w=pick(W),d=dist(w,3,true);return S(`Cara membaca ${w.ar} adalah ...`,w.lat,d.map(x=>x.lat),`${w.ar} dibaca ${w.lat} dan artinya ${w.id}.`,{fill:false});});
    P.push(()=>{const w=pick(W),d=dist(w,3,true);return S(`Tulisan Arab dari "${w.lat}" adalah ...`,w.ar,d.map(x=>x.ar),`${w.lat} ditulis ${w.ar} dan artinya ${w.id}.`,{fill:false});});
  }
  return P;
}

/* ---------- Kata tunjuk (kelas 3) ---------- */
const GN=[...["كتاب|kitab|buku","قلم|qalam|pena","باب|bab|pintu","بيت|bait|rumah","كرسي|kursi|kursi","دفتر|daftar|buku tulis","كلب|kalb|anjing","أسد|asad|singa","فيل|fil|gajah","حصان|hishan|kuda","مفتاح|miftah|kunci","سرير|sarir|tempat tidur","مصباح|mishbah|lampu"].map(r=>({g:"m",r})),
 ...["مدرسة|madrasah|sekolah","سبورة|sabburah|papan tulis","نافذة|nafidzah|jendela","حقيبة|haqibah|tas","مسطرة|mistharah|penggaris","ممحاة|mimhah|penghapus","قطة|qiththah|kucing","بقرة|baqarah|sapi","سمكة|samakah|ikan","غرفة|ghurfah|kamar","طاولة|thawilah|meja","سيارة|sayyarah|mobil","حديقة|hadiqah|taman","ساعة|sa'ah|jam","شجرة|syajarah|pohon"].map(r=>({g:"f",r}))
].map(({g,r})=>{const p=r.split("|");return {g,ar:p[0],lat:p[1],id:p[2],alt:[],cat:"x"};});
const TJ={m:["هذا","hadza"],f:["هذه","hadzihi"]},FAR={m:["ذلك","dzalika"],f:["تلك","tilka"]};
const GNAME={m:"mudzakkar (laki-laki)",f:"muannats (perempuan)"};
const ADJ=[["كبير","besar"],["صغير","kecil"],["جديد","baru"],["جميل","indah"],["طويل","tinggi"],["قصير","pendek"]];
function tunjukPool(lv){
  const P=[],f=(a,l)=>l===1?`${a[0]} (${a[1]})`:a[0];
  const arti=()=>{const w=pick(GN),d=shuffle(GN.filter(x=>x.id!==w.id)).slice(0,3);return S(lv===1?`Arti kata ${w.ar} (${w.lat}) adalah ...`:`Arti kata ${w.ar} adalah ...`,w.id,d.map(x=>x.id),`${w.ar} (${w.lat}) artinya ${w.id}.`);};
  P.push(arti);
  P.push(()=>{const w=pick(GN),o=[TJ.m,TJ.f,FAR.m,FAR.f],ans=TJ[w.g];return S(`Ini ${w.id}. Kata tunjuk yang tepat: ___ ${w.ar}`,f(ans,lv),o.filter(x=>x!==ans).map(x=>f(x,lv)),`${w.ar} (${w.id}) adalah ${GNAME[w.g]}, jadi memakai ${ans[0]} (${ans[1]}) yang berarti "ini".`,{fill:false});});
  P.push(()=>{const w=pick(GN),o=Object.values(GNAME).concat(["jamak (banyak)","mutsanna (dua)"]);return S(lv===1?`${w.ar} (${w.lat}) termasuk ...`:`${w.ar} termasuk ...`,GNAME[w.g],o.filter(x=>x!==GNAME[w.g]),`${w.ar} (${w.id}) termasuk ${GNAME[w.g]}.`,{fill:false});});
  if(lv>=2)P.push(()=>{const w=pick(GN),ans=FAR[w.g],o=[FAR.m,FAR.f,TJ.m,TJ.f];return S(`Itu ${w.id}. Kata tunjuk yang tepat: ___ ${w.ar}`,f(ans,lv),o.filter(x=>x!==ans).map(x=>f(x,lv)),`${w.ar} (${w.id}) adalah ${GNAME[w.g]}, jadi memakai ${ans[0]} (${ans[1]}) yang berarti "itu".`,{fill:false});});
  if(lv===3){
    P.push(()=>{const w=pick(GN),a=pick(ADJ),m=a[0],fm=m+"ة",ans=w.g==="m"?m:fm;return S(`Lengkapi: ${TJ[w.g][0]} ${w.ar} ___ (${a[1]})`,ans,[w.g==="m"?fm:m,m+"ان",m+"تان"],`${w.ar} adalah ${GNAME[w.g]}, jadi sifatnya ${w.g==="m"?"tanpa ة":"memakai ة"}: ${ans}.`,{fill:false});});
    P.push(()=>{const w=pick(GN.filter(x=>x.g==="f")),a=pick(ADJ),m=a[0];return S(`Sifat yang tepat untuk ${w.ar} (${w.id}) yang ${a[1]} adalah ...`,m+"ة",[m,m+"ان",m+"تان"],`${w.ar} muannats (perempuan), sifatnya ditambah ة: ${m}ة.`,{fill:false});});
  }
  return P;
}

/* ---------- Jamak dan lawan kata (kelas 4) ---------- */
const PL=["كتاب|kitab|buku|كتب|kutub","قلم|qalam|pena|أقلام|aqlam","باب|bab|pintu|أبواب|abwab","بيت|bait|rumah|بيوت|buyut","مدرسة|madrasah|sekolah|مدارس|madaris","ولد|walad|anak laki-laki|أولاد|awlad","بنت|bint|anak perempuan|بنات|banat","طالب|thalib|siswa|طلاب|thullab","مسجد|masjid|masjid|مساجد|masajid","جبل|jabal|gunung|جبال|jibal","نهر|nahr|sungai|أنهار|anhar","عين|'ain|mata|عيون|'uyun","شجرة|syajarah|pohon|أشجار|asyjar","يوم|yaum|hari|أيام|ayyam","سيارة|sayyarah|mobil|سيارات|sayyarat"].map(r=>{const p=r.split("|");return {ar:p[0],lat:p[1],id:p[2],pl:p[3],plat:p[4]};});
const ANT=[["كبير","صغير"],["طويل","قصير"],["جديد","قديم"],["سريع","بطيء"],["سهل","صعب"],["نظيف","قذر"],["حار","بارد"],["ثقيل","خفيف"],["كثير","قليل"],["جميل","قبيح"]];
const ADJW=V.sifat;
const adjByAr=Object.fromEntries(ADJW.map(x=>[x.ar,x]));
function jamakPool(lv){
  const P=[],withLat=lv<=2,L2=x=>withLat?`${x.ar} (${x.lat})`:x.ar,Lp=x=>withLat?`${x.pl} (${x.plat})`:x.pl;
  const WA=[...ADJW,...PL.map(x=>({cat:"x",ar:x.ar,lat:x.lat,id:x.id,alt:[]}))];
  P.push(()=>{const w=pick(WA),d=shuffle(WA.filter(x=>x.id!==w.id)).slice(0,3);return S(lv===1?`Arti kata ${w.ar} (${w.lat}) adalah ...`:`Arti kata ${w.ar} adalah ...`,w.id,d.map(x=>x.id),`${w.ar} (${w.lat}) artinya ${w.id}.`,{alt:w.alt});});
  P.push(()=>{const w=pick(PL),d=shuffle(PL.filter(x=>x!==w)).slice(0,3);return S(lv===1?`Jamak (bentuk banyak) dari ${w.ar} (${w.lat}) adalah ...`:`Jamak (bentuk banyak) dari ${w.ar} adalah ...`,Lp(w),d.map(Lp),`Jamak dari ${w.ar} (${w.id}) adalah ${w.pl} (${w.plat}).`,{fill:false});});
  P.push(()=>{const pr=pick(ANT),flip=Math.random()<.5,a=adjByAr[flip?pr[1]:pr[0]],b=adjByAr[flip?pr[0]:pr[1]],d=shuffle(ADJW.filter(x=>x!==a&&x!==b)).slice(0,3);return S(lv===1?`Lawan kata ${a.ar} (${a.lat}) adalah ...`:`Lawan kata ${a.ar} adalah ...`,L2(b),d.map(L2),`${a.ar} (${a.id}) berlawanan dengan ${b.ar} (${b.lat}) yang berarti ${b.id}.`,{fill:false});});
  if(lv>=2)P.push(()=>{const w=pick(PL),d=shuffle(PL.filter(x=>x!==w)).slice(0,3),f=x=>withLat?`${x.ar} (${x.lat})`:x.ar;return S(`Mufrad (bentuk tunggal) dari ${w.pl} adalah ...`,f(w),d.map(f),`${w.pl} adalah jamak dari ${w.ar} (${w.id}).`,{fill:false});});
  if(lv>=2)P.push(()=>{const pr=pick(ANT),a=adjByAr[pr[0]],b=adjByAr[pr[1]],d=shuffle(ADJW.filter(x=>x!==a&&x!==b)).slice(0,3);return S(`Kata yang artinya "${b.id}" adalah ...`,L2(b),d.map(L2),`${b.ar} (${b.lat}) artinya ${b.id}.`,{fill:false});});
  return P;
}

/* ---------- Percakapan ---------- */
const nice=t=>cap(t).replace(/\bindonesia\b/g,"Indonesia").replace(/\ballah\b/g,"Allah").replace(/\bahmad\b/g,"Ahmad").replace(/\barab\b/g,"Arab");
const PH=["السلام عليكم|assalamu'alaikum|semoga keselamatan menyertai kalian;assalamualaikum|sapa|3","وعليكم السلام|wa'alaikumussalam|dan semoga keselamatan menyertai kalian juga (jawaban salam);waalaikumsalam|sapa|3","صباح الخير|shabahul khair|selamat pagi|sapa|3","صباح النور|shabahun nur|selamat pagi juga (jawaban)|sapa|3","مساء الخير|masa'ul khair|selamat sore;selamat malam|sapa|3","مساء النور|masa'un nur|selamat sore juga (jawaban)|sapa|3","مرحبا|marhaban|halo|sapa|3","أهلا وسهلا|ahlan wa sahlan|selamat datang|sapa|3","كيف حالك؟|kaifa haluka|apa kabarmu;apa kabar;bagaimana kabarmu|kabar|3","أنا بخير|ana bi khair|saya baik-baik saja;aku baik-baik saja;saya baik|kabar|3","الحمد لله|alhamdulillah|segala puji bagi allah;alhamdulillah|kabar|3","ما اسمك؟|ma ismuka|siapa namamu;siapa nama kamu|nama|3","اسمي أحمد|ismi ahmad|namaku ahmad;nama saya ahmad|nama|3","شكرا|syukran|terima kasih|terima|3","عفوا|'afwan|sama-sama|terima|3","آسف|asif|maaf;saya minta maaf|maaf|3","لا بأس|la ba's|tidak apa-apa|maaf|3","مع السلامة|ma'as salamah|selamat tinggal;selamat jalan|pamit|3","إلى اللقاء|ilal liqa'|sampai jumpa|pamit|3","تفضل|tafaddhal|silakan|tawar|3","من فضلك|min fadhlika|tolong;permisi|tawar|3","نعم|na'am|ya|yn|3","لا|la|tidak|yn|3",
"من أين أنت؟|min aina anta|kamu dari mana;kamu berasal dari mana|asal|4","أنا من إندونيسيا|ana min indunisiya|saya dari indonesia;aku dari indonesia|asal|4","كم عمرك؟|kam 'umruka|berapa umurmu;berapa usiamu|umur|4","عمري تسع سنوات|'umri tis'u sanawat|umurku sembilan tahun;umur saya sembilan tahun|umur|4","ما هذا؟|ma hadza|apa ini|benda|4","هذا كتاب|hadza kitab|ini buku|benda|4","من هذا؟|man hadza|siapa ini|benda|4","أين المدرسة؟|ainal madrasah|di mana sekolah;di mana sekolahnya|sekolah|4","هل أنت طالب؟|hal anta thalib|apakah kamu siswa;apakah kamu seorang siswa|sekolah|4","هل تتكلم العربية؟|hal tatakallamul 'arabiyyah|apakah kamu berbicara bahasa arab|sekolah|4","أنا أحب أمي|ana uhibbu ummi|aku sayang ibuku;saya cinta ibu saya|rasa|4","أنا جائع|ana ja'i'|aku lapar;saya lapar|rasa|4","أنا عطشان|ana 'athsyan|aku haus;saya haus|rasa|4","أنا متعب|ana mut'ab|aku lelah;saya lelah;saya capek|rasa|4","أنا مريض|ana maridh|aku sakit;saya sakit|rasa|4","أنا سعيد|ana sa'id|aku senang;saya senang;saya bahagia|rasa|4","بسم الله|bismillah|dengan nama allah|doa|4","إن شاء الله|insya allah|jika allah menghendaki|doa|4","جزاك الله خيرا|jazakallahu khairan|semoga allah membalasmu dengan kebaikan|terima|4","وإياك|wa iyyaka|dan juga kamu|terima|4"].map(r=>{const p=r.split("|"),m=p[2].split(";");return {ar:p[0],lat:p[1],id:nice(m[0]),alt:m.slice(1),fam:p[3],g:Number(p[4])};});
const byAr=Object.fromEntries(PH.map(x=>[x.ar,x]));
const R=[["السلام عليكم","وعليكم السلام",3],["صباح الخير","صباح النور",3],["مساء الخير","مساء النور",3],["كيف حالك؟","أنا بخير",3],["ما اسمك؟","اسمي أحمد",3],["شكرا","عفوا",3],["آسف","لا بأس",3],["تفضل","شكرا",3],["من أين أنت؟","أنا من إندونيسيا",4],["كم عمرك؟","عمري تسع سنوات",4],["ما هذا؟","هذا كتاب",4],["جزاك الله خيرا","وإياك",4],["أنا جائع","تفضل",4]];
const SIT=[["Kamu bertemu temanmu di pagi hari. Apa ucapanmu?","صباح الخير",3],["Kamu bertemu temanmu di sore hari. Apa ucapanmu?","مساء الخير",3],["Temanmu memberimu hadiah. Apa ucapanmu?","شكرا",3],["Kamu tidak sengaja menginjak kaki temanmu. Apa ucapanmu?","آسف",3],["Temanmu berkata \"syukran\". Apa jawabanmu?","عفوا",3],["Kamu bertemu gurumu dan ingin memberi salam. Apa ucapanmu?","السلام عليكم",3],["Kamu ingin menanyakan kabar temanmu. Apa ucapanmu?","كيف حالك؟",3],["Kamu ingin menanyakan nama temanmu. Apa ucapanmu?","ما اسمك؟",3],["Kamu mempersilakan tamu masuk dan duduk. Apa ucapanmu?","تفضل",3],["Kamu berpamitan pulang. Apa ucapanmu?","مع السلامة",3],["Temanmu minta maaf kepadamu, dan kamu memaafkannya. Apa jawabanmu?","لا بأس",3],["Kamu ingin tahu asal temanmu. Apa ucapanmu?","من أين أنت؟",4],["Kamu ingin tahu umur temanmu. Apa ucapanmu?","كم عمرك؟",4],["Perutmu terasa lapar. Apa ucapanmu?","أنا جائع",4],["Kamu merasa haus. Apa ucapanmu?","أنا عطشان",4],["Badanmu sakit. Apa ucapanmu?","أنا مريض",4],["Kamu mulai makan dan membaca doa. Apa ucapanmu?","بسم الله",4],["Temanmu berkata \"jazakallahu khairan\". Apa jawabanmu?","وإياك",4],["Kamu menunjuk sebuah benda dan bertanya apa itu. Apa ucapanmu?","ما هذا؟",4]].map(r=>({d:r[0],k:r[1],g:r[2]}));
const DLG=[
 {g:3,l:[["أحمد","السلام عليكم"],["سارة","وعليكم السلام"],["أحمد","كيف حالك؟"],["سارة",null]],a:"أنا بخير",w:["مع السلامة","آسف","شكرا"],e:"Saat ditanya كيف حالك؟ (apa kabar), kita menjawab أنا بخير (saya baik-baik saja)."},
 {g:3,l:[["المعلم","صباح الخير"],["الطالب",null]],a:"صباح النور",w:["مساء النور","شكرا","آسف"],e:"Salam صباح الخير (selamat pagi) dijawab صباح النور (selamat pagi juga)."},
 {g:3,l:[["علي","ما اسمك؟"],["عمر",null]],a:"اسمي عمر",w:["أنا بخير","شكرا","عفوا"],e:"Saat ditanya ما اسمك؟ (siapa namamu), kita menjawab اسمي عمر (namaku Umar)."},
 {g:3,l:[["ليلى","شكرا"],["الأم",null]],a:"عفوا",w:["آسف","مع السلامة","مرحبا"],e:"Ucapan شكرا (terima kasih) dijawab عفوا (sama-sama)."},
 {g:3,l:[["خالد","آسف"],["بلال",null]],a:"لا بأس",w:["شكرا","مساء الخير","تفضل"],e:"Ucapan آسف (maaf) dijawab لا بأس (tidak apa-apa)."},
 {g:4,l:[["سارة","من أين أنت؟"],["يوسف",null]],a:"أنا من إندونيسيا",w:["اسمي يوسف","أنا بخير","عمري تسع سنوات"],e:"Pertanyaan من أين أنت؟ (kamu dari mana) dijawab أنا من إندونيسيا (saya dari Indonesia)."},
 {g:4,l:[["علي","كم عمرك؟"],["عمر",null]],a:"عمري تسع سنوات",w:["أنا من إندونيسيا","اسمي عمر","أنا جائع"],e:"Pertanyaan كم عمرك؟ (berapa umurmu) dijawab عمري تسع سنوات (umurku sembilan tahun)."},
 {g:4,l:[["الأم","تفضل، هذا خبز"],["الابن",null]],a:"شكرا يا أمي",w:["آسف يا أمي","مع السلامة يا أمي","لا بأس يا أمي"],e:"Saat diberi roti, kita berterima kasih: شكرا يا أمي (terima kasih, Ibu)."},
 {g:4,l:[["أحمد","جزاك الله خيرا"],["خالد",null]],a:"وإياك",w:["نعم","مع السلامة","صباح الخير"],e:"Ucapan جزاك الله خيرا dijawab وإياك (dan juga kamu)."},
 {g:4,l:[["سعيد","ما هذا؟"],["خالد",null]],a:"هذا كتاب",w:["اسمي خالد","شكرا","أنا مريض"],e:"Pertanyaan ما هذا؟ (apa ini) dijawab هذا كتاب (ini buku)."}
];
function phrasePool(grade,lv){
  const W=PH.filter(x=>x.g<=grade),RP=R.filter(r=>r[2]<=grade),ST=SIT.filter(x=>x.g<=grade),DL=DLG.filter(x=>x.g<=grade),P=[],L=x=>lv<=2?`${x.ar} (${x.lat})`:x.ar;
  const other=w=>W.filter(x=>x!==w&&x.id!==w.id&&!x.alt.includes(w.id)&&!w.alt.includes(x.id));
  const ok=w=>!/\(/.test(w.id);
  P.push(()=>{const w=pick(W),d=shuffle(other(w)).slice(0,3);return S(lv===1?`Arti "${w.ar}" (${w.lat}) adalah ...`:`Arti "${w.ar}" adalah ...`,w.id,d.map(x=>x.id),`${w.ar} (${w.lat}) artinya "${w.id}".`,{alt:w.alt,fill:ok(w)});});
  if(lv<=2)P.push(()=>{const w=pick(W),d=shuffle(other(w)).slice(0,3);return S(`Ungkapan "${w.lat}" artinya ...`,w.id,d.map(x=>x.id),`${w.lat} (${w.ar}) artinya "${w.id}".`,{alt:w.alt,fill:ok(w)});});
  P.push(()=>{const w=pick(W),d=shuffle(other(w)).slice(0,3);return S(`Ungkapan Arab untuk "${w.id}" adalah ...`,L(w),d.map(L),`"${w.id}" dalam bahasa Arab adalah ${w.ar} (${w.lat}).`,{fill:false});});
  P.push(()=>{const r=pick(RP),ask=byAr[r[0]],rep=byAr[r[1]],d=shuffle(W.filter(x=>x.fam!==ask.fam&&x.fam!==rep.fam)).slice(0,3);return S(`Jawaban yang tepat untuk "${ask.ar}" adalah ...`,L(rep),d.map(L),`Jika ada yang berkata ${ask.ar} (${ask.id}), kita menjawab ${rep.ar} (${rep.id}).`,{fill:false});});
  P.push(()=>{const s=pick(ST),p=byAr[s.k],d=shuffle(W.filter(x=>x.fam!==p.fam)).slice(0,3);return S(s.d,L(p),d.map(L),`${p.ar} (${p.lat}) artinya "${p.id}".`,{fill:false});});
  if(lv>=2)P.push(()=>{const r=pick(RP),ask=byAr[r[0]],rep=byAr[r[1]],d=shuffle(W.filter(x=>x.fam!==ask.fam&&x.fam!==rep.fam)).slice(0,3),nm=pick([["أحمد","سارة"],["علي","ليلى"],["عمر","مريم"]]);return S(`Lengkapi percakapan: ${nm[0]}: ${ask.ar} / ${nm[1]}: ____`,L(rep),d.map(L),`Jawaban untuk ${ask.ar} (${ask.id}) adalah ${rep.ar} (${rep.id}).`,{fill:false});});
  if(lv>=2)P.push(()=>{const dl=pick(DL),txt=dl.l.map(([n,t])=>`${n}: ${t||"____"}`).join(" / ");return S(`Lengkapi percakapan: ${txt}`,dl.a,dl.w,dl.e+` Jawaban: ${dl.a}.`,{fill:false});});
  return P;
}

/* ---------- Daftar materi ---------- */
const defs=[
 [3,{id:"ar3a",title:"Kosakata 1: Sekolah dan Keluarga",desc:"Benda di sekolah dan anggota keluarga.",icon:"🏫"},lv=>vocabPool(flat("sekolah","keluarga"),lv)],
 [3,{id:"ar3b",title:"Kosakata 2: Tubuh, Warna, Angka",desc:"Anggota tubuh, warna, dan angka 1-10.",icon:"🎨"},lv=>vocabPool(flat("tubuh","warna","angka"),lv)],
 [3,{id:"ar3c",title:"Kosakata 3: Hewan, Makanan, Rumah",desc:"Nama hewan, makanan, dan benda di rumah.",icon:"🐱"},lv=>vocabPool(flat("hewan","makanan","rumah"),lv)],
 [3,{id:"ar3d",title:"Kata Tunjuk (Ini dan Itu)",desc:"Hadza dan hadzihi, mudzakkar dan muannats.",icon:"👉"},lv=>tunjukPool(lv)],
 [3,{id:"ar3p",title:"Percakapan Sehari-hari",desc:"Salam, kabar, perkenalan, terima kasih, dan maaf.",icon:"💬"},lv=>phrasePool(3,lv)],
 [4,{id:"ar4a",title:"Kosakata 1: Kegiatan dan Tempat",desc:"Kata kerja sehari-hari dan nama tempat.",icon:"🏃"},lv=>vocabPool(flat("kegiatan","tempat"),lv)],
 [4,{id:"ar4b",title:"Kosakata 2: Pekerjaan, Hari, Sifat",desc:"Pekerjaan, nama hari, waktu, dan sifat.",icon:"📅"},lv=>vocabPool(flat("profesi","hari","sifat"),lv)],
 [4,{id:"ar4c",title:"Kosakata 3: Alam, Pakaian, Kendaraan",desc:"Benda alam, pakaian, dan alat transportasi.",icon:"🌿"},lv=>vocabPool(flat("alam","pakaian","kendaraan"),lv)],
 [4,{id:"ar4d",title:"Jamak dan Lawan Kata",desc:"Bentuk jamak dan lawan kata sifat.",icon:"🔄"},lv=>jamakPool(lv)],
 [4,{id:"ar4p",title:"Percakapan Lanjutan",desc:"Asal, umur, perasaan, doa, dan dialog.",icon:"🗣️"},lv=>phrasePool(4,lv)]
];
defs.forEach(([g,meta,mk])=>{CURRICULUM[g].arab.push(meta);POOLS[meta.id]={1:mk(1),2:mk(2),3:mk(3)};});
/* untuk pengujian */
if(typeof globalThis!=="undefined")globalThis.__ARAB={V,PH,R,SIT,DLG,byAr,PL,ANT,GN};
})();
