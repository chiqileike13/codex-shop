(()=>{
const languages=['en','es','zh','de','fr','pt'];
const table="series|Camera series|Serie de cámaras|摄像头系列|Kameraserie|Gamme de caméras|Linha de câmeras\nskip|Skip to models ↓|Ver modelos ↓|直达型号 ↓|Zu den Modellen ↓|Voir les modèles ↓|Ver modelos ↓\nconcept|3D illustration · Internal layout is schematic|Vista 3D · Interior esquemático|三维示意 · 内部布局仅供参考|3D-Ansicht · Aufbau schematisch|Vue 3D · Intérieur schématique|Vista 3D · Interior ilustrativo\nrange|Models|Modelos|全部型号|Modelle|Modèles|Modelos\ndetails|View camera|Ver cámara|查看商品|Zur Kamera|Voir la caméra|Ver câmera\namazon|View on Amazon|Ver en Amazon|前往亚马逊|Bei Amazon|Voir sur Amazon|Ver na Amazon\noverview|Overview|Inicio|概览|Übersicht|Aperçu|Início\nclose|Lens|Lente|镜头|Optik|Objectif|Lente\ninside|Inside|Interior|拆解|Aufbau|Intérieur|Interior\nassembly|Assembly|Montaje|组装|Montage|Montage|Montagem\nscene|In use|En uso|应用|Einsatz|Usage|Em uso\nchoose|Find your camera.|Elige tu cámara.|选择你的摄像头|Kamera finden.|Trouvez votre caméra.|Escolha sua câmera.\nall|All|Todas|全部|Alle|Toutes|Todas\noutdoor|Outdoor|Exterior|室外|Außen|Extérieur|Exterior\nindoor|Indoor|Interior|室内|Innen|Intérieur|Interior\nsolar|Solar power|Energía solar|太阳能供电|Solarstrom|Énergie solaire|Energia solar\ndual|Dual lens|Doble lente|双镜头|Zwei Objektive|Double objectif|Lente dupla\nsingle|Single lens|Una lente|单镜头|Ein Objektiv|Objectif unique|Lente única\ntrack|Auto tracking|Seguimiento|自动追踪|Verfolgung|Suivi auto|Rastreamento\ntalk|Two-way audio|Audio bidireccional|双向语音|Gegensprechen|Audio bidirectionnel|Áudio bidirecional\ncore|Inside the camera.|Por dentro.|内部构造|Innenansicht.|Sous le boîtier.|Por dentro.\nremote|Beyond the outlet.|Lejos del enchufe.|远离插座也能看护|Ohne Steckdose.|Loin des prises.|Longe da tomada.\nroom|At home.|En casa.|家中看护|Zu Hause.|À la maison.|Em casa.\noutside|At the door.|En la entrada.|守护家门|An der Tür.|À l’entrée.|Na entrada.\ndualStory|Two lenses share one housing. Look closer at the lighting around each lens.|Dos lentes en una carcasa. Observa la iluminación de cada lente.|同一机身容纳两组镜头，近看镜头周围的补光布局。|Zwei Objektive in einem Gehäuse. Entdecken Sie die Beleuchtung.|Deux objectifs sous un même boîtier. Observez leur éclairage.|Duas lentes em uma estrutura. Observe a iluminação.\nsingleStory|A closer look at the glass and the lights around the lens.|Mira de cerca el cristal y las luces.|近看镜片和镜头周围的灯组。|Glas und Beleuchtung im Detail.|Le verre et les éclairages en détail.|Veja a lente e as luzes de perto.\nparts|Housing · Processor · Sensor · LEDs · Lens · Card slot|Carcasa · Chip · Sensor · LED · Lente · Ranura|外壳 · 芯片 · 传感器 · 灯组 · 镜头 · 卡槽|Gehäuse · Chip · Sensor · LED · Optik · Kartenfach|Boîtier · Puce · Capteur · LED · Objectif · Lecteur|Carcaça · Chip · Sensor · LED · Lente · Cartão\npartsLite|Housing · Processor · Sensor · LEDs · Lens|Carcasa · Chip · Sensor · LED · Lente|外壳 · 芯片 · 传感器 · 灯组 · 镜头|Gehäuse · Chip · Sensor · LED · Optik|Boîtier · Puce · Capteur · LED · Objectif|Carcaça · Chip · Sensor · LED · Lente\ntrackStory|The moving camera head follows activity across the frame.|El cabezal sigue el movimiento en la escena.|云台转动，跟随画面中的移动目标。|Der Kamerakopf folgt der Bewegung.|La tête suit les mouvements.|A câmera acompanha o movimento.\ntalkStory|Listen and speak through the camera from your phone.|Escucha y habla desde tu móvil.|通过手机查看画面，与现场双向通话。|Über das Handy hören und sprechen.|Écoutez et parlez depuis votre téléphone.|Ouça e fale pelo celular.\nsolarStory|Position the panel in sunlight to charge the camera.|Coloca el panel al sol para cargar la cámara.|将太阳能板朝向阳光，为摄像头补充电量。|Das Panel in der Sonne lädt die Kamera.|Orientez le panneau vers le soleil.|Posicione o painel ao sol para carregar.\noutdoorStory|Check the entrance, driveway or garden from your phone.|Vigila la entrada o el jardín desde tu móvil.|在手机上查看门口、车道或花园。|Eingang und Garten am Handy sehen.|Surveillez l’entrée ou le jardin sur mobile.|Veja a entrada ou o jardim pelo celular.\nsolarStory2|Check sunlight and network coverage at the installation point.|Comprueba la luz y la cobertura de red.|安装前检查日照和网络覆盖。|Sonne und Netz am Standort prüfen.|Vérifiez le soleil et le réseau.|Confira o sol e a rede.\nindoorStory|Check in on a room while you are away.|Mira tu hogar cuando estés fuera.|出门在外，也能查看家中情况。|Unterwegs zu Hause nachsehen.|Gardez un œil sur la maison.|Veja sua casa mesmo longe.\ntour|Explore in 3D|Explorar en 3D|三维拆解|3D erkunden|Explorer en 3D|Explorar em 3D\nshop|Shop|Comprar|购买|Kaufen|Acheter|Comprar\nsold|Sold out|Agotado|已售罄|Ausverkauft|Épuisé|Esgotado\nwatch|Watch demo|Ver demo|观看演示|Demo ansehen|Voir la démo|Ver vídeo\nreal|Two views. One phone.|Dos vistas. Un móvil.|双画面，一屏看。|Zwei Ansichten. Ein Handy.|Deux vues. Un écran.|Duas vistas. Uma tela.\napp|See the K10Q up close, then watch both views in O-KAM Pro. 10 seconds, no sound.|Mira la K10Q y las dos vistas en O-KAM Pro. 10 s sin sonido.|近看 K10Q 机身与 O-KAM Pro 双画面。10 秒静音演示。|K10Q und beide Ansichten in O-KAM Pro. 10 Sekunden ohne Ton.|La K10Q et les deux vues dans O-KAM Pro. 10 s sans son.|K10Q e duas vistas no O-KAM Pro. 10 s sem som.\nfinder|Camera finder|Guía|场景选机|Kamerawahl|Guide|Guia\ncompare|Compare|Comparar|对比|Vergleich|Comparer|Comparar\ncart|Cart|Cesta|购物车|Warenkorb|Panier|Carrinho\nCamera finder|Camera finder|Guía|场景选机|Kamerawahl|Guide|Guia\nWhere do you need a camera?|Where do you need a camera?|¿Dónde necesitas una cámara?|准备安装在哪里？|Wo soll die Kamera hin?|Où installer la caméra ?|Onde instalar a câmera?\nChoose a space to see a matching model.|Choose a space to see a matching model.|Selecciona una zona para ver la cámara.|选择场景，查看推荐机型。|Bereich für Empfehlung wählen.|Sélectionnez un lieu.|Selecione o ambiente.\nDay|Day|Día|白天|Tag|Jour|Dia\nDusk|Dusk|Atardecer|傍晚|Abend|Soir|Anoitecer\nDriveway|Driveway|Garaje|车道|Einfahrt|Allée|Garagem\nGarden|Garden|Jardín|花园|Garten|Jardin|Jardim\nFront door|Front door|Entrada|门口|Haustür|Entrée|Entrada\nLiving room|Living room|Sala|客厅|Wohnzimmer|Salon|Sala\nCompare cameras.|Compare cameras.|Compara cámaras.|对比店内机型|Kameras vergleichen.|Comparer les caméras.|Comparar câmeras.\nNeed a hand?|Need a hand?|¿Necesitas ayuda?|需要帮助？|Fragen?|Besoin d’aide ?|Precisa de ajuda?\nContact support|Contact support|Soporte|联系客服|Kontakt|Assistance|Suporte\nContact us|Contact us|Contacto|联系我们|Kontakt|Contact|Contato\nPlacement|Placement|Ubicación|安装|Ort|Lieu|Local\nFeatures|Features|Funciones|功能|Funktionen|Fonctions|Recursos\nView|View|Visión|画面|Ansicht|Vue|Visão\nView model|View model|Ver modelo|查看型号|Zum Modell|Voir le modèle|Ver modelo\nAll models|All models|Ver modelos|全部型号|Alle Modelle|Tous les modèles|Todos os modelos\nSide by side|Side by side|Comparativa|店内机型|Vergleich|Comparatif|Comparação\nAsk about availability|Ask about availability|Consultar disponibilidad|咨询到货|Verfügbarkeit anfragen|Demander la disponibilité|Consultar disponibilidade\nFull product details|Full product details|Detalles completos|完整商品信息|Produktdetails|Fiche complète|Detalhes completos\nView original product photos|View original product photos|Fotos originales|查看商品原图|Originalfotos|Photos originales|Fotos originais\nAdd to cart|Add to cart|Añadir a la cesta|加入购物车|In den Warenkorb|Ajouter au panier|Adicionar ao carrinho\nQuantity|Quantity|Cantidad|数量|Menge|Quantité|Quantidade\nYour cart|Your cart|Tu cesta|购物车|Warenkorb|Votre panier|Carrinho\nYour cart is empty.|Your cart is empty.|Tu cesta está vacía.|购物车为空。|Ihr Warenkorb ist leer.|Votre panier est vide.|Seu carrinho está vazio.\nCheckout|Checkout|Pagar|结账|Zur Kasse|Paiement|Pagar\nBrowse cameras|Browse cameras|Ver cámaras|查看摄像头|Kameras ansehen|Voir les caméras|Ver câmeras\nRemove|Remove|Eliminar|移除|Entfernen|Retirer|Remover\nUpdate cart|Update cart|Actualizar|更新购物车|Aktualisieren|Actualiser|Atualizar\nEstimated total|Estimated total|Total estimado|预计总计|Gesamtsumme|Total estimé|Total estimado\nDrag to change the light. AI-generated illustration, not camera footage.|Drag to change the light. AI-generated illustration, not camera footage.|Desliza para cambiar la luz. Ilustración con IA, no es una grabación.|拖动切换光线。AI 场景示意，非摄像头实拍。|Ziehen zum Lichtwechsel. KI-Illustration, keine Kameraaufnahme.|Faites glisser pour changer la lumière. Illustration IA, pas une capture.|Arraste para mudar a luz. Ilustração IA, não é uma gravação.".split('\n').map(line=>line.split('|'));
const dict=new Map(table.map(([key,...t])=>[key,t]));
const countryMap={es:'ES MX AR CL CO UY PY PE VE BO CR DO CU EC GT HN NI PA SV PR GQ',de:'DE AT LI',zh:'CN TW HK MO',pt:'PT BR AO MZ CV',fr:'FR MC SN CI CM GA ML BF NE BJ TG CD',en:'US GB IE AU NZ IN PH NG ZA KE GH JM'};
const selector=document.querySelector('#uiLang'),form=document.getElementById('marketForm'),input=form?.querySelector('[name=language_code]');
const key='anbiux-lang-5',short=x=>(x||'').toLowerCase().split('-')[0],supported=x=>languages.includes(short(x));
let mode='auto',lang='en',detected='',previous=new WeakMap(),revision=0;
try{mode=localStorage.getItem(key)||'auto'}catch{}
if(!languages.includes(mode))mode='auto';
function resolve(country,preferred){
 const c=(country||'').toUpperCase();
 if(['CA','CH','BE','LU','SG'].includes(c))return supported(navigator.language)?short(navigator.language):'en';
 return Object.keys(countryMap).find(k=>countryMap[k].split(' ').includes(c))||(supported(preferred)?short(preferred):supported(navigator.language)?short(navigator.language):'en')
}
window.anbText=k=>dict.get(k)?.[languages.indexOf(lang)]||k;
function paint(language){
 lang=language;document.documentElement.lang=lang;
 selector.value=mode;
 selector.options[0].textContent='◎ Auto · '+lang.toUpperCase();
 const index=languages.indexOf(lang);
 const strings=table.filter(r=>r[1].length>3).sort((a,b)=>b[1].length-a[1].length);
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let node;
 while(node=walker.nextNode()){
   if(!node.textContent.trim()||node.parentElement.closest('script,style,[data-t],.narrative,.market,select,details h2,.detail details p,footer strong,.shopify-policy__body'))continue;
   if(!previous.has(node))previous.set(node,node.nodeValue);
   const src=previous.get(node);
   const row=strings.find(r=>src.trim()===r[1]||src.replace(/^[0-9\s·/]+|[\s↗↓↑]+$/g,'')===r[1]);
   if(row)node.nodeValue=src.replace(row[1],row[index+1]);
   else if(src.includes('Sold out')&&src.length<65)node.nodeValue=src.replace('Sold out',window.anbText('sold'))
 }
 document.querySelectorAll('[data-t]').forEach(b=>b.textContent=window.anbText(b.dataset.t));
 document.querySelectorAll('.match p').forEach((b,i)=>{b.dataset.original ||= b.textContent;if(lang!=='en')b.textContent=window.anbText(['trackStory','outdoorStory','talkStory','outdoorStory'][i]);else b.textContent=b.dataset.original});
 window.dispatchEvent(new Event('anbiux-language'))
}
function apply(code,manual=false){
 paint(code);
 if(!input||window.Shopify?.designMode||location.protocol==='file:')return;
 const available=input.dataset.available.trim().split(/\s+/),match=available.find(x=>short(x)===code);
 if(!match||match===input.value)return;
 try{
  const guard='anbiux-locale-attempt';
  if(!manual&&sessionStorage.getItem(guard)===match)return;
  sessionStorage.setItem(guard,match);
 }catch{if(!manual)return}
 input.value=match;form.requestSubmit()
}
async function auto(){
 const token=++revision;
 let country=input?.dataset.country||'',best='';
 const mock=location.protocol==='file:'?new URLSearchParams(location.search).get('region'):null;
 if(mock)country=mock;
 else if(location.protocol!=='file:'&&!window.Shopify?.designMode){
  try{
   const base=window.Shopify?.routes?.root||'/';
   const res=await fetch(base+'browsing_context_suggestions.json?country[enabled]=true&language[enabled]=true',{signal:AbortSignal.timeout(3600),credentials:'same-origin'});
   const data=await res.json();country=data.detected_values?.country?.handle||data.suggestions?.[0]?.parts?.country?.handle||country;
   best=data.suggestions?.[0]?.parts?.language?.handle;
  }catch{}
 }
 if(mode==='auto'&&revision===token)apply(resolve(country,best))
}
selector.onchange=()=>{mode=selector.value;revision++;try{localStorage.setItem(key,mode)}catch{}if(mode==='auto')auto();else apply(mode,true)};
paint(mode==='auto'?resolve(input?.dataset.country,document.documentElement.lang):mode);
if(mode==='auto')auto();else apply(mode);
document.addEventListener('shopify:section:load',()=>paint(lang));
addEventListener('hashchange',()=>setTimeout(()=>paint(lang),50))
})();
