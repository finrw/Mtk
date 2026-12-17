const $ = (id) => document.getElementById(id);
const AVATARS = ["🦊","🐼","🐱","🦁","🐸","🐰","🐻","🦄"];
const DB_KEY = "petualanganMatematika_v1";
// Tempel URL Web App Apps Script (berakhiran /exec) di sini agar profil tersimpan di cloud.
// Jika dikosongkan, aplikasi tetap jalan tetapi profil hanya tersimpan di perangkat.
const API_URL = "https://script.google.com/macros/s/AKfycbwcNYGFKy1i9v-JJc7cDOfCoLsvCjDDOU6IJ7QdDGzkNSjasxpT6Z_L0vz790Zv1z0v/exec";


let state = loadState(), activeProfile = null, currentLesson = null, currentLevel = 1, currentGrade = 3, questions = [], questionRecords = [], questionIndex = 0, score = 0, answered = false, selectedAvatar = AVATARS[0], selectedPhoto = null, deferredInstall = null;
/* ===== Tampilan teks Arab (kanan-ke-kiri) ===== */
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const AR_RUN=/[\u0600-\u06FF](?:[\u0600-\u06FF \u00A0،؟]*[\u0600-\u06FF؟،])?/g;
function richHTML(t){return esc(t).replace(AR_RUN,m=>`<span class="ar" dir="rtl" lang="ar">${m}</span>`);}
function setRich(el,t){el.innerHTML=richHTML(t);}
function setFeedback(t,color){const f=$("feedback");setRich(f,t);f.style.color=color;}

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
function bestStars(grade,lessonId,level){const h=(activeProfile&&activeProfile.history)||[];let best=-1;h.forEach(a=>{if(a.grade===grade&&a.lessonId===lessonId&&a.level===level&&(a.stars||0)>best)best=a.stars||0;});return best;}
function renderLessons(grade){
 const root=$("lessonList"+grade);root.hidden=false;root.innerHTML="";
 SUBJECTS.forEach(sub=>{
  const list=(CURRICULUM[grade]&&CURRICULUM[grade][sub.id])||[];if(!list.length)return;
  const head=document.createElement("h3");head.className="subject-head subject-"+sub.id;head.textContent=`${sub.icon} ${sub.title}`;root.appendChild(head);
  const grid=document.createElement("div");grid.className="subject-grid";
  list.forEach(lesson=>{
   const card=document.createElement("article");card.className="lesson-card";
   const h=document.createElement("h3");h.textContent=`${lesson.icon} ${lesson.title}`;
   const p=document.createElement("p");p.textContent=lesson.desc;
   const row=document.createElement("div");row.className="level-row";
   [1,2,3].forEach(lv=>{const b=document.createElement("button");b.type="button";b.className="level-btn lv"+lv;const best=bestStars(grade,lesson.id,lv);b.innerHTML=`<span>${LEVELS[lv].icon} ${LEVELS[lv].name}</span><small>${best<0?"Belum dicoba":(best>0?"⭐".repeat(best):"0 bintang")}</small>`;b.onclick=()=>startQuiz(grade,lesson,lv);row.appendChild(b);});
   card.append(h,p,row);grid.appendChild(card);
  });
  root.appendChild(grid);
 });
}
function startQuiz(grade,lesson,level){
 currentGrade=grade;currentLesson=lesson;currentLevel=level;
 try{questions=makeQuestions(lesson,level,activeProfile);}catch(err){console.error(err);alert("Soal belum bisa dibuat. Coba lagi ya.");return;}
 try{saveState();}catch{}
 questionIndex=0;score=0;questionRecords=[];show("quizScreen");
 $("quizLessonName").textContent=`Kelas ${grade} • ${lesson.title} • ${LEVELS[level].name}`;
 renderQuestion();
}
function renderQuestion(){
 answered=false;const item=questions[questionIndex];
 $("questionCounter").textContent=`Soal ${questionIndex+1}/${questions.length}`;
 $("progressBar").style.width=`${questionIndex/questions.length*100}%`;
 setRich($("questionText"),item.text);setFeedback("","#172033");
 $("nextQuestionBtn").disabled=true;
 $("nextQuestionBtn").textContent=questionIndex===questions.length-1?"Lihat hasil 🏆":"Soal berikutnya →";
 const isFill=item.type==="isian";
 $("qTypeLabel").textContent=isFill?"AYO BERPIKIR! • ISIAN":"AYO BERPIKIR! • PILIHAN GANDA";
 $("fillArea").hidden=!isFill;$("answers").hidden=isFill;
 const root=$("answers");root.innerHTML="";
 if(isFill){const inp=$("fillInput");inp.value="";inp.disabled=false;inp.inputMode=/^\d+$/.test(item.answer)?"numeric":"text";$("fillCheckBtn").disabled=false;setTimeout(()=>inp.focus(),60);return;}
 item.answers.forEach((a,i)=>{const b=document.createElement("button");b.className="answer-btn";b.innerHTML=`${String.fromCharCode(65+i)}. ${richHTML(a)}`;b.onclick=()=>chooseAnswer(i,b);root.appendChild(b);});
}
/* ===== Soal isian: periksa jawaban yang diketik ===== */
function normAns(x){x=String(x).trim().toLowerCase().replace(/\s+/g,"");if(/^-?[\d.]+(,\d+)?[a-z%]*$/.test(x)){x=x.replace(/[a-z%]+$/,"").replace(/\./g,"").replace(",",".");return String(Number(x));}return x.replace(/,/g,".");}
function checkFill(){
 if(answered)return;const item=questions[questionIndex],given=$("fillInput").value.trim();
 if(!given){setFeedback("Tulis jawabanmu dulu ya ✏️","#b45309");return;}
 answered=true;const g=normAns(given),ok=[item.answer,...(item.alts||[])].some(a=>normAns(a)===g);
 $("fillInput").disabled=true;$("fillCheckBtn").disabled=true;
 questionRecords.push({type:"isian",question:item.text,given,correctAnswer:item.answer,correct:ok,explanation:item.explain});
 const shown=/^\d+$/.test(item.answer)?fmt(item.answer):item.answer;
 if(ok){score++;setFeedback(`Hebat! Jawabanmu benar 🎉 ${item.explain}`,"#15803d");}
 else setFeedback(`Belum tepat. Jawaban yang benar: ${shown}. ${item.explain}`,"#b45309");
 $("nextQuestionBtn").disabled=false;$("nextQuestionBtn").focus();
}
$("fillCheckBtn").onclick=checkFill;
$("fillInput").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();checkFill();}});
function chooseAnswer(index,button){
 if(answered)return;answered=true;const item=questions[questionIndex];
 questionRecords.push({question:item.text,answers:[...item.answers],selectedIndex:index,correctIndex:item.correct,correct:index===item.correct,explanation:item.explain});
 [...$("answers").children].forEach((b,i)=>{b.disabled=true;if(i===item.correct)b.classList.add("correct");});
 if(index===item.correct){score++;setFeedback(`Hebat! Jawabanmu benar 🎉 ${item.explain}`,"#15803d");}
 else{setFeedback(`Belum tepat. ${item.explain}`,"#b45309");button.classList.add("wrong");}
 $("nextQuestionBtn").disabled=false;
}
$("nextQuestionBtn").onclick=()=>{if(!answered)return;questionIndex++;if(questionIndex<questions.length)renderQuestion();else finishQuiz();};
function finishQuiz(){const tot=questions.length,stars=score>=Math.ceil(tot*.9)?3:score>=Math.ceil(tot*.6)?2:score>=1?1:0;activeProfile.stars=(activeProfile.stars||0)+stars;activeProfile.completed=(activeProfile.completed||0)+1;activeProfile.history=activeProfile.history||[];activeProfile.history.push({date:new Date().toISOString(),grade:currentGrade,lesson:`${currentLesson.title} • ${LEVELS[currentLevel].name}`,lessonId:currentLesson.id,level:currentLevel,score,total:questions.length,stars,details:questionRecords.map(x=>({...x}))});try{saveState();}catch(err){alert("Penyimpanan perangkat penuh, hasil latihan ini mungkin tidak tersimpan.");}syncProfile(activeProfile);$("resultScore").textContent=`${score}/${questions.length}`;$("resultStars").textContent=`Kamu mendapat ${stars} bintang ⭐`;$("resultSummary").textContent=`Latihan ${currentLesson.title} (${LEVELS[currentLevel].name}) selesai. ${score===tot?"Luar biasa, semua jawaban benar!":"Terus berlatih, kamu pasti makin hebat!"}`;show("resultScreen");}
$("quizBackBtn").onclick=()=>show("learningScreen");
$("resultHomeBtn").onclick=()=>{updateStats();if(!$("lessonList"+currentGrade).hidden)renderLessons(currentGrade);show("learningScreen");};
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
   const q=document.createElement("strong");setRich(q,`${i+1}. ${d.question}${d.type==="isian"?" (isian)":""}`);
   const child=document.createElement("p");setRich(child,`Jawaban anak: ${d.type==="isian"?(d.given||"(kosong)"):(d.answers?.[d.selectedIndex]??"Tidak diketahui")}`);
   const correct=document.createElement("p");setRich(correct,`Jawaban benar: ${d.type==="isian"?d.correctAnswer:(d.answers?.[d.correctIndex]??"Tidak diketahui")}`);
   const status=document.createElement("p");status.className=d.correct?"review-correct":"review-wrong";status.textContent=d.correct?"✓ Benar":"✗ Perlu dibahas bersama";
   const explain=document.createElement("p");setRich(explain,`Pembahasan: ${d.explanation||"Belum ada pembahasan."}`);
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
