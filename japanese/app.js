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
const grammarBank=[{"level":"N5","q":"わたしは毎日７時＿＿起きます。","choices":["に","を","で","へ"],"a":0,"why":"に marque ici l'heure précise : ７時に."},{"level":"N5","q":"きのう、学校＿＿行きませんでした。","choices":["へ","を","が","で"],"a":0,"why":"へ indique la direction ou la destination d'un déplacement."},{"level":"N5","q":"これはわたし＿＿本です。","choices":["の","に","を","で"],"a":0,"why":"の relie deux noms et exprime ici la possession."},{"level":"N5","q":"わたしはコーヒー＿＿飲みません。","choices":["を","が","に","で"],"a":0,"why":"を marque le complément direct du verbe 飲む."},{"level":"N5","q":"日曜日＿＿友達と公園へ行きました。","choices":["に","を","が","で"],"a":0,"why":"に indique le jour précis où l'action a lieu."},{"level":"N5","q":"妹は歌を歌う＿＿好きです。","choices":["のが","のを","ことに","のへ"],"a":0,"why":"La structure のが好きです exprime le fait d'aimer faire quelque chose."},{"level":"N5","q":"ここで写真を撮っ＿＿もいいですか。","choices":["て","た","ない","る"],"a":0,"why":"て + もいいですか sert à demander la permission."},{"level":"N5","q":"教室で食べ物を食べて＿＿いけません。","choices":["は","が","を","に"],"a":0,"why":"てはいけません exprime une interdiction."},{"level":"N5","q":"わたしはまだ昼ごはんを食べ＿＿。","choices":["ていません","ました","ませんでした","ています"],"a":0,"why":"まだ + forme ていません indique qu'une action n'a pas encore été faite."},{"level":"N5","q":"机の上に本＿＿ノートがあります。","choices":["と","や","も","を"],"a":1,"why":"や énumère des exemples sans prétendre donner une liste exhaustive."},{"level":"N5","q":"部屋にだれ＿＿いません。","choices":["も","か","を","へ"],"a":0,"why":"Dans une phrase négative, だれも signifie « personne »."},{"level":"N5","q":"毎朝、パンを食べてから学校へ＿＿。","choices":["行きます","行きました","行きませんでした","行きたい"],"a":0,"why":"La forme en て relie deux actions successives : manger, puis aller à l'école."},{"level":"N5","q":"きのうデパートで＿＿かばんはこれです。","choices":["買った","買います","買って","買わない"],"a":0,"why":"買った est la forme passée qui modifie directement le nom かばん."},{"level":"N4","q":"日本へ来てから、すしが好き＿＿なりました。","choices":["に","を","で","が"],"a":0,"why":"好きになる : devenir amateur de quelque chose."},{"level":"N4","q":"雨が降っている＿＿、出かけません。","choices":["ので","まで","しか","ながら"],"a":0,"why":"ので exprime la cause : comme il pleut, je ne sors pas."},{"level":"N4","q":"この漢字は難しすぎて、私には＿＿ません。","choices":["読め","読み","読んで","読む"],"a":0,"why":"読めません est la forme potentielle négative de 読む."},{"level":"N4","q":"宿題を忘れてしまっ＿＿。","choices":["た","て","たり","れば"],"a":0,"why":"〜てしまう exprime ici le regret d'une action achevée ; au passé : てしまった."},{"level":"N4","q":"音楽を聞き＿＿、勉強しています。","choices":["ながら","ので","のに","まで"],"a":0,"why":"ながら relie deux actions simultanées réalisées par le même sujet."},{"level":"N4","q":"空を見てください。雨が降り＿＿です。","choices":["そう","よう","らしい","ため"],"a":0,"why":"〜そうです après la base en ます indique une apparence ou une impression immédiate."},{"level":"N4","q":"来年、日本へ留学する＿＿です。","choices":["つもり","ところ","はず","ばかり"],"a":0,"why":"つもりです exprime une intention ou un projet personnel."},{"level":"N4","q":"日本に行った＿＿があります。","choices":["こと","もの","ところ","ため"],"a":0,"why":"〜たことがある exprime une expérience vécue."},{"level":"N4","q":"旅行の前にホテルを予約して＿＿。","choices":["おきます","みます","あります","しまいます"],"a":0,"why":"〜ておく indique qu'on effectue une action à l'avance en préparation."},{"level":"N4","q":"明日は休みなので、早く起き＿＿いいです。","choices":["なくても","ないで","なくては","ないほど"],"a":0,"why":"〜なくてもいい exprime l'absence d'obligation."},{"level":"N4","q":"忘れない＿＿、メモしてください。","choices":["ように","ためで","そうに","ことに"],"a":0,"why":"〜ように exprime ici le but recherché : faire une note afin de ne pas oublier."},{"level":"N4","q":"家に帰っ＿＿、すぐシャワーを浴びます。","choices":["たら","ても","ながら","ので"],"a":0,"why":"〜たら marque une condition ou un moment futur : quand je rentre."},{"level":"N4","q":"時間があれ＿＿、手伝ってください。","choices":["ば","たらに","ても","ので"],"a":0,"why":"La forme conditionnelle en ば de ある est あれば."},{"level":"N3","q":"電車が遅れた＿＿、会議に間に合わなかった。","choices":["せいで","おかげで","かわりに","うちに"],"a":0,"why":"せいで exprime une cause négative : à cause du retard."},{"level":"N3","q":"説明書を読めば、だれでも使える＿＿になっています。","choices":["よう","ため","そう","ほど"],"a":0,"why":"ようになっている décrit la manière dont quelque chose est conçu ou organisé."},{"level":"N3","q":"健康のために、毎日歩く＿＿にしました。","choices":["こと","もの","わけ","ところ"],"a":0,"why":"〜ことにする exprime une décision personnelle."},{"level":"N3","q":"彼はさっき出かけた＿＿です。","choices":["ばかり","ところで","まま","きり"],"a":0,"why":"〜たばかり indique qu'une action vient juste d'être accomplie."},{"level":"N3","q":"値段が高ければ、品質がいい＿＿。","choices":["とは限らない","に違いない","にすぎない","わけがない"],"a":0,"why":"〜とは限らない signifie que quelque chose n'est pas nécessairement vrai."},{"level":"N3","q":"この町は来る＿＿に、新しい店が増えています。","choices":["たび","最中","うち","おかげ"],"a":0,"why":"〜たびに signifie « chaque fois que »."},{"level":"N3","q":"電気がついているから、彼は家にいる＿＿。","choices":["に違いない","わけではない","ことはない","おそれがある"],"a":0,"why":"〜に違いない exprime une forte certitude fondée sur des indices."},{"level":"N3","q":"この店は少し高い＿＿、料理はとてもおいしい。","choices":["ものの","ばかり","うえで","ところ"],"a":0,"why":"〜ものの signifie « bien que », et introduit un contraste."},{"level":"N3","q":"日本語が話せない＿＿が、簡単な会話ならできます。","choices":["わけではない","に違いない","ことになった","にすぎない"],"a":0,"why":"〜わけではない nie une interprétation totale : cela ne signifie pas que..."},{"level":"N3","q":"若い＿＿、いろいろな経験をしたい。","choices":["うちに","ところに","ばかりに","かわりに"],"a":0,"why":"〜うちに signifie « tant que / pendant que la situation dure »."},{"level":"N3","q":"この会社は能力＿＿、社員を評価します。","choices":["に応じて","に比べて","に対して","を通じて"],"a":0,"why":"〜に応じて signifie « en fonction de »."},{"level":"N3","q":"この図書館では、飲食をしないことに＿＿。","choices":["なっています","しています","あります","おきます"],"a":0,"why":"〜ことになっている décrit une règle ou une disposition établie."},{"level":"N2","q":"十分に検討した＿＿、今回は計画を変更しないことにした。","choices":["末に","最中に","たびに","一方で"],"a":0,"why":"末に indique le résultat obtenu après un processus ou une réflexion."},{"level":"N2","q":"この制度は、年齢＿＿経験を問わず利用できる。","choices":["を問わず","に限って","に沿って","に応じて"],"a":0,"why":"を問わず signifie « indépendamment de / sans distinction de »."},{"level":"N2","q":"彼の発言は、事実を認めたこと＿＿。","choices":["にほかならない","にかかわらず","を問わず","に先立って"],"a":0,"why":"〜にほかならない affirme que quelque chose n'est rien d'autre que..."},{"level":"N2","q":"そんな運転をすると、事故を起こし＿＿。","choices":["かねない","がたい","っこない","かねる"],"a":0,"why":"〜かねない exprime un risque ou une possibilité négative."},{"level":"N2","q":"重要な会議なので、出席せ＿＿。","choices":["ざるを得ない","ないことはない","ずにはいられない","るわけにはいかない"],"a":0,"why":"〜ざるを得ない signifie être obligé de faire quelque chose."},{"level":"N2","q":"人口の増加＿＿、住宅不足が深刻になっている。","choices":["に伴って","に反して","に限って","を通して"],"a":0,"why":"〜に伴って indique une évolution qui accompagne une autre."},{"level":"N2","q":"彼は謝る＿＿、自分の正しさを主張した。","choices":["どころか","ばかりか","につれて","に応じて"],"a":0,"why":"〜どころか signifie « loin de..., au contraire... »."},{"level":"N2","q":"この制度は学生＿＿、社会人も利用できる。","choices":["に限らず","に限って","に基づいて","に沿って"],"a":0,"why":"〜に限らず signifie « pas seulement... » ou « sans se limiter à »."},{"level":"N2","q":"できる＿＿、もう一度やり直したい。","choices":["ものなら","ことなら","ところなら","わけなら"],"a":0,"why":"〜ものなら exprime ici un souhait hypothétique difficile à réaliser."},{"level":"N2","q":"早めに連絡しておく＿＿。","choices":["に越したことはない","にほかならない","わけにはいかない","にすぎない"],"a":0,"why":"〜に越したことはない signifie qu'il vaut mieux faire ainsi, même si ce n'est pas obligatoire."},{"level":"N2","q":"便利になった＿＿、人と直接話す機会は減った。","choices":["反面","末に","最中に","あげく"],"a":0,"why":"〜反面 présente l'autre côté ou l'inconvénient d'une situation."},{"level":"N2","q":"この薬は、医師の指示＿＿使用してください。","choices":["に従って","に反して","を問わず","に先立って"],"a":0,"why":"〜に従って signifie « conformément à / en suivant »."},{"level":"N1","q":"彼は十分な準備をしていた＿＿、予想外の質問に答えられなかった。","choices":["にもかかわらず","からには","に先立って","と相まって"],"a":0,"why":"にもかかわらず exprime une contradiction : malgré sa préparation."},{"level":"N1","q":"この問題は一部の専門家＿＿解決できるものではない。","choices":["をもってしても","に即して","といえども","にかこつけて"],"a":0,"why":"をもってしても souligne qu'une chose reste difficile même avec les moyens ou compétences de quelqu'un."},{"level":"N1","q":"結果の＿＿、計画を見直す必要がある。","choices":["いかんによらず","いかんではなく","いかんに限り","いかんを通じて"],"a":0,"why":"〜いかんによらず signifie « indépendamment de / quel que soit » le résultat."},{"level":"N1","q":"大雨のため、イベントは中止を＿＿。","choices":["余儀なくされた","禁じ得なかった","ものとされた","よそにされた"],"a":0,"why":"〜を余儀なくされる signifie être contraint de subir ou faire quelque chose."},{"level":"N1","q":"この味は、京都の老舗＿＿のものだ。","choices":["ならでは","に限って","に応じて","を問わず"],"a":0,"why":"〜ならでは signifie « propre à / caractéristique de », souvent avec une qualité unique."},{"level":"N1","q":"本人の努力＿＿、周囲の支援が成功につながった。","choices":["と相まって","に先立って","をよそに","に即して"],"a":0,"why":"〜と相まって signifie « combiné à / en conjonction avec »."},{"level":"N1","q":"被害に遭った人々の話を聞き、怒りを＿＿。","choices":["禁じ得なかった","余儀なくされた","ものとした","かねなかった"],"a":0,"why":"〜を禁じ得ない signifie ne pas pouvoir retenir une émotion."},{"level":"N1","q":"現場の状況＿＿、柔軟に対応する必要がある。","choices":["に即して","を問わず","に先駆けて","といえども"],"a":0,"why":"〜に即して signifie « conformément à / en tenant compte de la réalité »."},{"level":"N1","q":"問題を解決す＿＿、関係者全員で話し合った。","choices":["べく","たりとも","ながらも","ごとく"],"a":0,"why":"〜べく exprime un objectif ou une intention : dans le but de résoudre."},{"level":"N1","q":"一日＿＿、練習を休んだことはない。","choices":["たりとも","なりとも","からには","ともなく"],"a":0,"why":"〜たりとも, avec une quantité minimale, souligne « pas même un seul »."},{"level":"N1","q":"注意した＿＿、彼は同じ失敗を繰り返す。","choices":["そばから","あげく","末に","折に"],"a":0,"why":"〜そばから exprime la répétition immédiate d'une action malgré l'effort précédent."},{"level":"N1","q":"管理職＿＿、部下の意見にも耳を傾けるべきだ。","choices":["ともなると","にしては","からすると","にひきかえ"],"a":0,"why":"〜ともなると signifie « lorsqu'on en arrive au statut / à la situation de... »."}];
const grammarRules=Object.fromEntries(grammarBank.map(q=>[q.q,{title:q.choices[q.a],form:'Choisir la bonne forme : '+q.choices[q.a],rule:q.why,example:q.q,translation:'Réponse : '+q.choices[q.a],level:q.level}]));

const vocabDictionary={
"遅れた":{reading:"おくれた",meaning:"en retard ; a été retardé",base:"遅れる"},
"遅れる":{reading:"おくれる",meaning:"être en retard ; être retardé"},
"電車":{reading:"でんしゃ",meaning:"train électrique"},
"会議":{reading:"かいぎ",meaning:"réunion"},
"間に合わなかった":{reading:"まにあわなかった",meaning:"ne pas arriver à temps"},
"せいで":{reading:"せいで",meaning:"à cause de (cause négative)"},
"おかげで":{reading:"おかげで",meaning:"grâce à"},
"かわりに":{reading:"かわりに",meaning:"à la place de"},
"うちに":{reading:"うちに",meaning:"pendant que ; avant que"},
"改善":{reading:"かいぜん",meaning:"amélioration"},
"責任感":{reading:"せきにんかん",meaning:"sens des responsabilités"},
"強い":{reading:"つよい",meaning:"fort"},
"説明書":{reading:"せつめいしょ",meaning:"mode d'emploi"},
"読めば":{reading:"よめば",meaning:"si on lit"},
"使える":{reading:"つかえる",meaning:"pouvoir utiliser"},
"準備":{reading:"じゅんび",meaning:"préparation"},
"約束":{reading:"やくそく",meaning:"promesse ; rendez-vous"},
"守る":{reading:"まもる",meaning:"respecter ; protéger"},
"著しい":{reading:"いちじるしい",meaning:"remarquable ; considérable"},
"変化":{reading:"へんか",meaning:"changement"},
"曖昧":{reading:"あいまい",meaning:"ambigu ; imprécis"},
"不明確":{reading:"ふめいかく",meaning:"peu clair ; imprécis"},
"資料":{reading:"しりょう",meaning:"documents ; dossier"},
"事前":{reading:"じぜん",meaning:"à l'avance"},
"重要":{reading:"じゅうよう",meaning:"important"},
"参加者":{reading:"さんかしゃ",meaning:"participants"},
"集中":{reading:"しゅうちゅう",meaning:"concentration"}
,
"重要":{reading:"じゅうよう",meaning:"important"},"会議":{reading:"かいぎ",meaning:"réunion"},"出席":{reading:"しゅっせき",meaning:"présence ; assister à une réunion"},"出席する":{reading:"しゅっせきする",meaning:"assister ; être présent"},"人口":{reading:"じんこう",meaning:"population"},"増加":{reading:"ぞうか",meaning:"augmentation"},"住宅":{reading:"じゅうたく",meaning:"logement"},"不足":{reading:"ふそく",meaning:"manque ; pénurie"},"深刻":{reading:"しんこく",meaning:"grave ; sérieux"},"制度":{reading:"せいど",meaning:"système"},"年齢":{reading:"ねんれい",meaning:"âge"},"経験":{reading:"けいけん",meaning:"expérience"},"利用":{reading:"りよう",meaning:"utilisation"},"発言":{reading:"はつげん",meaning:"déclaration"},"事実":{reading:"じじつ",meaning:"fait ; réalité"},"運転":{reading:"うんてん",meaning:"conduite"},"事故":{reading:"じこ",meaning:"accident"},"質問":{reading:"しつもん",meaning:"question"},"結果":{reading:"けっか",meaning:"résultat"},"計画":{reading:"けいかく",meaning:"plan ; projet"},"変更":{reading:"へんこう",meaning:"modification"},"大雨":{reading:"おおあめ",meaning:"forte pluie"},"中止":{reading:"ちゅうし",meaning:"annulation"},"本人":{reading:"ほんにん",meaning:"personne concernée"},"努力":{reading:"どりょく",meaning:"effort"},"周囲":{reading:"しゅうい",meaning:"entourage"},"支援":{reading:"しえん",meaning:"soutien"},"成功":{reading:"せいこう",meaning:"réussite"},"被害":{reading:"ひがい",meaning:"dommages"},"現場":{reading:"げんば",meaning:"lieu ; scène"},"状況":{reading:"じょうきょう",meaning:"situation"},"問題":{reading:"もんだい",meaning:"problème"},"解決":{reading:"かいけつ",meaning:"résolution"},"関係者":{reading:"かんけいしゃ",meaning:"personnes concernées"},"管理職":{reading:"かんりしょく",meaning:"poste de direction"},"部下":{reading:"ぶか",meaning:"subordonné"},"意見":{reading:"いけん",meaning:"opinion"},"注意":{reading:"ちゅうい",meaning:"attention ; avertissement"},"失敗":{reading:"しっぱい",meaning:"échec"},"毎日":{reading:"まいにち",meaning:"tous les jours"},"学校":{reading:"がっこう",meaning:"école"},"公園":{reading:"こうえん",meaning:"parc"},"雨":{reading:"あめ",meaning:"pluie"},"音楽":{reading:"おんがく",meaning:"musique"},"勉強":{reading:"べんきょう",meaning:"étude"},"日本":{reading:"にほん",meaning:"Japon"},"留学":{reading:"りゅうがく",meaning:"études à l'étranger"},"健康":{reading:"けんこう",meaning:"santé"},"値段":{reading:"ねだん",meaning:"prix"},"品質":{reading:"ひんしつ",meaning:"qualité"},"電気":{reading:"でんき",meaning:"électricité"},"図書館":{reading:"としょかん",meaning:"bibliothèque"},"飲食":{reading:"いんしょく",meaning:"nourriture et boissons"},"能力":{reading:"のうりょく",meaning:"capacité"},"社員":{reading:"しゃいん",meaning:"employé"},"医師":{reading:"いし",meaning:"médecin"},"指示":{reading:"しじ",meaning:"instruction"},"京都":{reading:"きょうと",meaning:"Kyoto"},"老舗":{reading:"しにせ",meaning:"établissement ancien et réputé"},"一日":{reading:"いちにち",meaning:"une journée"},"練習":{reading:"れんしゅう",meaning:"entraînement"},"同じ":{reading:"おなじ",meaning:"identique"},"管理":{reading:"かんり",meaning:"gestion"},"大切":{reading:"たいせつ",meaning:"important ; précieux"}
,"時":{reading:"じ",meaning:"heure ; o'clock"},"起きます":{reading:"おきます",meaning:"se lever"},"起きる":{reading:"おきる",meaning:"se lever"},"私":{reading:"わたし",meaning:"je ; moi"},"毎朝":{reading:"まいあさ",meaning:"chaque matin"},"今日":{reading:"きょう",meaning:"aujourd'hui"},"行きます":{reading:"いきます",meaning:"aller"},"行く":{reading:"いく",meaning:"aller"},"本":{reading:"ほん",meaning:"livre"},"読みます":{reading:"よみます",meaning:"lire"},"猫":{reading:"ねこ",meaning:"chat"},"水":{reading:"みず",meaning:"eau"},"飲みます":{reading:"のみます",meaning:"boire"},"暑い":{reading:"あつい",meaning:"chaud (météo)"},"好き":{reading:"すき",meaning:"aimer ; apprécier"},"駅":{reading:"えき",meaning:"gare"},"歩きます":{reading:"あるきます",meaning:"marcher"},"学生":{reading:"がくせい",meaning:"étudiant"}
,"飲みません":{reading:"のみません",meaning:"ne pas boire"},"飲む":{reading:"のむ",meaning:"boire"},"飲んで":{reading:"のんで",meaning:"en buvant"},"山":{reading:"やま",meaning:"montagne"},"川":{reading:"かわ",meaning:"rivière"},"人":{reading:"ひと",meaning:"personne"},"日":{reading:"ひ",meaning:"soleil ; jour"},"月":{reading:"つき",meaning:"lune ; mois"},"火":{reading:"ひ",meaning:"feu"},"木":{reading:"き",meaning:"arbre"},"休":{reading:"やす",meaning:"se reposer"},"学":{reading:"がく",meaning:"étude ; apprendre"},"食べる":{reading:"たべる",meaning:"manger"},"友達":{reading:"ともだち",meaning:"ami"},"大きい":{reading:"おおきい",meaning:"grand"},"新しい":{reading:"あたらしい",meaning:"nouveau"},"時間":{reading:"じかん",meaning:"temps ; heure"},"手伝って":{reading:"てつだって",meaning:"aider ; donner un coup de main"},"手伝う":{reading:"てつだう",meaning:"aider ; donner un coup de main"}};
const WORD_KEY="japaneseStudyVocabulary";
let showGrammarFurigana=localStorage.getItem("jp-show-grammar-furigana")==="true";
function grammarEsc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function readWordbook(){try{return JSON.parse(localStorage.getItem(WORD_KEY)||"[]")}catch{return[]}}
function addGrammarWord(word){
 word=String(word||"").trim();if(!word)return;const known=vocabDictionary[word]||{},words=readWordbook();
 if(words.some(x=>x.word===word)){const b=$("grammar-word-feedback");if(b)b.textContent=word+" est déjà dans ta liste.";return}
 words.push({word,reading:known.reading||"",meaning:known.meaning||"À compléter",date:new Date().toISOString()});localStorage.setItem(WORD_KEY,JSON.stringify(words));
 const b=$("grammar-word-feedback");if(b)b.textContent=word+" ajouté à ta liste de vocabulaire.";
}
function grammarWordHtml(word,known){
 const reading=known?.reading||"";
 if(!showGrammarFurigana||!reading||!/[\u3400-\u9fff\uf900-\ufaff]/.test(word))return grammarEsc(word);
 const trailing=(word.match(/[ぁ-ゖー]+$/)||[""])[0];
 let kanjiPart=word,readingPart=reading;
 if(trailing&&reading.endsWith(trailing)&&word.length>trailing.length){kanjiPart=word.slice(0,-trailing.length);readingPart=reading.slice(0,-trailing.length);}
 if(!/[\u3400-\u9fff\uf900-\ufaff]/.test(kanjiPart)||!readingPart)return grammarEsc(word);
 return "<ruby>"+grammarEsc(kanjiPart)+"<rt>"+grammarEsc(readingPart)+"</rt></ruby>"+grammarEsc(trailing);
}
function annotateGrammarJapanese(value){
 const keys=Object.keys(vocabDictionary).filter(w=>w&&/[\u3400-\u9fff\uf900-\ufaff]/.test(w)&&value.includes(w)).sort((a,b)=>b.length-a.length);
 if(!keys.length)return grammarEsc(value);
 let parts=[{text:value,word:false}];
 for(const word of keys){const next=[];for(const part of parts){if(part.word||!part.text.includes(word)){next.push(part);continue}const chunks=part.text.split(word);chunks.forEach((chunk,i)=>{if(chunk)next.push({text:chunk,word:false});if(i<chunks.length-1)next.push({text:word,word:true})})}parts=next}
 return parts.map(p=>{if(!p.word)return grammarEsc(p.text);const known=vocabDictionary[p.text]||{};return '<span class="grammar-vocab-word" role="button" tabindex="0" data-word="'+grammarEsc(p.text)+'" title="Ajouter à ma liste">'+grammarWordHtml(p.text,known)+'</span>'}).join("");
}
function hasKanji(value){return Array.from(value).some(ch=>{const c=ch.codePointAt(0);return c>=0x3400&&c<=0x9fff})}
function annotateKanjiHover(value){
 const keys=Object.keys(vocabDictionary).filter(w=>w&&hasKanji(w)&&value.includes(w)&&vocabDictionary[w].reading).sort((a,b)=>b.length-a.length);
 if(!keys.length)return grammarEsc(value);
 let parts=[{text:value,word:false}];
 for(const word of keys){const next=[];for(const part of parts){if(part.word||!part.text.includes(word)){next.push(part);continue}const chunks=part.text.split(word);chunks.forEach((chunk,i)=>{if(chunk)next.push({text:chunk,word:false});if(i<chunks.length-1)next.push({text:word,word:true})})}parts=next}
 return parts.map(p=>{
  if(!p.word)return grammarEsc(p.text);
  const known=vocabDictionary[p.text]||{},reading=known.reading||"";
  const trailing=(p.text.match(/[ぁ-ゖー]+$/)||[""])[0];
  let kanjiPart=p.text,readingPart=reading;
  if(trailing&&reading.endsWith(trailing)&&p.text.length>trailing.length){kanjiPart=p.text.slice(0,-trailing.length);readingPart=reading.slice(0,-trailing.length)}
  const ruby=readingPart?'<ruby>'+grammarEsc(kanjiPart)+'<rt>'+grammarEsc(readingPart)+'</rt></ruby>'+grammarEsc(trailing):grammarEsc(p.text);
  return '<span class="grammar-vocab-word kanji-hover-word" role="button" tabindex="0" data-word="'+grammarEsc(p.text)+'" title="Survoler pour afficher la lecture ; cliquer pour ajouter">'+ruby+'</span>';
 }).join("");
}
function attachGrammarWordActions(root){root.querySelectorAll(".grammar-vocab-word").forEach(el=>{const add=()=>addGrammarWord(el.dataset.word);el.addEventListener("click",e=>{e.stopPropagation();add()});el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();add()}})})}
const labels={kana:"Hiragana & Katakana",vocab:"Vocabulaire",kanji:"Kanji",grammar:"Grammaire"};
let mode=null,questions=[],index=0,score=0,answered=false;
const $=id=>document.getElementById(id);
const read=()=>{try{return JSON.parse(localStorage.getItem("jp-study-progress"))||{sessions:0,correct:0,total:0,streak:0,lastDay:null}}catch{return{sessions:0,correct:0,total:0,streak:0,lastDay:null}}};
function save(p){localStorage.setItem("jp-study-progress",JSON.stringify(p));renderStats()}
function renderStats(){const p=read();$("sessions").textContent=p.sessions;$("accuracy").textContent=p.total?Math.round(p.correct/p.total*100)+"%":"—";$("streak").innerHTML=p.streak+' <i>jours</i>'}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
const GRAMMAR_PROGRESS_KEY="jp-grammar-mastery-v1";
const MASTERY_TARGET=3;
function readGrammarProgress(){try{return JSON.parse(localStorage.getItem(GRAMMAR_PROGRESS_KEY))||{}}catch{return{}}}
function writeGrammarProgress(progress){localStorage.setItem(GRAMMAR_PROGRESS_KEY,JSON.stringify(progress))}
function grammarId(q){return q.level+"::"+q.q}
function grammarStatus(){const p=readGrammarProgress();return{mastered:grammarBank.filter(q=>(p[grammarId(q)]?.streak||0)>=MASTERY_TARGET).length,total:grammarBank.length}}
function start(key){
 mode=key;index=0;score=0;answered=false;
 if(key==="grammar"){
  const progress=readGrammarProgress();
  const remaining=grammarBank.filter(q=>(progress[grammarId(q)]?.streak||0)<MASTERY_TARGET);
  questions=shuffle(remaining).slice(0,10).map(q=>[q.q,q.choices[q.a],...q.choices.filter((_,i)=>i!==q.a),q.level]);
  if(!questions.length){
   const status=grammarStatus();
   $("quiz-heading").textContent=labels[key];
   $("quiz-panel").innerHTML='<div class="quiz-empty"><span>🎉</span><h2>Grammaire maîtrisée !</h2><p>Tu as maîtrisé les '+status.total+' questions de la banque (3 bonnes réponses consécutives par question).</p><button class="next-btn" id="reset-grammar">Réinitialiser ma progression</button></div>';
   $("reset-grammar").addEventListener("click",()=>{localStorage.removeItem(GRAMMAR_PROGRESS_KEY);start("grammar")});
   $("quiz-panel").scrollIntoView({behavior:"smooth",block:"center"});return;
  }
 }else{questions=shuffle(decks[key]).slice(0,10).map(row=>(key==="kanji"||key==="vocab")?[row[0],...row.slice(1).map(choice=>choice.includes(" · ")?choice.slice(choice.lastIndexOf(" · ")+3):choice)]:row)}
 $("quiz-heading").textContent=labels[key];renderQuestion();$("quiz-panel").scrollIntoView({behavior:"smooth",block:"center"})
}
const ruleStyle=document.createElement("style");
ruleStyle.textContent=".grammar-rule-card{margin:18px 0;padding:0;background:#f0efe7;border:1px solid #dcd9ce;border-left:3px solid #62796a;text-align:left}.grammar-rule-card summary{padding:13px 16px;cursor:pointer;font-size:11px;font-weight:700;letter-spacing:.06em;color:#62796a}.grammar-rule-content{padding:0 18px 16px}.grammar-rule-card .rule-formula{display:inline-block;padding:8px 11px;background:#fffdf8;font-family:serif;font-size:15px;margin:0 0 8px}.grammar-rule-card p{font-size:12px;line-height:1.7;color:#56574f;margin:6px 0}.grammar-rule-card .rule-example{padding-top:8px;border-top:1px solid #dcd9ce;font-size:14px;line-height:1.7}.grammar-rule-card .rule-example span{font-size:11px;color:#77766e}";
ruleStyle.textContent += ".grammar-vocab-tools{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:12px 0}.grammar-vocab-toggle,.grammar-vocab-add{border:1px solid #d6d2c7;background:#fffdf8;color:#292a26;padding:9px 12px;font:inherit;font-size:12px;cursor:pointer}.grammar-vocab-toggle[aria-pressed=true]{background:#e5ebe3;border-color:#62796a}.grammar-vocab-word{border-bottom:1px dashed #9b6655;cursor:pointer}.grammar-vocab-word:hover{background:#e7e9df}.grammar-vocab-word ruby{ruby-position:over}.grammar-vocab-word rt{font-size:.52em;color:#9b6655}.grammar-word-feedback{font-size:11px;color:#62796a;margin:0";
ruleStyle.textContent+=".kanji-hover-word{cursor:help;border-bottom:1px dotted #9b6655}.kanji-hover-word ruby rt{visibility:hidden!important;opacity:0!important;transition:opacity .12s}.kanji-hover-word:hover ruby rt{visibility:visible!important;opacity:1!important}.kanji-hover-word ruby{ruby-position:over}";
document.head.appendChild(ruleStyle);
function renderQuestion(){
 const q=questions[index];if(!q._displayOptions)q._displayOptions=shuffle(q.slice(1,5));const options=q._displayOptions,level=mode==="grammar"?q[5]:null,lesson=mode==="grammar"?grammarRules[q[0]]:null,progress=mode==="grammar"?readGrammarProgress():{},meta=mode==="grammar"?grammarBank.find(x=>x.q===q[0]&&x.level===level):null,status=mode==="grammar"?grammarStatus():null;
 const streak=meta?(progress[grammarId(meta)]?.streak||0):0;
 $("quiz-panel").innerHTML='<div class="quiz-top"><span>QUESTION '+(index+1)+' / '+questions.length+(level?' · '+level:'')+'</span><span>'+score+' bonne(s) réponse(s)'+(status?' · '+status.mastered+'/'+status.total+' maîtrisées':'')+'</span></div><div class="question">'+annotateKanjiHover(q[0])+'</div>'+(lesson?'<details class="grammar-rule-card"><summary>Voir la règle de grammaire</summary><div class="grammar-rule-content"><h3>'+lesson.title+'</h3><div class="rule-formula">'+lesson.form+'</div><p>'+lesson.rule+'</p><div class="rule-example"><strong>'+lesson.example+'</strong><br><span>'+lesson.translation+'</span></div></div></details>':'')+'<div class="answers">'+options.map(o=>'<button class="answer" data-answer="'+encodeURIComponent(o)+'">'+annotateKanjiHover(o)+'</button>').join("")+'</div><div class="grammar-vocab-tools"><button type="button" class="grammar-vocab-toggle" id="toggle-furigana" aria-pressed="'+showGrammarFurigana+'">'+(showGrammarFurigana?'Masquer les furiganas':'Afficher les furiganas')+'</button><button type="button" class="grammar-vocab-add" id="add-selected-grammar-word">＋ Ajouter le mot sélectionné</button></div><p class="grammar-word-feedback" id="grammar-word-feedback">Clique sur un mot souligné pour l’ajouter à ton carnet.</p><p class="feedback" id="feedback"></p><button class="next-btn" id="next" disabled>'+(index===questions.length-1?'Voir le résultat':'Question suivante →')+'</button>';
 document.querySelectorAll(".answer").forEach(button=>button.addEventListener("click",()=>choose(decodeURIComponent(button.dataset.answer),q[1])));
 $("next").addEventListener("click",next);
 attachGrammarWordActions($("quiz-panel"));
 $("toggle-furigana").addEventListener("click",()=>{showGrammarFurigana=!showGrammarFurigana;localStorage.setItem("jp-show-grammar-furigana",String(showGrammarFurigana));renderQuestion()});
 $("add-selected-grammar-word").addEventListener("click",()=>{const selected=window.getSelection()?.toString().trim();if(!selected){$("grammar-word-feedback").textContent="Sélectionne un mot japonais dans la question ou les réponses.";return}addGrammarWord(selected)});
 
}
function choose(value,correct){
 if(answered)return;answered=true;const ok=value===correct;if(ok)score++;
 const q=questions[index];
 if(mode==="grammar"){
  const level=q[5],meta=grammarBank.find(x=>x.q===q[0]&&x.level===level),progress=readGrammarProgress(),id=grammarId(meta),entry=progress[id]||{streak:0,attempts:0};
  entry.attempts++;entry.streak=ok?entry.streak+1:0;entry.mastered=entry.streak>=MASTERY_TARGET;progress[id]=entry;writeGrammarProgress(progress);
 }
 document.querySelectorAll(".answer").forEach(b=>{b.disabled=true;const v=decodeURIComponent(b.dataset.answer);if(v===correct)b.classList.add("correct");else if(v===value)b.classList.add("wrong")});
 const meta=mode==="grammar"?grammarBank.find(x=>x.q===q[0]&&x.level===q[5]):null;
 const entry=meta?readGrammarProgress()[grammarId(meta)]:null;
 $("feedback").textContent=(ok?"正解 ! Bonne réponse.":"答え : "+correct)+(entry?" · Maîtrise : "+entry.streak+"/"+MASTERY_TARGET+(entry.mastered?" · Acquise !":""):"");
 $("next").disabled=false;
}
function next(){
 if(!answered)return;
 if(index<questions.length-1){index++;answered=false;renderQuestion();return}
 const p=read(),today=new Date().toISOString().slice(0,10);p.sessions++;p.correct+=score;p.total+=questions.length;if(p.lastDay!==today){const yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);p.streak=p.lastDay===yesterday?p.streak+1:1;p.lastDay=today}save(p);
 if(mode==="grammar"){
  const status=grammarStatus(),remaining=grammarBank.length-status.mastered;
  $("quiz-panel").innerHTML='<div class="quiz-empty"><span>お疲れさま！</span><h2>'+score+' / '+questions.length+'</h2><p>'+status.mastered+' / '+status.total+' questions maîtrisées · '+remaining+' à revoir.</p><p>Une question est considérée comme maîtrisée après '+MASTERY_TARGET+' bonnes réponses consécutives. Une erreur remet son compteur à zéro.</p><button class="next-btn" id="again">'+(remaining?'Continuer avec de nouvelles questions':'Voir ma progression')+'</button></div>';
  $("again").addEventListener("click",()=>start(mode));return;
 }
 $("quiz-panel").innerHTML='<div class="quiz-empty"><span>お疲れさま！</span><h2>'+score+' / '+questions.length+'</h2><p>Bien joué ! Chaque révision compte.</p><button class="next-btn" id="again">Recommencer</button></div>'; $("again").addEventListener("click",()=>start(mode))
}
document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>start(b.dataset.mode)));
renderStats();