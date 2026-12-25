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
const grammarRules={
"私は学生です。":{title:"です — Présenter ou identifier",form:"Nom + は + nom / adjectif + です",rule:"です termine une phrase polie et permet de présenter ou d'identifier quelqu'un ou quelque chose. は introduit le thème de la phrase.",example:"私は学生です。",translation:"Je suis étudiante."},
"猫がいます。":{title:"います — Existence des êtres animés",form:"Lieu + に + personne / animal + がいます",rule:"います exprime la présence d'une personne ou d'un animal. が marque ce qui est présent. Pour les objets inanimés, on utilise あります.",example:"部屋に猫がいます。",translation:"Il y a un chat dans la pièce."},
"水を飲みます。":{title:"を — Le complément direct",form:"Nom + を + verbe transitif",rule:"を marque le complément direct : ce sur quoi porte l'action du verbe.",example:"水を飲みます。",translation:"Je bois de l'eau."},
"学校に行きます。":{title:"に — La destination",form:"Lieu + に + 行きます / 来ます / 帰ります",rule:"Avec les verbes de déplacement, に indique la destination ou le point d'arrivée.",example:"学校に行きます。",translation:"Je vais à l'école."},
"本を読みます。":{title:"を — Le complément direct",form:"Nom + を + 読む / 書く / 買う",rule:"を indique l'objet sur lequel porte l'action. Ici, 本 est ce qu'on lit.",example:"本を読みます。",translation:"Je lis un livre."},
"今日は暑いです。":{title:"Les adjectifs en い au présent",form:"Nom + は + adjectif en い + です",rule:"暑い signifie « chaud » pour la météo ou une sensation. Au présent affirmatif poli, on conserve い et on ajoute です.",example:"今日は暑いです。",translation:"Il fait chaud aujourd'hui."},
"これは何ですか。":{title:"何ですか — Poser une question",form:"これ / それ / あれ + は + 何ですか",rule:"何 (なに / なん) signifie « quoi ». か placé à la fin transforme la phrase polie en question.",example:"これは何ですか。",translation:"Qu'est-ce que c'est ?"},
"毎日勉強します。":{title:"Le présent poli en ます",form:"Verbe (base en ます) + ます",rule:"勉強します est la forme polie non passée de 勉強する. Le contexte indique si l'action est présente ou future.",example:"毎日日本語を勉強します。",translation:"J'étudie le japonais tous les jours."},
"コーヒーが好きです。":{title:"好きです — Exprimer ses goûts",form:"Nom + が + 好きです",rule:"好き signifie « apprécié / aimé ». La chose que l'on aime est généralement marquée par が, et non を.",example:"コーヒーが好きです。",translation:"J'aime le café."},
"駅まで歩きます。":{title:"まで — Indiquer une limite",form:"Lieu / moment + まで",rule:"まで indique le point final d'un déplacement ou d'une période : « jusqu'à ». À distinguer de から, qui indique le point de départ.",example:"駅まで歩きます。",translation:"Je marche jusqu'à la gare."}
};
const labels={kana:"Hiragana & Katakana",vocab:"Vocabulaire",kanji:"Kanji",grammar:"Grammaire"};
let mode=null,questions=[],index=0,score=0,answered=false;
const $=id=>document.getElementById(id);
const read=()=>{try{return JSON.parse(localStorage.getItem("jp-study-progress"))||{sessions:0,correct:0,total:0,streak:0,lastDay:null}}catch{return{sessions:0,correct:0,total:0,streak:0,lastDay:null}}};
function save(p){localStorage.setItem("jp-study-progress",JSON.stringify(p));renderStats()}
function renderStats(){const p=read();$("sessions").textContent=p.sessions;$("accuracy").textContent=p.total?Math.round(p.correct/p.total*100)+"%":"—";$("streak").innerHTML=p.streak+' <i>jours</i>'}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function start(key){mode=key;questions=shuffle(decks[key]).slice(0,10);index=0;score=0;answered=false;$("quiz-heading").textContent=labels[key];renderQuestion();$("quiz-panel").scrollIntoView({behavior:"smooth",block:"center"})}
const ruleStyle=document.createElement("style");
ruleStyle.textContent=".grammar-rule-card{margin:18px 0;padding:18px 20px;background:#f0efe7;border:1px solid #dcd9ce;border-left:3px solid #62796a;text-align:left}.grammar-rule-card .rule-eyebrow{font-size:9px;letter-spacing:.16em;font-weight:700;color:#9b6655;margin:0 0 8px}.grammar-rule-card h3{font-size:17px;margin:0 0 10px;color:#242520}.grammar-rule-card .rule-formula{display:inline-block;padding:8px 11px;background:#fffdf8;font-family:serif;font-size:15px;margin-bottom:8px}.grammar-rule-card p:not(.rule-eyebrow){font-size:12px;line-height:1.7;color:#56574f;margin:6px 0}.grammar-rule-card .rule-example{padding-top:8px;border-top:1px solid #dcd9ce;font-size:14px;line-height:1.7}.grammar-rule-card .rule-example span{font-size:11px;color:#77766e}";
document.head.appendChild(ruleStyle);
function renderQuestion(){
 const q=questions[index],options=shuffle(q.slice(1)),lesson=mode==="grammar"?grammarRules[q[0]]:null;
 $("quiz-panel").innerHTML='<div class="quiz-top"><span>QUESTION '+(index+1)+' / '+questions.length+'</span><span>'+score+' bonne(s) réponse(s)</span></div><div class="question">'+q[0]+'</div>'+(lesson?'<section class="grammar-rule-card"><p class="rule-eyebrow">COURS ASSOCIÉ · GRAMMAIRE</p><h3>'+lesson.title+'</h3><div class="rule-formula">'+lesson.form+'</div><p>'+lesson.rule+'</p><div class="rule-example"><strong>'+lesson.example+'</strong><br><span>'+lesson.translation+'</span></div></section>':'')+'<div class="answers">'+options.map(o=>'<button class="answer" data-answer="'+encodeURIComponent(o)+'">'+o+'</button>').join("")+'</div><p class="feedback" id="feedback"></p><button class="next-btn" id="next" disabled>'+(index===questions.length-1?'Voir le résultat':'Question suivante →')+'</button>';
 document.querySelectorAll(".answer").forEach(button=>button.addEventListener("click",()=>choose(decodeURIComponent(button.dataset.answer),q[1])));
 $("next").addEventListener("click",next);
}
function choose(value,correct){if(answered)return;answered=true;const ok=value===correct;if(ok)score++;document.querySelectorAll(".answer").forEach(b=>{b.disabled=true;const v=decodeURIComponent(b.dataset.answer);if(v===correct)b.classList.add("correct");else if(v===value)b.classList.add("wrong")});$("feedback").textContent=ok?"正解 ! Bonne réponse.":"答え : "+correct;$("next").disabled=false}
function next(){if(!answered)return;if(index<questions.length-1){index++;answered=false;renderQuestion();return}const p=read(),today=new Date().toISOString().slice(0,10);p.sessions++;p.correct+=score;p.total+=questions.length;if(p.lastDay!==today){const yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);p.streak=p.lastDay===yesterday?p.streak+1:1;p.lastDay=today}save(p);$("quiz-panel").innerHTML='<div class="quiz-empty"><span>お疲れさま！</span><h2>'+score+' / '+questions.length+'</h2><p>Bien joué ! Chaque révision compte.</p><button class="next-btn" id="again">Recommencer</button></div>';$("again").addEventListener("click",()=>start(mode))}
document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>start(b.dataset.mode)));
renderStats();