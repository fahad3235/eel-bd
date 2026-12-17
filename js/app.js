"use strict";
const SPECIES=[
{id:"armatus",kind:"spiny",en:"Tire-track / zig-zag spiny eel",bn:"শাল বাইম",sci:"Mastacembelus armatus",maxCm:90,clues:["spines","tireTrack","large","night"],
enD:"The big baim of haors and rivers. Max 90 cm (FishBase), forages at night on benthic insect larvae and worms. Endangered in Bangladesh (IUCN BD) though Least Concern globally — local decline, wide range.",
bnD:"হাওর ও নদীর বড় বাইম। সর্বোচ্চ ৯০ সেমি (FishBase), রাতে তলদেশের পোকা ও কেঁচো খায়। বাংলাদেশে বিপন্ন (IUCN BD), বিশ্বে Least Concern — স্থানীয় পতন, বিস্তৃত এলাকা।"},
{id:"pancalus",kind:"spiny",en:"Barred / striped spiny eel",bn:"গুচি বাইম / পাঁকাল বাইম",sci:"Macrognathus pancalus",maxCm:18.9,clues:["spines","bars","tiny"],
enD:"The small barred baim of beels and floodplains. Max 18.9 cm (FishBase); a 2018 Gajner Beel study measured 1,218 fish, females to 18.8 cm. Least Concern in Bangladesh and globally.",
bnD:"বিল ও প্লাবনভূমির ছোট ডোরাকাটা বাইম। সর্বোচ্চ ১৮.৯ সেমি (FishBase); ২০১৮ সালে গজনার বিলে ১,২১৮টি মাছ মাপা হয়, স্ত্রী মাছ ১৮.৮ সেমি পর্যন্ত। বাংলাদেশ ও বিশ্বে Least Concern।"},
{id:"aculeatus",kind:"spiny",en:"Lesser spiny eel",bn:"তারা বাইম",sci:"Macrognathus aculeatus",maxCm:38,clues:["spines","starSpots"],
enD:"Named tara (star) for the dark spots at the dorsal-fin base. Max 38 cm (FishBase). Bangladesh status differs by source: Near Threatened in the 2021 Dhanu checklist, Vulnerable in older lists — this guide shows both.",
bnD:"পৃষ্ঠপাখনার গোড়ার গাঢ় দাগের জন্য নাম তারা বাইম। সর্বোচ্চ ৩৮ সেমি (FishBase)। বাংলাদেশের অবস্থা সূত্রভেদে আলাদা: ২০২১ ধনু তালিকায় Near Threatened, পুরনো তালিকায় Vulnerable — দুটোই দেখানো হলো।"},
{id:"aral",kind:"spiny",en:"One-stripe spiny eel",bn:"তারা বাইম (এক ডোরা)",sci:"Macrognathus aral",maxCm:63.5,clues:["spines","oneStripe","large"],
enD:"Two broad pale bands along the body and a single yellow stripe. Max 63.5 cm (FishBase). Data Deficient in Bangladesh (2021 Dhanu checklist), Least Concern globally.",
bnD:"দেহে দুটি চওড়া ফ্যাকাশে ব্যান্ড আর একটি হলুদ ডোরা। সর্বোচ্চ ৬৩.৫ সেমি (FishBase)। বাংলাদেশে Data Deficient (২০২১ ধনু তালিকা), বিশ্বে Least Concern।"},
{id:"bengalensis",kind:"true",en:"Indian mottled / longfin eel",bn:"বামোশ / বানমাছ",sci:"Anguilla bengalensis",maxCm:200,clues:["mottled","seaMigration","large"],
enD:"Bangladesh's only true eel here: catadromous and semelparous — grows in rivers, migrates to the ocean to spawn once and die (IUCN 2019). Commonly ~80 cm, rarely 200 cm. Near Threatened globally, Vulnerable in Bangladesh.",
bnD:"এখানকার একমাত্র সত্যিকারের ঈল: নদীতে বড় হয়, সমুদ্রে গিয়ে একবার ডিম পেড়ে মারা যায় (IUCN ২০১৯)। সাধারণত ~৮০ সেমি, কদাচিৎ ২০০ সেমি। বিশ্বে Near Threatened, বাংলাদেশে Vulnerable।"},
{id:"cuchia",kind:"mud",en:"Gangetic mud eel",bn:"কুচিয়া",sci:"Monopterus cuchia",maxCm:70,clues:["noFins","airBreath","large"],
enD:"Almost finless mud eel, 60–70 cm in the WorldFish haor guide. Breathes air as well as water, survives harsh muddy conditions; fingerlings are still mostly wild-collected, so populations fall. Vulnerable in Bangladesh.",
bnD:"প্রায় পাখনাহীন কাদা-ঈল, WorldFish হাওর গাইডে ৬০–৭০ সেমি। পানির পাশাপাশি বাতাসেও শ্বাস নেয়, কঠিন কাদায় টিকে থাকে; পোনা এখনো মূলত প্রকৃতি থেকে সংগ্রহ হয়, তাই সংখ্যা কমছে। বাংলাদেশে Vulnerable।"},
{id:"bengalense",kind:"mud",en:"Bengal / one-gill eel",bn:"বান / পাঁকাল",sci:"Ophisternon bengalense",maxCm:100,clues:["noFins","riceField","tiny"],
enD:"Rice-field and swamp eel with a single slit-like gill opening and tiny eyes under the skin. Usually ~20 cm, max 100 cm (FishBase). Least Concern globally.",
bnD:"ধানক্ষেত ও জলাভূমির ঈল, একটি সরু ফুলকা-ছিদ্র আর চামড়ার নিচে ছোট চোখ। সাধারণত ~২০ সেমি, সর্বোচ্চ ১০০ সেমি (FishBase)। বিশ্বে Least Concern।"}];
const FACTS=[
{big:"3 families",en:"Not every “eel” is a true eel: baim are spiny eels (Mastacembelidae), kuchia are mud eels (Synbranchidae) — both Synbranchiformes — while only Anguilla is a true eel (Anguilliformes).",bn:"সব “ঈল” সত্যিকারের ঈল নয়: বাইম কাঁটাযুক্ত ঈল (Mastacembelidae), কুচিয়া কাদা-ঈল (Synbranchidae) — দুটোই Synbranchiformes — সত্যিকারের ঈল শুধু Anguilla (Anguilliformes)।"},
{big:"5 species",en:"Eel species recorded in one haor alone — Dekhar Haor, Sunamganj (World J. Fish & Marine Sci. 2015): guchi, tara and baro baim, bamosh and kuchia.",bn:"এক হাওরেই পাওয়া ঈল প্রজাতি — সুনামগঞ্জের দেখার হাওর (২০১৫): গুচি, তারা ও বড় বাইম, বামোশ আর কুচিয়া।"},
{big:"90 cm",en:"Maximum length of the tire-track spiny eel Mastacembelus armatus (FishBase) — yet Endangered inside Bangladesh while Least Concern worldwide.",bn:"শাল বাইমের সর্বোচ্চ দৈর্ঘ্য (FishBase) — তবু বাংলাদেশে বিপন্ন, অথচ বিশ্বে Least Concern।"},
{big:"200 cm",en:"Rare maximum of the mottled eel Anguilla bengalensis; ~80 cm is common (FishBase/IUCN). It spawns once in the ocean and dies — dams and fishing pressure drive its Near Threatened listing.",bn:"বামোশের বিরল সর্বোচ্চ দৈর্ঘ্য; সাধারণত ~৮০ সেমি (FishBase/IUCN)। সমুদ্রে একবার ডিম পেড়ে মারা যায় — বাঁধ ও মাছ ধরার চাপে Near Threatened।"},
{big:"60–70 cm",en:"Size of the kuchia in the WorldFish Sunamganj haor guide. It breathes air, tolerates harsh mud, and most harvested kuchia are exported — fingerlings still come from the wild.",bn:"WorldFish সুনামগঞ্জ হাওর গাইডে কুচিয়ার আকার। বাতাসে শ্বাস নেয়, কঠিন কাদায় টেকে, ধরা কুচিয়ার বেশিরভাগ রপ্তানি হয় — পোনা এখনো প্রকৃতি থেকে আসে।"},
{big:"18.9 cm",en:"Maximum of the little barred spiny eel — the smallest baim here (FishBase). A full year of sampling in Gajner Beel (2018) found females up to 18.8 cm, matching it.",bn:"ছোট গুচি বাইমের সর্বোচ্চ দৈর্ঘ্য — এখানকার সবচেয়ে ছোট বাইম (FishBase)। গজনার বিলে এক বছরের নমুনায় (২০১৮) স্ত্রী মাছ ১৮.৮ সেমি পর্যন্ত মিলেছে।"}];
const CLUES={spines:{en:"Row of small spines before the dorsal fin",bn:"পৃষ্ঠপাখনার আগে ছোট কাঁটার সারি"},tireTrack:{en:"Dark tire-track / zig-zag pattern on the back",bn:"পিঠে টায়ার-ট্র্যাক / আঁকাবাঁকা নকশা"},bars:{en:"Many dark vertical bars, small fish",bn:"অনেক গাঢ় খাড়া ডোরা, ছোট মাছ"},starSpots:{en:"Dark star-like spots at dorsal-fin base",bn:"পৃষ্ঠপাখনার গোড়ায় তারার মতো গাঢ় দাগ"},oneStripe:{en:"One yellow stripe + two pale body bands",bn:"একটি হলুদ ডোরা + দুটি ফ্যাকাশে ব্যান্ড"},mottled:{en:"Mottled marbled skin, long dorsal fin",bn:"ছোপছোপ মার্বেল চামড়া, লম্বা পৃষ্ঠপাখনা"},seaMigration:{en:"Migrates river → ocean to spawn",bn:"ডিম পাড়তে নদী → সমুদ্রে যায়"},noFins:{en:"Almost no fins, snake-like mud fish",bn:"প্রায় পাখনাহীন, সাপের মতো কাদার মাছ"},airBreath:{en:"Breathes air, survives in wet mud",bn:"বাতাসে শ্বাস নেয়, ভেজা কাদায় টেকে"},riceField:{en:"Rice field / swamp, tiny eyes under skin",bn:"ধানক্ষেত / জলাভূমি, চামড়ার নিচে ছোট চোখ"},tiny:{en:"Under ~20 cm",bn:"~২০ সেমির নিচে"},large:{en:"Over ~50 cm",bn:"~৫০ সেমির বেশি"},night:{en:"Hides by day, feeds at night",bn:"দিনে লুকায়, রাতে খায়"}};
const QUIZ=[
{q:{en:"Which of these is a TRUE eel (Anguilliformes)?",bn:"কোনটি সত্যিকারের ঈল (Anguilliformes)?"},o:[["Shal baim","শাল বাইম"],["Kuchia","কুচিয়া"],["Bamosh (Anguilla)","বামোশ (Anguilla)"],["Guchi baim","গুচি বাইম"]],a:2},
{q:{en:"Mastacembelus armatus is Endangered in Bangladesh but globally…",bn:"শাল বাইম বাংলাদেশে বিপন্ন, কিন্তু বিশ্বে…"},o:[["Extinct","বিলুপ্ত"],["Least Concern","Least Concern"],["Critically Endangered","Critically Endangered"],["Not evaluated anywhere","কোথাও মূল্যায়ন হয়নি"]],a:1},
{q:{en:"How does the mottled eel breed?",bn:"বামোশ কীভাবে বংশবৃদ্ধি করে?"},o:[["In ponds yearly","প্রতি বছর পুকুরে"],["Once, in the ocean, then dies","একবার, সমুদ্রে, তারপর মারা যায়"],["In rice fields","ধানক্ষেতে"],["It does not breed","বংশবৃদ্ধি করে না"]],a:1},
{q:{en:"Smallest baim in this guide, max 18.9 cm?",bn:"এই গাইডের সবচেয়ে ছোট বাইম, সর্বোচ্চ ১৮.৯ সেমি?"},o:[["Guchi baim","গুচি বাইম"],["Tara baim","তারা বাইম"],["Shal baim","শাল বাইম"],["Bamosh","বামোশ"]],a:0},
{q:{en:"Kuchia survives harsh mud because it…",bn:"কুচিয়া কঠিন কাদায় টেকে কারণ সে…"},o:[["Has thick scales","মোটা আঁশ আছে"],["Breathes air too","বাতাসেও শ্বাস নেয়"],["Never eats","কখনো খায় না"],["Lives in the sea","সমুদ্রে থাকে"]],a:1},
{q:{en:"How many eel species did the Dekhar Haor study record?",bn:"দেখার হাওর গবেষণায় কয়টি ঈল প্রজাতি পাওয়া গেছে?"},o:[["2","২"],["5","৫"],["9","৯"],["14","১৪"]],a:1},
{q:{en:"Scientific name of the tire-track spiny eel?",bn:"শাল বাইমের বৈজ্ঞানিক নাম?"},o:[["Macrognathus pancalus","Macrognathus pancalus"],["Monopterus cuchia","Monopterus cuchia"],["Mastacembelus armatus","Mastacembelus armatus"],["Anguilla bengalensis","Anguilla bengalensis"]],a:2},
{q:{en:"Ophisternon bengalense is usually found in…",bn:"Ophisternon bengalense সাধারণত পাওয়া যায়…"},o:[["Deep sea","গভীর সমুদ্রে"],["Rice fields & swamps","ধানক্ষেত ও জলাভূমিতে"],["Mountain streams only","শুধু পাহাড়ি ঝরনায়"],["Aquariums only","শুধু অ্যাকোয়ারিয়ামে"]],a:1}];
const I={
kicker:{en:"Muse Project Factory Ω · Run #661",bn:"মিউজ প্রজেক্ট ফ্যাক্টরি Ω · রান #৬৬১"},
title:{en:"Eel BD — বাইম",bn:"বাইম BD — Eel"},
sub:{en:"An offline bilingual guide to the eels of Bangladesh — spiny baim, mud kuchia and the one true eel. Species, honest source-labelled facts, identification, length tools and your own sighting log. No network, no prices, no invented numbers.",bn:"বাংলাদেশের ঈল নিয়ে অফলাইন দ্বিভাষিক গাইড — কাঁটাযুক্ত বাইম, কাদার কুচিয়া আর একমাত্র সত্যিকারের ঈল। প্রজাতি, সূত্রসহ সৎ তথ্য, শনাক্তকরণ, দৈর্ঘ্যের টুল ও নিজের দেখার লগ। নেটওয়ার্ক নেই, দাম নেই, বানানো সংখ্যা নেই।"},
guideH:{en:"Overview — source-labelled facts",bn:"সারসংক্ষেপ — সূত্রসহ তথ্য"},guideNote:{en:"Every number below carries its source. Where Bangladesh and global status differ, the app shows both instead of picking one silently.",bn:"নিচের প্রতিটি সংখ্যার সূত্র দেওয়া আছে। বাংলাদেশ ও বিশ্বের অবস্থা আলাদা হলে অ্যাপ দুটোই দেখায়।"},
honestH:{en:"The honest picture",bn:"সৎ চিত্র"},honestP:{en:"Several Bangladeshi eels are in trouble at home even when they look safe worldwide: the shal baim is Endangered in Bangladesh, bamosh and kuchia Vulnerable, and kuchia fingerlings are still mostly collected from the wild. This guide teaches identification and conservation status — it does not sell fish, promise catches, or give medical claims.",bn:"কয়েকটি বাংলাদেশি ঈল দেশে বিপদে, বিশ্বে নিরাপদ দেখালেও: শাল বাইম বাংলাদেশে বিপন্ন, বামোশ ও কুচিয়া Vulnerable, আর কুচিয়ার পোনা এখনো মূলত প্রকৃতি থেকে সংগ্রহ হয়। এই গাইড শনাক্তকরণ ও সংরক্ষণ-অবস্থা শেখায় — মাছ বিক্রি, ধরা মাছের প্রতিশ্রুতি বা ওষুধের দাবি করে না।"},
spH:{en:"Species guide (4 spiny + 2 mud + 1 true eel)",bn:"প্রজাতি গাইড (৪ কাঁটাযুক্ত + ২ কাদা + ১ সত্যিকারের ঈল)"},
idH:{en:"Identify — clue checker",bn:"শনাক্ত করুন — সূত্র যাচাই"},idNote:{en:"Tick what you observed. This ranks likely matches; it is a learning aid, not a scientific identification.",bn:"যা দেখেছেন টিক দিন। এটি সম্ভাব্য মিল সাজায়; এটি শেখার সহায়ক, বৈজ্ঞানিক শনাক্তকরণ নয়।"},
toolsH:{en:"Length tools",bn:"দৈর্ঘ্যের টুল"},toolsNote:{en:"Compare a measured fish with the published maximum for its species (FishBase). Over the maximum usually means a mis-identification or a measuring error — re-check before claiming a record.",bn:"মাপা মাছকে প্রজাতির প্রকাশিত সর্বোচ্চ দৈর্ঘ্যের (FishBase) সঙ্গে মেলান। সর্বোচ্চের বেশি হলে সাধারণত ভুল শনাক্তকরণ বা মাপের ভুল — রেকর্ড দাবির আগে আবার যাচাই করুন।"},
lenL:{en:"Measured length (cm)",bn:"মাপা দৈর্ঘ্য (সেমি)"},convH:{en:"Centimetres → inches / feet",bn:"সেন্টিমিটার → ইঞ্চি / ফুট"},cmL:{en:"Length (cm)",bn:"দৈর্ঘ্য (সেমি)"},
logH:{en:"Sighting log (this device only)",bn:"দেখার লগ (শুধু এই ডিভাইসে)"},logNote:{en:"Stored in localStorage on this device. Nothing is uploaded.",bn:"এই ডিভাইসের localStorage-এ থাকে। কিছুই আপলোড হয় না।"},
dateL:{en:"Date",bn:"তারিখ"},placeL:{en:"Place (e.g. Dekhar Haor, Sunamganj)",bn:"স্থান (যেমন দেখার হাওর, সুনামগঞ্জ)"},speciesL:{en:"Species",bn:"প্রজাতি"},countL:{en:"Count",bn:"সংখ্যা"},
quizH:{en:"Quiz — 8 questions",bn:"কুইজ — ৮টি প্রশ্ন"},
foot:{en:"Eel BD · Run #661 · Offline, bilingual, source-labelled. Facts checked 2026-12-17.",bn:"বাইম BD · রান #৬৬১ · অফলাইন, দ্বিভাষিক, সূত্রসহ। তথ্য যাচাই ২০২৬-১২-১৭।"}};
const TABS=[["guide",{en:"Overview",bn:"সারসংক্ষেপ"}],["species",{en:"Species",bn:"প্রজাতি"}],["identify",{en:"Identify",bn:"শনাক্ত"}],["tools",{en:"Length tools",bn:"দৈর্ঘ্য"}],["log",{en:"Sighting log",bn:"লগ"}],["quiz",{en:"Quiz",bn:"কুইজ"}]];
let lang=(typeof localStorage!=="undefined"&&localStorage.getItem("eelbd-lang"))||"en";
const bnDigits=s=>String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const fmt=n=>lang==="bn"?bnDigits(n):String(n);
function lengthCheck(id,cm){const s=SPECIES.find(x=>x.id===id);if(!s||!(cm>0)||!isFinite(cm))return null;return{pct:cm/s.maxCm*100,over:cm>s.maxCm,maxCm:s.maxCm};}
function cmConvert(cm){if(!(cm>=0)||!isFinite(cm))return null;return{inch:cm/2.54,feet:cm/30.48};}
function identify(clues){return SPECIES.map(s=>({id:s.id,score:s.clues.filter(c=>clues.includes(c)).length})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);}
function filterSpecies(q,kind){q=(q||"").toLowerCase();return SPECIES.filter(s=>(kind==="all"||s.kind===kind)&&(!q||s.en.toLowerCase().includes(q)||s.bn.includes(q)||s.sci.toLowerCase().includes(q)));}
function validateLog(e,today){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e.date||""))return"bad-date";const d=new Date(e.date+"T00:00:00Z");if(isNaN(d)||d.toISOString().slice(0,10)!==e.date)return"bad-date";if(e.date>today)return"future";if(!e.place||!String(e.place).trim())return"place";if(!SPECIES.some(s=>s.id===e.species))return"species";if(!Number.isInteger(e.count)||e.count<1||e.count>100000)return"count";return null;}
function quizScore(ans){return QUIZ.reduce((n,q,i)=>n+(ans[i]===q.a?1:0),0);}
if(typeof module!=="undefined")module.exports={SPECIES,FACTS,CLUES,QUIZ,lengthCheck,cmConvert,identify,filterSpecies,validateLog,quizScore,bnDigits};
if(typeof document!=="undefined"){
const $=id=>document.getElementById(id);
const spName=s=>lang==="bn"?s.bn:s.en;
function renderSpecies(){const list=filterSpecies($("q").value,$("kind").value);
 $("spList").innerHTML=list.map(s=>`<article class="card"><span class="tag">${fmt(s.maxCm)} cm max</span><h3>${spName(s)}</h3><p class="sci">${s.sci}</p><p>${lang==="bn"?s.bnD:s.enD}</p></article>`).join("");
 $("spEmpty").classList.toggle("hidden",list.length>0);
 $("spEmpty").textContent=lang==="bn"?"কোনো প্রজাতি মিলল না।":"No species matches.";}
function loadLog(){try{return JSON.parse(localStorage.getItem("eelbd-log")||"[]");}catch(e){return[];}}
function renderLog(){const log=loadLog();const total=log.reduce((n,e)=>n+e.count,0);
 $("lStats").textContent=lang==="bn"?`${fmt(log.length)}টি এন্ট্রি · মোট ${fmt(total)}টি মাছ`:`${log.length} entries · ${total} fish total`;
 $("lList").innerHTML=log.map((e,i)=>{const s=SPECIES.find(x=>x.id===e.species);return`<div class="logItem"><span>${fmt(e.date)} · ${e.place} · ${s?spName(s):e.species} × ${fmt(e.count)}</span><button data-del="${i}">✕</button></div>`;}).join("");
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const l=loadLog();l.splice(+b.dataset.del,1);localStorage.setItem("eelbd-log",JSON.stringify(l));renderLog();});}
function render(){
 document.documentElement.lang=lang==="bn"?"bn":"en";
 $("langBtn").textContent=lang==="bn"?"English":"বাংলা";
 $("title").textContent=I.title[lang];$("sub").textContent=I.sub[lang];
 document.querySelectorAll("[data-i]").forEach(el=>{const k=el.dataset.i;if(I[k])el.textContent=I[k][lang];});
 $("tabs").innerHTML=TABS.map((t,i)=>`<button data-tab="${t[0]}" class="${i===0?"active":""}">${t[1][lang]}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{document.querySelectorAll("#tabs button").forEach(x=>x.classList.toggle("active",x===b));TABS.forEach(t=>$("tab-"+t[0]).classList.toggle("hidden",t[0]!==b.dataset.tab));});
 $("facts").innerHTML=FACTS.map(f=>`<article class="card"><div class="big">${fmt(f.big)}</div><p>${f[lang]}</p></article>`).join("");
 $("q").placeholder=lang==="bn"?"নাম বা বৈজ্ঞানিক নাম খুঁজুন":"Search name or scientific name";
 const kindOpts={all:lang==="bn"?"সব ধরন":"All kinds",spiny:lang==="bn"?"কাঁটাযুক্ত বাইম":"Spiny eels (baim)",mud:lang==="bn"?"কাদা-ঈল":"Mud eels",true:lang==="bn"?"সত্যিকারের ঈল":"True eel"};
 [...$("kind").options].forEach(o=>o.textContent=kindOpts[o.value]);
 renderSpecies();
 $("clues").innerHTML=Object.entries(CLUES).map(([k,v])=>`<label class="card clue"><input type="checkbox" class="clueBox" value="${k}"><span>${v[lang]}</span></label>`).join("");
 $("idBtn").textContent=lang==="bn"?"মিল খুঁজুন":"Find matches";$("idOut").textContent="";
 const opts=SPECIES.map(s=>`<option value="${s.id}">${spName(s)} (${s.sci})</option>`).join("");
 $("tSpecies").innerHTML=opts;$("lSpecies").innerHTML=opts;
 $("lenBtn").textContent=lang==="bn"?"সর্বোচ্চের সঙ্গে মেলান":"Compare with maximum";$("lenOut").textContent="";
 $("convBtn").textContent=lang==="bn"?"রূপান্তর করুন":"Convert";$("convOut").textContent="";
 $("lAdd").textContent=lang==="bn"?"লগে যোগ করুন":"Add to log";$("lMsg").textContent="";
 $("lExport").textContent=lang==="bn"?"JSON রপ্তানি":"Export JSON";
 $("lErase").textContent=lang==="bn"?"সব মুছুন":"Erase all";
 $("lImport").textContent=lang==="bn"?"JSON আমদানি":"Import JSON";
 renderLog();
 $("quizBox").innerHTML=QUIZ.map((q,i)=>`<div class="quizQ"><p><strong>${fmt(i+1)}.</strong> ${q.q[lang]}</p>${q.o.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${lang==="bn"?o[1]:o[0]}</label>`).join("")}</div>`).join("");
 $("qBtn").textContent=lang==="bn"?"উত্তর যাচাই":"Check answers";$("qOut").textContent="";
}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("eelbd-lang",lang);render();};
$("q").oninput=renderSpecies;$("kind").onchange=renderSpecies;
$("idBtn").onclick=()=>{const clues=[...document.querySelectorAll(".clueBox:checked")].map(c=>c.value);
 if(!clues.length){$("idOut").textContent=lang==="bn"?"অন্তত একটি সূত্র টিক দিন।":"Tick at least one clue.";return;}
 const r=identify(clues);
 $("idOut").textContent=r.length?r.map(x=>{const s=SPECIES.find(y=>y.id===x.id);return`${spName(s)} (${fmt(x.score)})`;}).join(" · "):(lang==="bn"?"কোনো মিল নেই।":"No match.");};
$("lenBtn").onclick=()=>{const cm=parseFloat($("tLen").value);const r=lengthCheck($("tSpecies").value,cm);
 if(!r){$("lenOut").textContent=lang==="bn"?"ত্রুটি: সঠিক দৈর্ঘ্য দিন।":"Error: enter a valid length.";return;}
 const s=SPECIES.find(x=>x.id===$("tSpecies").value);
 $("lenOut").textContent=lang==="bn"
  ?`${spName(s)}: ${fmt(cm)} সেমি = প্রকাশিত সর্বোচ্চ ${fmt(r.maxCm)} সেমির ${fmt(r.pct.toFixed(1))}%${r.over?" — সর্বোচ্চের বেশি! শনাক্তকরণ ও মাপ আবার যাচাই করুন।":""}`
  :`${spName(s)}: ${cm} cm = ${r.pct.toFixed(1)}% of the published maximum ${r.maxCm} cm${r.over?" — OVER the maximum! Re-check identification and measurement.":""}`;};
$("convBtn").onclick=()=>{const cm=parseFloat($("cm").value);const r=cmConvert(cm);
 if(!r){$("convOut").textContent=lang==="bn"?"ত্রুটি: সঠিক সংখ্যা দিন।":"Error: enter a valid number.";return;}
 $("convOut").textContent=lang==="bn"?`${fmt(cm)} সেমি = ${fmt(r.inch.toFixed(2))} ইঞ্চি = ${fmt(r.feet.toFixed(2))} ফুট`:`${cm} cm = ${r.inch.toFixed(2)} inches = ${r.feet.toFixed(2)} feet`;};
$("lAdd").onclick=()=>{const e={date:$("lDate").value,place:$("lPlace").value.trim(),species:$("lSpecies").value,count:parseInt($("lCount").value,10)};
 const today=new Date().toISOString().slice(0,10);const err=validateLog(e,today);
 if(err){$("lMsg").textContent=(lang==="bn"?"ত্রুটি: ":"Error: ")+err;return;}
 const log=loadLog();log.push(e);localStorage.setItem("eelbd-log",JSON.stringify(log));renderLog();
 $("lMsg").textContent=lang==="bn"?"যোগ হয়েছে।":"Added.";};
$("lExport").onclick=()=>{$("lJson").value=JSON.stringify(loadLog());};
$("lErase").onclick=()=>{if(prompt(lang==="bn"?"নিশ্চিত করতে DELETE লিখুন":"Type DELETE to confirm")==="DELETE"){localStorage.removeItem("eelbd-log");renderLog();}};
$("lImport").onclick=()=>{try{const arr=JSON.parse($("lJson").value);const today=new Date().toISOString().slice(0,10);
 if(!Array.isArray(arr)||arr.some(e=>validateLog(e,today)))throw new Error("invalid");
 localStorage.setItem("eelbd-log",JSON.stringify(arr));renderLog();$("lMsg").textContent=lang==="bn"?"আমদানি হয়েছে।":"Imported.";
 }catch(e){$("lMsg").textContent=lang==="bn"?"ত্রুটি: অবৈধ JSON।":"Error: invalid JSON.";}};
$("qBtn").onclick=()=>{const ans=QUIZ.map((q,i)=>{const el=document.querySelector(`input[name=q${i}]:checked`);return el?+el.value:-1;});
 const score=quizScore(ans);const best=Math.max(score,+(localStorage.getItem("eelbd-best")||0));
 localStorage.setItem("eelbd-best",best);
 $("qOut").textContent=lang==="bn"?`স্কোর ${fmt(score)}/${fmt(QUIZ.length)} · সেরা ${fmt(best)}`:`Score ${score}/${QUIZ.length} · best ${best}`;};
render();
}
