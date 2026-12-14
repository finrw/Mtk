const $ = (id) => document.getElementById(id);
const AVATARS = ["🦊","🐼","🐱","🦁","🐸","🐰","🐻","🦄"];
const DB_KEY = "petualanganMatematika_v1";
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
let state = loadState(), activeProfile = null, currentLesson = null, currentGrade = null, questions = [], answerRecords = [], questionIndex = 0, score = 0, answered = false, selectedAvatar = AVATARS[0], selectedPhoto = null, deferredInstall = null, lastHistoryId = null;
function loadState(){try{return JSON.parse(localStorage.getItem(DB_KEY))||{profiles:[]};}catch{return {profiles:[]};}}
function saveState(){localStorage.setItem(DB_KEY,JSON.stringify(state));}
function show(screen){["homeScreen","learningScreen","quizScreen","resultScreen","parentScreen"].forEach(id=>$(id).hidden=id!==screen);}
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
 const add=document.createElement("button");add.className="profile-card add-card";add.innerHTML='<span class="profile-avatar">＋</span><strong>Tambah profil</strong><small>Untuk anak lain</small>';add.onclick=openProfileDialog;root.appendChild(add);
}
function openProfileDialog(){selectedAvatar=AVATARS[0];selectedPhoto=null;$("childName").value="";$("profilePhoto").value="";$("photoPreviewWrap").hidden=true;renderAvatarChoices();$("profileDialog").showModal();}
function renderAvatarChoices(){const root=$("avatarChoices");root.innerHTML="";AVATARS.forEach(a=>{const b=document.createElement("button");b.type="button";b.className="avatar-choice"+(a===selectedAvatar?" selected":"");b.textContent=a;b.onclick=()=>{selectedAvatar=a;selectedPhoto=null;$("profilePhoto").value="";$("photoPreviewWrap").hidden=true;renderAvatarChoices();};root.appendChild(b);});}
function compressProfilePhoto(file){
 return new Promise((resolve,reject)=>{
  if(!file || !file.type.startsWith("image/")){reject(new Error("Pilih file gambar yang valid."));return;}
  const reader=new FileReader();
  reader.onerror=()=>reject(new Error("Foto tidak bisa dibaca."));
  reader.onload=()=>{const img=new Image();img.onerror=()=>reject(new Error("Format foto ini belum didukung browser. Coba JPG atau PNG."));img.onload=()=>{
   const max=320,scale=Math.min(1,max/Math.max(img.width,img.height));
   const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
   const ctx=canvas.getContext("2d");ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
   resolve(canvas.toDataURL("image/jpeg",0.72));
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
$("profileForm").addEventListener("submit",e=>{if(e.submitter?.value==="cancel")return;e.preventDefault();const name=$("childName").value.trim();if(!name)return;const p={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),name,avatar:selectedAvatar,photo:selectedPhoto,stars:0,completed:0,history:[]};state.profiles.push(p);try{saveState();}catch(err){state.profiles.pop();alert("Penyimpanan perangkat penuh. Coba pilih foto yang lebih kecil atau hapus beberapa data situs.");return;}$("profileDialog").close();renderProfiles();selectProfile(p.id);});
$("addChildBtn").onclick=openProfileDialog;
function selectProfile(id){activeProfile=state.profiles.find(p=>p.id===id);if(!activeProfile)return;$("childTitle").textContent=`Halo, ${activeProfile.name}!`; if(activeProfile.photo){$("childAvatar").innerHTML="";const img=document.createElement("img");img.src=activeProfile.photo;img.alt="Foto profil";img.className="large-profile-photo";$("childAvatar").appendChild(img);}else{$("childAvatar").textContent=activeProfile.avatar||AVATARS[0];}$("totalStars").textContent=`${activeProfile.stars||0} ⭐`;$("completedCount").textContent=activeProfile.completed||0;$("lessonArea").hidden=true;document.querySelectorAll(".grade-choice").forEach(b=>b.classList.remove("active"));show("learningScreen");}
$("backBtn").onclick=()=>{activeProfile=null;renderProfiles();show("homeScreen");};
document.querySelectorAll(".grade-choice").forEach(b=>b.onclick=()=>{document.querySelectorAll(".grade-choice").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderLessons(Number(b.dataset.grade));});
function renderLessons(grade){$("lessonArea").hidden=false;$("lessonHeading").textContent=`Materi kelas ${grade}`;const root=$("lessonList");root.innerHTML="";BANK[grade].forEach(lesson=>{const card=document.createElement("article");card.className="lesson-card";card.innerHTML=`<h3>${lesson.icon} ${lesson.title}</h3><p>${lesson.desc}</p><button class="primary-btn">Mulai latihan</button>`;card.querySelector("button").onclick=()=>startQuiz(grade,lesson);root.appendChild(card);});}
function startQuiz(grade,lesson){currentGrade=grade;currentLesson=lesson;questions=[...lesson.questions].sort(()=>Math.random()-.5);answerRecords=[];questionIndex=0;score=0;show("quizScreen");$("quizLessonName").textContent=`Kelas ${grade} • ${lesson.title}`;renderQuestion();}
function renderQuestion(){answered=false;const item=questions[questionIndex];$("questionCounter").textContent=`Soal ${questionIndex+1}/${questions.length}`;$("progressBar").style.width=`${questionIndex/questions.length*100}%`;$("questionText").textContent=item.text;$("feedback").textContent="";$("nextQuestionBtn").disabled=true;$("nextQuestionBtn").textContent=questionIndex===questions.length-1?"Lihat hasil 🏆":"Soal berikutnya →";const root=$("answers");root.innerHTML="";item.answers.forEach((a,i)=>{const b=document.createElement("button");b.className="answer-btn";b.textContent=`${String.fromCharCode(65+i)}. ${a}`;b.onclick=()=>chooseAnswer(i,b);root.appendChild(b);});}
function chooseAnswer(index,button){if(answered)return;answered=true;const item=questions[questionIndex];const buttons=[...$("answers").children];buttons.forEach((b,i)=>{b.disabled=true;if(i===item.correct)b.classList.add("correct");});if(index===item.correct){score++;$("feedback").textContent="Hebat! Jawabanmu benar 🎉";$("feedback").style.color="#15803d";}else{$("feedback").textContent=`Belum tepat. ${item.explain}`;$("feedback").style.color="#b45309";button.classList.add("wrong");}if(index===item.correct)$("feedback").textContent+=` ${item.explain}`;$("nextQuestionBtn").disabled=false;}
$("nextQuestionBtn").onclick=()=>{if(!answered)return;questionIndex++;if(questionIndex<questions.length)renderQuestion();else finishQuiz();};
function finishQuiz(){const stars=score===5?3:score>=3?2:score>=1?1:0;activeProfile.stars=(activeProfile.stars||0)+stars;activeProfile.completed=(activeProfile.completed||0)+1;activeProfile.history=activeProfile.history||[];lastHistoryId=crypto.randomUUID?crypto.randomUUID():String(Date.now());activeProfile.history.push({id:lastHistoryId,date:new Date().toISOString(),grade:currentGrade,lesson:currentLesson.title,score,total:questions.length,stars,answers:answerRecords});saveState();$("resultScore").textContent=`${score}/${questions.length}`;$("resultStars").textContent=`Kamu mendapat ${stars} bintang ⭐`;$("resultSummary").textContent=`Latihan ${currentLesson.title} selesai. ${score===5?"Luar biasa, semua jawaban benar!":"Terus berlatih, kamu pasti makin hebat!"}`;show("resultScreen");}
$("quizBackBtn").onclick=()=>show("learningScreen");
function openParentRoom(){if(!activeProfile)return;$("parentIntro").textContent=`Riwayat latihan ${activeProfile.name}. Data ini tersimpan di perangkat ini.`;renderParentHistory();$("reviewDetail").hidden=true;show("parentScreen");}
function renderParentHistory(){const root=$("parentHistory");root.innerHTML="";const history=[...(activeProfile.history||[])].reverse();if(!history.length){root.innerHTML='<p class="hint">Belum ada latihan yang selesai. Setelah anak menyelesaikan latihan, hasil koreksinya akan muncul di sini.</p>';return;}history.forEach(item=>{const card=document.createElement("article");card.className="history-card";const date=new Date(item.date);const dateText=isNaN(date)?"Tanggal tidak tersedia":date.toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"});const heading=document.createElement("h3");heading.textContent=`Kelas ${item.grade||"—"} • ${item.lesson}`;const meta=document.createElement("p");meta.textContent=`${dateText} • Nilai ${item.score}/${item.total} • ${item.stars||0} ⭐`;const btn=document.createElement("button");btn.className="secondary-btn";btn.textContent="Buka koreksi soal";btn.disabled=!Array.isArray(item.answers)||!item.answers.length;btn.onclick=()=>renderReview(item);card.append(heading,meta,btn);root.appendChild(card);});}
function renderReview(item){$("reviewTitle").textContent=`Koreksi: ${item.lesson}`;const root=$("reviewQuestions");root.innerHTML="";(item.answers||[]).forEach((a,i)=>{const card=document.createElement("article");card.className="review-card";const title=document.createElement("h3");title.textContent=`Soal ${i+1}. ${a.question}`;const chosen=document.createElement("p");chosen.textContent=`Jawaban anak: ${a.answers[a.selected]??"Belum tercatat"}`;const status=document.createElement("strong");status.className=a.isCorrect?"review-correct":"review-wrong";status.textContent=a.isCorrect?"✓ Benar":"✗ Belum tepat";const correct=document.createElement("p");correct.textContent=`Jawaban yang benar: ${a.answers[a.correct]}`;const explain=document.createElement("p");explain.textContent=`Pembahasan: ${a.explain}`;card.append(title,chosen,status,correct,explain);root.appendChild(card);});$("reviewDetail").hidden=false;$("reviewDetail").scrollIntoView({behavior:"smooth",block:"start"});}
$("parentRoomBtn").onclick=openParentRoom;
$("parentBackBtn").onclick=()=>show("learningScreen");
$("closeReviewBtn").onclick=()=>{$("reviewDetail").hidden=true;};
$("resultReviewBtn").onclick=()=>openParentRoom();
$("resultHomeBtn").onclick=()=>{selectProfile(activeProfile.id);};
$("installBtn").onclick=async()=>{if(deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("installBtn").hidden=true;}else{alert("Untuk memasang di iPhone/iPad, buka menu Bagikan lalu pilih 'Tambahkan ke Layar Utama'. Di Android, gunakan menu browser lalu pilih 'Install aplikasi' atau 'Tambahkan ke layar utama'.");}};
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("installBtn").hidden=false;});
window.addEventListener("appinstalled",()=>{$("installBtn").hidden=true;deferredInstall=null;});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.error));
renderProfiles();
