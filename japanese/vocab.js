const D={};'月,月,つき,lune|小,小さい,ちいさい,petit|毎晩,毎晩,まいばん,chaque soir|言,言う,いう,dire|夜,夜,よる,nuit|見,見える,みえる,être visible|細,細い,ほそい,fin, mince|今夜,今夜,こんや,ce soir|友,友だち,ともだち,ami|会,会う,あう,rencontrer|喜,喜ぶ,よろこぶ,se réjouir|雲,雲,くも,nuage|出,出る,でる,sortir|庭,庭,にわ,jardin|背中,背中,せなか,dos|種,種,たね,graine|雨,雨,あめ,pluie|日,日,ひ,jour|晴,晴れ,はれ,beau temps|歩,歩く,あるく,marcher|朝,朝,あさ,matin|黄色,黄色い,きいろい,jaune|花,花,はな,fleur|咲,咲く,さく,fleurir|君,君,きみ,toi|笑,笑う,わらう,rire|落,落ちる,おちる,tomber|箱,箱,はこ,boîte|作,作る,つくる,fabriquer|寝,寝る,ねる,se coucher|時間,時間,じかん,temps, heure|止,止まる,とまる,s’arrêter|静,静か,しずか,calme|歌,歌,うた,chanson (歌う : chanter)|眠,眠る,ねむる,dormir'.split('|').forEach(x=>{const [k,w,r,...m]=x.split(',');D[k]=[w,r,m.join(',')]});
const K='jpVocab';let L=[],card=0;
try{L=JSON.parse(localStorage.getItem(K))||[]}catch(e){}
L=L.filter(k=>D[k]);
const main=document.querySelector('main'),box=document.createElement('section');
box.innerHTML='<h2>Mon vocabulaire (<span id="n"></span>)</h2><p>Clique sur un mot d’une histoire pour l’ajouter.</p><ul id="list"></ul><button type="button" id="rev">Réviser</button><div id="card" lang="ja"></div>';
main.append(box);
const $=i=>document.getElementById(i);
const msg=document.createElement('p');msg.id='msg';msg.setAttribute('role','status');document.body.append(msg);let timer;
function toast(t){msg.textContent=t;clearTimeout(timer);timer=setTimeout(()=>msg.textContent='',3000)}
function el(tag,text){const e=document.createElement(tag);e.textContent=text;return e}
function save(){try{localStorage.setItem(K,JSON.stringify(L))}catch(e){}draw()}
function draw(){$('n').textContent=L.length;$('rev').disabled=!L.length;$('list').replaceChildren(...L.map(k=>{const [w,r,m]=D[k],li=el('li',`${w}（${r}） : ${m} `),b=el('button','Retirer');b.onclick=()=>{L=L.filter(x=>x!==k);$('card').replaceChildren();save()};li.append(b);return li}))}
function review(){if(!L.length)return;const [w,r,m]=D[L[card%L.length]],big=el('p',w),show=el('button','Voir la réponse');big.style.fontSize='40px';show.onclick=()=>{const next=el('button','Mot suivant');next.onclick=()=>{card++;review()};show.replaceWith(el('p',`${r} : ${m}`),next)};$('card').replaceChildren(big,show)}
$('rev').onclick=()=>{card=0;review()};
function add(e){const w=e.target.closest('.ja .w');if(!w)return;const keys=[...w.querySelectorAll('ruby')].map(r=>r.firstChild.textContent).filter(k=>D[k]);keys.forEach(k=>{if(!L.includes(k))L.push(k)});if(keys.length){toast('✓ Ajouté à ta liste : '+keys.map(k=>D[k][0]).join('、'));save()}}
document.addEventListener('click',add);
document.addEventListener('keydown',e=>{if(e.key==='Enter')add(e)});
draw();
