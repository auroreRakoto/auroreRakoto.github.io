const decks={
 kana:[
  ["あ","a","i","u","e"],["き","ki","sa","shi","ku"],["す","su","se","so","tsu"],["ね","ne","nu","no","na"],["ふ","fu","ha","hi","he"],["め","me","mi","mo","mu"],["り","ri","ra","ru","re"],["を","o (particule)","wa","wo","n"],["ア","a","ka","sa","ta"],["ン","n","no","so","tsu"]
 ],
 vocab:[
  ["水","みず · eau","feu","air","terre"],["猫","ねこ · chat","chien","oiseau","cheval"],["食べる","たべる · manger","boire","dormir","marcher"],["今日","きょう · aujourd'hui","demain","hier","maintenant"],["学校","がっこう · école","hôpital","gare","maison"],["友達","ともだち · ami","famille","professeur","voisin"],["本","ほん · livre","journal","lettre","stylo"],["大きい","おおきい · grand","petit","long","rapide"],["新しい","あたらしい · nouveau","ancien","cher","facile"],["時間","じかん · temps / heure","argent","travail","vacances"]
 ],
 kanji:[
  ["山","やま · montagne","rivière","arbre","soleil"],["川","かわ · rivière","montagne","pluie","mer"],["人","ひと · personne","enfant","femme","homme"],["日","ひ · soleil / jour","lune","étoile","ciel"],["月","つき · lune / mois","soleil","année","jour"],["火","ひ · feu","eau","bois","terre"],["木","き · arbre","forêt","fleur","herbe"],["水","みず · eau","feu","vent","pierre"],["休","やすむ · se reposer","travailler","étudier","courir"],["学","がく · étude / apprendre","lire","écrire","parler"]
 ],
 grammar:[
  ["私は学生です。","Je suis étudiante.","Je suis professeure.","Je vais à l'école.","J'aime étudier."],["猫がいます。","Il y a un chat.","Je mange un chat.","Le chat est grand.","Je vois un chat."],["水を飲みます。","Je bois de l'eau.","Je donne de l'eau.","Je cherche de l'eau.","L'eau est froide."],["学校に行きます。","Je vais à l'école.","Je suis à l'école.","Je quitte l'école.","Je vois l'école."],["本を読みます。","Je lis un livre.","J'écris un livre.","J'achète un livre.","Je prête un livre."],["今日は暑いです。","Il fait chaud aujourd'hui.","Il fait froid aujourd'hui.","Il pleut aujourd'hui.","Il fait beau demain."],["これは何ですか。","Qu'est-ce que c'est ?","Où est-ce ?","Qui est-ce ?","Combien ça coûte ?"],["毎日勉強します。","J'étudie tous les jours.","J'étudie demain.","J'ai étudié hier.","J'étudie parfois."],["コーヒーが好きです。","J'aime le café.","Je bois du café.","Je veux du café.","Je n'aime pas le café."],["駅まで歩きます。","Je marche jusqu'à la gare.","Je cours à la gare.","Je suis à la gare.","Je pars de la gare."]
 ]
};
const labels={kana:"Hiragana & Katakana",vocab:"Vocabulaire",kanji:"Kanji",grammar:"Grammaire"};
let mode=null,questions=[],index=0,score=0,answered=false;
const $=id=>document.getElementById(id);
const read=()=>{try{return JSON.parse(localStorage.getItem("jp-study-progress"))||{sessions:0,correct:0,total:0,streak:0,lastDay:null}}catch{return{sessions:0,correct:0,total:0,streak:0,lastDay:null}}};
function save(p){localStorage.setItem("jp-study-progress",JSON.stringify(p));renderStats()}
function renderStats(){const p=read();$("sessions").textContent=p.sessions;$("accuracy").textContent=p.total?Math.round(p.correct/p.total*100)+"%":"—";$("streak").innerHTML=p.streak+' <i>jours</i>'}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function start(key){mode=key;questions=shuffle(decks[key]).slice(0,10);index=0;score=0;answered=false;$("quiz-heading").textContent=labels[key];renderQuestion();$("quiz-panel").scrollIntoView({behavior:"smooth",block:"center"})}
function renderQuestion(){const q=questions[index];const options=shuffle(q.slice(1));$("quiz-panel").innerHTML='<div class="quiz-top"><span>QUESTION '+(index+1)+' / '+questions.length+'</span><span>'+score+' bonne(s) réponse(s)</span></div><div class="question">'+q[0]+'</div><div class="answers">'+options.map(o=>'<button class="answer" data-answer="'+encodeURIComponent(o)+'">'+o+'</button>').join("")+'</div><p class="feedback" id="feedback"></p><button class="next-btn" id="next" disabled>'+(index===questions.length-1?'Voir le résultat':'Question suivante →')+'</button>';
 document.querySelectorAll(".answer").forEach(b=>b.addEventListener("click",()=>choose(decodeURIComponent(b.dataset.answer),q[1])));$("next").addEventListener("click",next)}
function choose(value,correct){if(answered)return;answered=true;const ok=value===correct;if(ok)score++;document.querySelectorAll(".answer").forEach(b=>{b.disabled=true;const v=decodeURIComponent(b.dataset.answer);if(v===correct)b.classList.add("correct");else if(v===value)b.classList.add("wrong")});$("feedback").textContent=ok?"正解 ! Bonne réponse.":"答え : "+correct;$("next").disabled=false}
function next(){if(!answered)return;if(index<questions.length-1){index++;answered=false;renderQuestion();return}const p=read(),today=new Date().toISOString().slice(0,10);p.sessions++;p.correct+=score;p.total+=questions.length;if(p.lastDay!==today){const yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);p.streak=p.lastDay===yesterday?p.streak+1:1;p.lastDay=today}save(p);$("quiz-panel").innerHTML='<div class="quiz-empty"><span>お疲れさま！</span><h2>'+score+' / '+questions.length+'</h2><p>Bien joué ! Chaque révision compte.</p><button class="next-btn" id="again">Recommencer</button></div>';$("again").addEventListener("click",()=>start(mode))}
document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>start(b.dataset.mode)));
renderStats();