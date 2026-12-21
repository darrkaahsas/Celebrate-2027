const wishes = [
 {id:1,cat:"Universal",icon:"✧",title:"A year of new beginnings",en:"May 2027 open doors to new opportunities, bring peace to your heart, and fill your days with moments worth remembering.",hi:"2027 आपके लिए नए अवसरों के दरवाज़े खोले, दिल को सुकून दे और हर दिन यादगार खुशियों से भर दे।"},
 {id:2,cat:"Family",icon:"⌂",title:"For the family",en:"To the people who make every place feel like home — may our family share more laughter, good health, and beautiful memories this year.",hi:"जो हर जगह को घर बना देते हैं — हमारा परिवार इस साल और हँसी, अच्छी सेहत और खूबसूरत यादें बाँटे।"},
 {id:3,cat:"Friends",icon:"♡",title:"Cheers to friendship",en:"Here’s to more spontaneous plans, endless conversations, silly jokes, and a friendship that only gets stronger. Happy 2027!",hi:"और भी अचानक बने प्लान, लंबी बातें, मज़ेदार जोक्स और हर साल मजबूत होती दोस्ती के नाम। नया साल मुबारक!"},
 {id:4,cat:"Motivation",icon:"↗",title:"Your next chapter",en:"May you find the courage to begin, the patience to grow, and the confidence to keep going. Your next chapter can be wonderful.",hi:"आपको शुरुआत करने का साहस, आगे बढ़ने का धैर्य और लगातार कोशिश करने का आत्मविश्वास मिले। आपका अगला अध्याय शानदार हो।"},
 {id:5,cat:"Funny",icon:"☻",title:"More fun, less drama",en:"May your Wi-Fi be strong, your snacks never run out, and your 2027 be wonderfully low on drama and high on good surprises.",hi:"आपका Wi-Fi तेज़ रहे, स्नैक्स कभी खत्म न हों और 2027 में ड्रामा कम तथा अच्छे सरप्राइज़ भरपूर हों!"},
 {id:6,cat:"Family",icon:"☀",title:"A warm family year",en:"Wishing our home a year filled with warm meals, kind words, shared celebrations, and countless reasons to be grateful.",hi:"हमारे घर में प्यार भरे पल, मीठी बातें, साथ में जश्न और शुक्रगुज़ार होने की अनगिनत वजहें बनी रहें।"},
 {id:7,cat:"Friends",icon:"✦",title:"Big dreams, best friends",en:"May we cheer each other on, celebrate every little win, and turn our big dreams into stories we’ll tell for years.",hi:"हम एक-दूसरे का हौसला बढ़ाएँ, हर छोटी जीत का जश्न मनाएँ और बड़े सपनों को यादगार कहानियों में बदलें।"},
 {id:8,cat:"Motivation",icon:"⟡",title:"Make it happen",en:"A fresh calendar is a fresh chance. Take one brave step at a time and let your effort create something extraordinary.",hi:"नया कैलेंडर एक नया मौका है। हर बार एक साहसी कदम बढ़ाएँ और अपनी मेहनत से कुछ असाधारण बनाएँ।"},
 {id:9,cat:"Universal",icon:"❋",title:"Peace and possibility",en:"May calm find you in busy moments, hope find you on difficult days, and possibility find you wherever you go.",hi:"व्यस्त पलों में सुकून, मुश्किल दिनों में उम्मीद और हर रास्ते पर नई संभावनाएँ आपका साथ दें।"},
 {id:10,cat:"Funny",icon:"☼",title:"A legendary year",en:"May your to-do list be short, your holiday list be long, and your best moments be too good to post about.",hi:"आपकी कामों की लिस्ट छोटी, छुट्टियों की लिस्ट लंबी और यादें इतनी शानदार हों कि पोस्ट करने का भी मन न करे!"},
 {id:11,cat:"Family",icon:"❀",title:"Grateful for you",en:"Thank you for being my safe place and biggest cheer squad. May the year ahead return your kindness in a hundred ways.",hi:"मेरा सहारा और सबसे बड़ा हौसला बनने के लिए धन्यवाद। आने वाला साल आपकी अच्छाई का सौ गुना प्यार लौटाए।"},
 {id:12,cat:"Friends",icon:"✺",title:"More memories together",en:"May 2027 bring new places to explore, new memories to make, and even more reasons to say, ‘Remember that day?’",hi:"2027 में घूमने के लिए नई जगहें, बनाने के लिए नई यादें और यह कहने की और वजहें मिलें — याद है वो दिन?"},
 {id:13,cat:"Motivation",icon:"⌁",title:"Small steps, big change",en:"You don’t have to have it all figured out. Keep learning, keep showing up, and trust the progress you make each day.",hi:"हर बात का जवाब अभी होना ज़रूरी नहीं। सीखते रहें, कोशिश करते रहें और हर दिन की प्रगति पर भरोसा रखें।"},
 {id:14,cat:"Universal",icon:"☾",title:"A little more wonder",en:"May ordinary days surprise you, little things make you smile, and every season bring something beautiful.",hi:"आम दिन भी आपको चौंकाएँ, छोटी बातें मुस्कान दें और हर मौसम अपने साथ कुछ खूबसूरत लेकर आए।"},
 {id:15,cat:"Funny",icon:"✿",title:"The upgrade year",en:"New year, same wonderful you — just with better stories, smarter choices, and a few more reasons to celebrate.",hi:"नया साल, वही शानदार आप — बस बेहतर कहानियाँ, समझदारी भरे फैसले और जश्न मनाने की कुछ और वजहें!"},
 {id:16,cat:"Family",icon:"♧",title:"Health, hope and happiness",en:"Wishing everyone under our roof good health, gentle days, hopeful hearts, and time to enjoy being together.",hi:"हमारे घर के हर सदस्य को अच्छी सेहत, सुकून भरे दिन, उम्मीदों से भरा दिल और साथ बिताने का समय मिले।"},
 {id:17,cat:"Friends",icon:"♢",title:"Always in my corner",en:"No matter how busy life gets, I’m grateful to have you in my corner. Here’s to showing up for each other in 2027.",hi:"ज़िंदगी कितनी भी व्यस्त हो जाए, आपका साथ होना मेरे लिए खास है। 2027 में भी हम एक-दूसरे के साथ खड़े रहें।"},
 {id:18,cat:"Motivation",icon:"✧",title:"Believe in your pace",en:"Your journey doesn’t need to look like anyone else’s. Move at your pace, celebrate your growth, and keep believing.",hi:"आपका सफर किसी और जैसा होना ज़रूरी नहीं। अपनी गति से आगे बढ़ें, अपनी तरक्की का जश्न मनाएँ और विश्वास बनाए रखें।"},
 {id:19,cat:"Universal",icon:"✴",title:"A brighter tomorrow",en:"May the sunrise of 2027 remind you that every day brings another chance to create, connect, and begin again.",hi:"2027 की पहली सुबह याद दिलाए कि हर दिन कुछ नया बनाने, अपनों से जुड़ने और फिर से शुरुआत करने का मौका है।"},
 {id:20,cat:"Funny",icon:"★",title:"Plot twist: great year!",en:"Wishing you a year full of happy plot twists, unexpected wins, delicious food, and stories with very good endings.",hi:"आपका साल खुशियों भरे सरप्राइज़, अनपेक्षित जीत, स्वादिष्ट खाने और शानदार अंत वाली कहानियों से भरा हो!"}
];

const $ = (id) => document.getElementById(id);
let currentLang = "en", selectedWish = wishes[0], photoData = "", soundOn = false;
const translations = {
 en:{createNav:"Create Wish",galleryNav:"Wish Gallery",howNav:"How It Works",eyebrow:"A LITTLE MAGIC FOR A BRAND NEW YEAR",heroLine1:"Make 2027",heroLine2:"Unforgettable.",heroText:"Create a beautiful New Year greeting, add a personal touch, and share a little happiness with someone special.",startCreating:"Start Creating",exploreWishes:"Explore wishes",heroFoot:"A thoughtful message can brighten a whole year.",scroll:"SCROLL TO CREATE",stripOne:"Choose a wish",stripTwo:"Make it yours",stripThree:"Share the joy",createEyebrow:"YOUR MOMENT, YOUR MESSAGE",createTitle:"Create a wish that feels personal.",createDesc:"A few details are all it takes to turn a greeting into a memory.",detailsTitle:"The little details",detailsDesc:"Who is sending this wish?",senderLabel:"Your name (sender)",receiverLabel:"Recipient's name",languageLabel:"Wish language",photoLabel:"Add a photo (optional)",uploadTitle:"Choose a photo",uploadDesc:"JPG or PNG · stays in this browser preview",browse:"Browse",generateBtn:"Create my greeting",privacyNote:"Your details are used only in this local preview. Don't upload private photos.",livePreview:"LIVE PREVIEW",previewKicker:"A NEW YEAR WISH FOR YOU",withLove:"With warm wishes,",shareWish:"Share wish link",previewHint:"Choose a template below, then personalize it with the form.",galleryEyebrow:"FIND YOUR WORDS",galleryTitle:"A wish for every kind of bond.",galleryDesc:"Explore 20 thoughtful messages across different moods. Pick one to make it yours.",all:"All wishes",family:"Family",friends:"Friends",motivation:"Motivation",universal:"Universal",funny:"Funny",howEyebrow:"THREE LITTLE STEPS",howTitle:"Simple to make. Lovely to receive.",stepOneTitle:"Pick your message",stepOneText:"Browse the gallery and choose a wish that matches your feeling.",stepTwoTitle:"Add your names",stepTwoText:"Personalize the greeting with the sender and recipient names.",stepThreeTitle:"Share the joy",stepThreeText:"Share a personal wish link with friends.",ctaEyebrow:"HERE'S TO WHAT'S NEXT",ctaTitle:"Make someone’s New Year brighter.",createAnother:"Create a greeting",footerText:"A little sparkle. A lot of meaning.",footerRights:"Made for new beginnings"},
 hi:{createNav:"शुभकामना बनाएँ",galleryNav:"शुभकामना गैलरी",howNav:"कैसे काम करता है",eyebrow:"नए साल के लिए थोड़ी सी जादुई खुशी",heroLine1:"2027 को बनाएँ",heroLine2:"यादगार।",heroText:"एक खूबसूरत नए साल की शुभकामना बनाएँ, उसमें अपना खास स्पर्श जोड़ें और किसी अपने के साथ खुशियाँ बाँटें।",startCreating:"बनाना शुरू करें",exploreWishes:"शुभकामनाएँ देखें",heroFoot:"एक प्यारा संदेश पूरे साल को रोशन कर सकता है।",scroll:"बनाने के लिए नीचे जाएँ",stripOne:"शुभकामना चुनें",stripTwo:"अपना बनाएँ",stripThree:"खुशी बाँटें",createEyebrow:"आपका पल, आपका संदेश",createTitle:"एक खास शुभकामना बनाएँ।",createDesc:"कुछ छोटी जानकारियों से एक संदेश यादगार बन सकता है।",detailsTitle:"छोटी-सी जानकारी",detailsDesc:"यह शुभकामना कौन भेज रहा है?",senderLabel:"आपका नाम (भेजने वाला)",receiverLabel:"जिसे भेजना है उसका नाम",languageLabel:"शुभकामना की भाषा",photoLabel:"फोटो जोड़ें (वैकल्पिक)",uploadTitle:"फोटो चुनें",uploadDesc:"JPG या PNG · इसी ब्राउज़र के प्रीव्यू में रहेगी",browse:"चुनें",generateBtn:"मेरी शुभकामना बनाएँ",privacyNote:"आपकी जानकारी केवल इस लोकल प्रीव्यू में इस्तेमाल होती है। निजी फोटो अपलोड न करें।",livePreview:"लाइव प्रीव्यू",previewKicker:"आपके लिए नए साल की शुभकामना",withLove:"ढेर सारी शुभकामनाओं के साथ,",shareWish:"Wish Link शेयर करें",previewHint:"नीचे से टेम्पलेट चुनें और फॉर्म से अपना बनाएँ।",galleryEyebrow:"अपने शब्द चुनें",galleryTitle:"हर रिश्ते के लिए एक शुभकामना।",galleryDesc:"अलग-अलग भावनाओं वाले 20 संदेश देखें और अपना पसंदीदा चुनें।",all:"सभी",family:"परिवार",friends:"दोस्त",motivation:"प्रेरणा",universal:"सभी के लिए",funny:"मज़ेदार",howEyebrow:"तीन आसान कदम",howTitle:"बनाना आसान। पाना खूबसूरत।",stepOneTitle:"संदेश चुनें",stepOneText:"गैलरी देखें और अपने भाव से मेल खाती शुभकामना चुनें।",stepTwoTitle:"नाम जोड़ें",stepTwoText:"भेजने वाले और पाने वाले का नाम जोड़ें।",stepThreeTitle:"खुशी बाँटें",stepThreeText:"अपनी खास शुभकामना का लिंक दोस्तों के साथ शेयर करें।",ctaEyebrow:"आने वाले कल के नाम",ctaTitle:"किसी का नया साल रोशन करें।",createAnother:"शुभकामना बनाएँ",footerText:"थोड़ी चमक। ढेर सारा मतलब।",footerRights:"नई शुरुआत के लिए बनाया गया"}
};
const categoryNames = {Family:"family",Friends:"friends",Motivation:"motivation",Universal:"universal",Funny:"funny"};
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2400)}
function renderGallery(filter="All"){
 const grid=$("wishGrid");grid.innerHTML="";
 wishes.filter(w=>filter==="All"||w.cat===filter).forEach(w=>{
  const card=document.createElement("button");card.type="button";card.className="wish-card"+(selectedWish.id===w.id?" selected":"");
  const text=currentLang==="hi"?w.hi:w.en;
  card.innerHTML=`<span class="choose">✓</span><span class="card-icon">${w.icon}</span><small>${w.cat}</small><h3>${w.title}</h3><p>${text}</p>`;
  card.addEventListener("click",()=>{selectedWish=w;renderGallery(filter);updatePreview();$("create").scrollIntoView({behavior:"smooth",block:"start"});toast(currentLang==="hi"?"शुभकामना चुनी गई":"Wish selected")});
  grid.appendChild(card);
 });
}
function updatePreview(){
 const receiver=$("receiver").value.trim()||(currentLang==="hi"?"आपके लिए":"Someone wonderful");
 const sender=$("sender").value.trim()||(currentLang==="hi"?"आपका अपना":"Your friend");
 $("previewReceiver").textContent=receiver;$("previewSender").textContent=sender;
 $("previewMessage").textContent=currentLang==="hi"?selectedWish.hi:selectedWish.en;
 $("previewPhoto").style.display=photoData?"block":"none";if(photoData)$("previewPhoto").style.backgroundImage=`url(${photoData})`;
}
function setLanguage(lang){
 currentLang=lang;document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.textContent=translations[lang][key]});
 $("languageBtn").textContent=lang==="en"?"हिंदी":"English";$("languageSelect").value=lang;
 $("sender").placeholder=lang==="hi"?"जैसे: अनन्या":"e.g. Ananya";$("receiver").placeholder=lang==="hi"?"जैसे: रिया":"e.g. Riya";
 renderGallery(document.querySelector(".filter-chip.active")?.dataset.category||"All");updatePreview();
}
$("languageBtn").addEventListener("click",()=>setLanguage(currentLang==="en"?"hi":"en"));
$("languageSelect").addEventListener("change",e=>setLanguage(e.target.value));
["sender","receiver"].forEach(id=>$(id).addEventListener("input",updatePreview));
$("categoryFilters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x===b));renderGallery(b.dataset.category)});
$("photoInput").addEventListener("change",e=>{const file=e.target.files[0];if(!file)return;if(file.size>4*1024*1024){toast("Please choose an image under 4 MB");e.target.value="";return}const reader=new FileReader();reader.onload=()=>{photoData=reader.result;updatePreview();$("photoStatus").textContent=file.name};reader.readAsDataURL(file)});
$("wishForm").addEventListener("submit",e=>{e.preventDefault();if(!$("sender").value.trim()||!$("receiver").value.trim()){toast("Please enter both names");return}updatePreview();$("smartlinkAd").hidden=false;toast(currentLang==="hi"?"आपकी शुभकामना तैयार है!":"Your greeting is ready!");$("wishPreview").animate([{transform:"scale(.98)",opacity:.7},{transform:"scale(1)",opacity:1}],{duration:450,easing:"ease-out"})});
function getWishPayload(){
 return {v:1,s:$('sender').value.trim(),r:$('receiver').value.trim(),l:currentLang,w:selectedWish.id,a:$('animationSelect').value};
}
function encodeWish(payload){
 const bytes=new TextEncoder().encode(JSON.stringify(payload));let binary='';bytes.forEach(b=>binary+=String.fromCharCode(b));
 return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function decodeWish(token){
 try{const normalized=token.replace(/-/g,'+').replace(/_/g,'/');const binary=atob(normalized);const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));return JSON.parse(new TextDecoder().decode(bytes));}catch{return null;}
}
function makeWishUrl(){const url=new URL(location.href);url.hash='wish='+encodeWish(getWishPayload());return url.toString();}
function applyAnimation(style, replay=false){
 const card=$('wishPreview');card.dataset.animation=style;
 card.classList.remove('anim-replay');if(replay){void card.offsetWidth;card.classList.add('anim-replay');}
}
$('animationSelect').addEventListener('change',e=>applyAnimation(e.target.value,true));
$('shareBtn').addEventListener('click',async()=>{
 const sender=$('sender').value.trim(),receiver=$('receiver').value.trim();
 if(!sender||!receiver){toast(currentLang==='hi'?'पहले दोनों नाम भरें':'Please enter both names first');return;}
 const url=makeWishUrl();
 try{
  if(navigator.share){await navigator.share({title:'A New Year wish for '+receiver,text:(currentLang==='hi'?'✨ '+sender+' ने आपके लिए Celebrate 2027 पर एक खास शुभकामना बनाई है। इसे यहाँ खोलें:':'✨ '+sender+' created a special Celebrate 2027 wish for you. Open it here:'),url});}
  else if(navigator.clipboard){await navigator.clipboard.writeText(url);toast(currentLang==='hi'?'आपका Wish Link कॉपी हो गया':'Your personal wish link was copied');}
  else{window.prompt('Copy your personal wish link:',url);}
 }catch(err){if(err.name!=='AbortError')toast('Could not share right now');}
});
function openSharedWish(){
 const match=location.hash.match(/^#wish=(.+)$/);if(!match)return;
 const data=decodeWish(match[1]);if(!data||data.v!==1)return;
 const wish=wishes.find(w=>w.id===Number(data.w));if(!wish)return;
 selectedWish=wish;currentLang=data.l==='hi'?'hi':'en';setLanguage(currentLang);
 $('sender').value=String(data.s||'').slice(0,40);$('receiver').value=String(data.r||'').slice(0,40);
 const allowed=['royal','fireworks','magic','neon','confetti'];const style=allowed.includes(data.a)?data.a:'royal';$('animationSelect').value=style;
 updatePreview();applyAnimation(style,true);$('smartlinkAd').hidden=false;
 $('wishPreview').scrollIntoView({behavior:'smooth',block:'center'});
}
$("soundBtn").addEventListener("click",()=>{soundOn=!soundOn;$("soundState").textContent=soundOn?"On":"Off";toast(soundOn?"Sound effects enabled for supported interactions":"Sound effects off")});

// Decorative, lightweight fireworks; reduced-motion preference disables animation.
const canvas=$("fireworks"),ctx=canvas.getContext("2d");let particles=[];
function resizeCanvas(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
window.addEventListener("resize",resizeCanvas);resizeCanvas();
function burst(){if(particles.length>130)return;const x=Math.random()*innerWidth,y=70+Math.random()*innerHeight*.55,n=18+Math.floor(Math.random()*12);for(let i=0;i<n;i++){const a=Math.PI*2*i/n,s=1+Math.random()*2.5;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:45+Math.random()*25,max:70})}}
function animate(){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life>0);for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.018;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle="#e8c783";ctx.fillRect(p.x,p.y,2,2)}ctx.globalAlpha=1;if(!matchMedia("(prefers-reduced-motion: reduce)").matches){if(Math.random()<.025)burst();requestAnimationFrame(animate)}}
if(!matchMedia("(prefers-reduced-motion: reduce)").matches)animate();
renderGallery();updatePreview();

// Countdown to the 2027 New Year in India (local browser time).
function updateCountdown(){const target=new Date('2027-01-01T00:00:00+05:30').getTime();let diff=Math.max(0,target-Date.now());const d=Math.floor(diff/86400000);diff%=86400000;const h=Math.floor(diff/3600000);diff%=3600000;const m=Math.floor(diff/60000);const sec=Math.floor((diff%60000)/1000);[['days',d],['hours',h],['minutes',m],['seconds',sec]].forEach(([id,v])=>{const el=$(id);if(el)el.textContent=String(v).padStart(2,'0')});}
updateCountdown();setInterval(updateCountdown,1000);
function launchConfetti(){const host=$('celebrationBurst');if(!host)return;const colors=['#f6d98f','#fff0c8','#b69bff','#ff9eb8','#8ce6d2'];for(let i=0;i<90;i++){const p=document.createElement('i');p.className='confetti-piece';p.style.left=Math.random()*100+'%';p.style.background=colors[i%colors.length];p.style.setProperty('--drift',(Math.random()*260-130)+'px');p.style.setProperty('--fall',(2+Math.random()*2.3)+'s');p.style.animationDelay=(Math.random()*.65)+'s';host.appendChild(p);setTimeout(()=>p.remove(),5200)}}
$('giftBtn')?.addEventListener('click',()=>{launchConfetti();burst();toast(currentLang==='hi'?'जादू खुल गया! नया साल मुबारक!':'A little New Year magic for you!')});
$('wishForm')?.addEventListener('submit',()=>{const card=$('wishPreview');card.classList.remove('reveal');void card.offsetWidth;card.classList.add('reveal');launchConfetti();burst();});

// Restore a shared wish from its URL fragment. The fragment stays on the page URL.
window.addEventListener('DOMContentLoaded',openSharedWish);
if(document.readyState!=='loading')openSharedWish();
