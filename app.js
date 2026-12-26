function showGuide(){const b=document.getElementById('book');b.showModal();b.scrollTop=0}
const $=id=>document.getElementById(id),names='童趣鯉魚 海洋繪本 卡通怪獸 童話糖果 彩虹拼貼 療癒極簡 立體派 野獸派 印象派 普普藝術 點描技法 超現實主義 抽象表現主義 新藝術 包浩斯 台灣花布 青花瓷 水墨風 竹山竹藝 馬賽克彩玻璃'.split(' '),tails='布藝 再生塑膠 不織布藝 再生塑膠 鏤空竹雕 原竹雕刻 竹雕 布藝 再生塑膠 再生塑膠 布藝 再生塑膠 布藝 竹雕 竹雕 布藝 再生塑膠 布藝 竹雕 再生塑膠'.split(' '),halls=['西方美術史','中國美術史','材質工藝','自由創作靈感'],num=i=>String(i+1).padStart(2,0),hall=i=>halls[data[i]?.room??3],img=(i,j=0)=>'<img loading="lazy" src="'+i+'-'+j+'.webp" alt="'+names[i]+'">',btn=(t,f,h='')=>'<button class="'+h+'" onclick="'+f+'">'+t+'</button>',opts=(arr,k)=>arr.map((t,i)=>'<option value="'+i+'" '+(i===k?'selected':'')+'>'+t+'</option>').join(''),tile=i=>btn(img(i)+num(i)+'　'+names[i]+'<small>'+hall(i)+' ・ '+tails[i]+'</small>',"go("+i+")",'tile')
let views=[],data=[],stop=()=>{},more=i=>'<h2>'+hall(i)+' · '+names[i]+'</h2><p>觀察瓶身和'+tails[i]+'尾巴，哪個細節讓你感覺牠在游動？</p>'+img(i,1),extra=()=>{},studio=()=>{}
function go(p){location.hash='p'+p}
function stage(i,id='v',mat=tails[i],texture){
let box=$(id);box.innerHTML='<small>AI 設計示意　／　拖曳或按方向鍵旋轉</small><div class="stage"></div><div class="row"></div><div class="info">點一下魚尾、瓶口或彩繪，看看材料。</div>'
let area=box.querySelector('.stage'),row=box.querySelector('.row'),info=box.querySelector('.info'),v
try{v=viewer(area,i,mat,texture);views.push(v)}catch(e){info.textContent='3D 無法使用，以下為靜態多角度示意';area.innerHTML=img(i);['正面','背面','瓶口','尾部','上方'].forEach((t,j)=>row.append(Object.assign(document.createElement('button'),{textContent:t,onclick:()=>area.innerHTML=img(i,j)})));return}
area.addEventListener('part',e=>info.textContent=e.detail==='尾蓋'?'尾蓋包住瓶底，中央接座連到尾鰭。':e.detail==='魚尾'?mat+'尾巴，看看邊緣的厚度和放射線。':data[i].room===2&&e.detail!=='瓶口'?data[i].history:e.detail==='彩繪'?'無毒外部彩繪。'+(data[i]?.fish.paint||names[i]):'原瓶厚口保留，裡面中空，底端封閉。')
Object.entries({'正面':[0,0],'背面':[Math.PI,0],'左・瓶口':[1.571,0],'右・尾部':[-1.571,0],'上方':[0,1.57],'＋':1.18,'－':.84,'重置':[.48,-.09],'自轉':'轉','暫停旋轉':'停'}).forEach(([t,u])=>row.append(Object.assign(document.createElement('button'),{textContent:t,onclick:()=>v.control(u)})))
return v}
const capNames=['透明原底','彩花圓蓋','鏤空竹雕','縫線拼布','透光 PET','琉璃鑲嵌']
// Tail cap picker, shared by the exhibit pages and the studio.
function capPanel(){return `<details id="caps" class="fold" open style="background:#effaf6;color:#143849;padding:10px;border-radius:16px;margin-top:8px">
<summary>尾部收尾配件</summary><div class="row"><button id="turnTail">斜看尾蓋</button></div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:5px">${capNames.map((n,k)=>'<button id="cap'+k+'" style="font-size:14px;padding:5px;line-height:1.4;border-radius:12px"><img alt="" style="display:block;margin:0 auto 4px;width:60px;height:60px;border-radius:50%">'+n+'</button>').join('')}</div>
<small id="capHint" role="status"></small></details>`}
// Phones start with secondary panels closed so the main task stays near the top.
function foldOnPhone(...selectors){if(matchMedia('(max-width:719px)').matches)selectors.forEach(q=>{const el=document.querySelector(q);if(el)el.open=false})}
function bindCaps(getView,getCap,setCap,note,fallback){
 function update(){
  const view=getView(),cap=getCap()
  capNames.forEach((n,k)=>$('cap'+k).setAttribute('aria-pressed',String(k===cap)))
  $('capHint').textContent=view?'已選 '+capNames[cap]+'。'+note:fallback
  view?.fitting(cap)
 }
 capNames.forEach((n,k)=>{
  const el=$('cap'+k),key='cap'+k+'.webp'
  el.firstChild.src=typeof files==='undefined'?key:files[key]
  el.onclick=()=>{setCap(k);update()}
 })
 $('turnTail').onclick=()=>{const view=getView();view?.control([-1.02,-.12]);view?.control(1.4)}
 return update
}
history.scrollRestoration='manual'
let leaving=null,page='',hallState=null,hallLimit=12,exhibitCap=0
const isExhibit=p=>p!==''&&!!names[Number(p)],isHall=p=>p.startsWith('hall')||p==='time'
function trackPage(next){
 if(isHall(page)&&$('cards'))hallState={p:page,limit:hallLimit,scroll:scrollY,...Object.fromEntries(['room','era','kind','tail','q'].map(k=>[k,$(k).value]))}
 if(!isExhibit(next)&&hallState?.p!==next)hallState=null
 page=next
}
function backToHall(room){go(hallState?.p??'hall'+room)}
function tryStyle(i){go('studio'+i+(exhibitCap?'c'+exhibitCap:''))}
function route(){
leaving?.();leaving=null;trackPage(location.hash.slice(2))
stop();views.forEach(v=>v.dispose());views=[];scrollTo(0,0);let p=location.hash.slice(2),i=Number(p),a=$('app')
const today=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)%names.length
if(!p)a.innerHTML='<section class="pair hero"><div><p>鯉魚國小　✦　Glass Fish Art Journey</p><h1>一個玻璃瓶，<br><em>八十三種</em>看世界的方法</h1><p>從魚嘴望進去，轉到魚尾。<br>看看藝術家眼中的世界，再畫出你的故事。</p>'+btn('進入展館　→',"go(\'hall\')",'hot')+' '+btn('我的創作',"go(\'studio\')")+'</div><button class="case" onclick="go('+today+')">✧　今日展品　／　'+num(today)+'　'+names[today]+img(today)+'<small>AI 設計示意　·　點我轉一轉 ↗</small></button></section><h2>選一座展廳開始探索</h2><div class="grid">'+halls.map((h,j)=>btn(img([33,44,72,2][j])+h+'　'+[30,20,25,8][j]+' 件 →',"go(\'hall"+j+"\')",'case')).join('')+'</div>'
else if(p.startsWith('hall')||p==='time')browse(p)
else if(p==='mix')mix()
else if(names[i]){a.innerHTML='<div class="pair"><section class="case sticky"><h2>'+num(i)+'　'+names[i]+'</h2><div id="v"></div>'+capPanel()+'<div class="row" style="color:#123750">'+btn('← 上一件','go('+neighbor(i,-1)+')')+btn('下一件 →','go('+neighbor(i,1)+')')+(data[i].room===2?btn('混搭實驗室',"go('mix')",'hot'):btn('試畫這款',"tryStyle("+i+")",'hot'))+btn('回展廳',"backToHall("+data[i].room+")")+'</div>'+pdfPanel()+'</section><article class="card">'+more(i)+'</article></div>';exhibitCap=0;foldOnPhone('.printbox');let displayed=stage(i);bindCaps(()=>displayed,()=>exhibitCap,k=>exhibitCap=k,'展品原貌是透明原底，換一款比比看。','目前無法預覽 3D 尾蓋。')();bindPDF(()=>({view:displayed,i}));extra(i)}
else studio(p)}
let artLoaded=false;mastersReady.then(()=>artLoaded=true)
const artFree=()=>/^(#p?(hall\d*|time)?)?$/.test(location.hash)
onhashchange=()=>artLoaded||artFree()?route():mastersReady.then(route);
let offline,utter
const speech=window.speechSynthesis,tw=()=>speech?.getVoices().find(v=>v.localService&&/^zh[-_]TW$/i.test(v.lang))
stop=()=>{if(offline){offline.pause();offline=null}if(utter){utter=null;speech.cancel()}}
more=i=>{
let d=data[i],w=d.works[0]
return '<div class="label">'+d.category+'　／　'+d.enName+'</div><h2>'+d.period+' · '+d.place+'</h2>'+artCredit(i)+d.history+'<div class="note"><b>找找看　</b>'+(d.room===2?'安全與做法　':'創作試試看　')+d.method+'<br>'+d.prompt+'</div><b>耳朵逛展覽</b><div id="state" aria-live="polite"></div><div class="row">'+['播放','暫停','繼續','重播'].map((t,j)=>btn(t,'play('+i+','+j+')',j?'':'hot')).join('')+'<select id="speed" aria-label="速度"><option value="1">正常</option><option value=".8">慢速 0.8×</option></select><label>音量<input type="range" min="0" max="1" step=".05" value=".9" id="vol"></label></div><details open><summary>全文字幕</summary>'+d.narrationText+'</details><hr><h3>'+(d.room===2?'材料與案例':i<6?'本館設計':'人物與作品')+'</h3>'+d.artists.join('、')+'<p>《'+w.title+'》 · '+w.artist+' · '+w.year+'</p>'+w.rights+'<div class="row">'+d.sourceLinks.map((u,j)=>'<a target="_blank" rel="noopener noreferrer" href="'+u+'">'+(j&&i===19?'彩窗設計稿 ↗':new URL(u).hostname+' ↗')+'</a>').join('')+'</div>'+btn('和別款比較',"go(\'compare"+i+"\')") }
function play(i,k){
let state=$('state'),speed=+$('speed').value,vol=+$('vol').value
if(k===1){if(offline)offline.pause();else if(utter)speech.pause();else return;state.textContent='已暫停';return}
if(k===2&&utter){speech.resume();state.textContent='播放中 · 台灣華語';return}
if(k!==2)stop()
let v=tw(),fail=()=>state.textContent='無法播放，請閱讀下方字幕'
if(!offline&&v){
let u=utter=new SpeechSynthesisUtterance(data[i].narrationText);u.lang='zh-TW';u.voice=v;u.rate=speed;u.volume=vol
u.onstart=()=>{if(u===utter)state.textContent='播放中 · 台灣華語'}
u.onend=()=>{if(utter===u){utter=null;state.textContent='播放完畢'}}
u.onerror=()=>{if(utter===u){utter=null;fail()}};speech.speak(u);return}
let a=offline??=new Audio(data[i].audioUrl);a.volume=vol;a.playbackRate=speed
a.onplaying=()=>state.textContent='播放中 · 離線合成國語（非台灣聲線）'
a.onended=()=>state.textContent='播放完畢';a.play().catch(fail)}
extra=i=>{if(!data.length)return
$('state').textContent=tw()?'本機台灣華語':'未偵測本機台灣聲線，可聽離線合成國語或看字幕'
$('speed').onchange=$('vol').oninput=()=>{if(offline){offline.volume=+$('vol').value;offline.playbackRate=+$('speed').value}else if(utter)$('state').textContent='重播套用新速度與音量'}}
function gallery(p){
if(p.startsWith('compare')){
let i=Number(p.slice(7)||6)
$('app').innerHTML='<h1>兩條魚，兩種眼光</h1><p>分別轉動。先選你喜歡的，再找顏色、線條、構成、明暗、肌理與材質的證據。藝術家為什麼這樣選？</p><div class="pair">'+[i,i===7?8:7].map((n,j)=>'<section class="case"><select style="color:#153957" aria-label="比較展品'+j+'" id="sel'+j+'">'+opts(names,n)+'</select><div id="side'+j+'"></div><p id="ask'+j+'"></p></section>').join('')+'</div>'
for(let j of [0,1]){let s=$('sel'+j),old;s.onchange=()=>{if(old){old.dispose();views.splice(views.indexOf(old),1)}old=stage(+s.value,'side'+j);$('ask'+j).textContent=data[s.value].history+data[s.value].prompt};s.onchange()}}
else workshop(p)}
studio=gallery
fetch('styles.json').then(r=>r.json()).then(async d=>{if(!artFree())await mastersReady;return d}).then(d=>{data=d;d.forEach((obj,j)=>{names[j]=obj.zhName;tails[j]=obj.fish.tailMaterial});route()}).catch(e=>{console.error(e);$('app').innerHTML='展品資料載入失敗。請用 README 的本機網站入口開啟。'})
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let drafts=[],active=null
try{drafts=JSON.parse(localStorage.getItem('koi-v1')||'[]')}catch{}
function persist(arr){try{localStorage.setItem('koi-v1',JSON.stringify(arr));drafts=arr;return true}catch{alert('本機空間不足或無法使用，請先匯出。');return false}}
// Another tab may have saved since this page loaded, so read before every change.
function loadDrafts(){try{const d=JSON.parse(localStorage.getItem('koi-v1')||'[]');if(Array.isArray(d))drafts=d}catch{}}
function changeDrafts(edit){loadDrafts();return persist(edit(drafts))}
// Unsaved work is kept apart from drafts, one entry per work, newest five.
const WIP='koi-wip-',wipLimit=5
function dropWip(id){try{localStorage.removeItem(WIP+id)}catch{}}
function wips(){
 const found=[]
 try{for(const k of Object.keys(localStorage))if(k.startsWith(WIP)){try{const d=JSON.parse(localStorage.getItem(k));if(data[d.i]&&Array.isArray(d.steps)&&Array.isArray(d.values))found.push(d)}catch{}}}catch{}
 return found.sort((a,b)=>b.at-a.at)
}
function keepWip(d){
 try{localStorage.setItem(WIP+d.id,JSON.stringify(d));wips().filter(x=>x.id!==d.id).slice(wipLimit-1).forEach(x=>dropWip(x.id));return true}catch{return false}
}
const two=n=>String(n).padStart(2,0)
function fileTag(code){const d=new Date();return (code.trim().replace(/[\\/:*?"<>|\x00-\x1f]/g,'_')||'魚作品')+'-'+d.getFullYear()+two(d.getMonth()+1)+two(d.getDate())}
function download(name,url){let a=document.createElement('a');a.href=url;a.download=name;a.click()}
function workshop(p,imported,resumed=false){
loadDrafts()
if(p==='exhibit'){
$('app').innerHTML='<h1>小小策展人</h1>'+btn('回到創作工坊',"go(\'studio\')")+'<h2>本機草稿 · AI 原型上的創作示意</h2><div class="grid">'+(drafts.map((d,i)=>'<div class="card"><img src="'+d.image+'"><b>'+esc(d.alias)+' · '+names[d.i]+'</b><p>'+esc(d.lines.join('。'))+'</p>'+btn('編輯',"go('draft"+Number(d.id)+"')")+btn('刪除','removeDraft('+Number(d.id)+')')+'</div>').join('')||'尚未儲存草稿')+'</div><h2>教師選展 · 學生實際作品</h2><div class="grid" id="approved">目前沒有審核通過的作品</div>'
fetch('student.json').then(r=>r.json()).then(rows=>{
if(!$('approved'))return
let list=rows.filter(x=>x.approval===true&&x.status==='approved'&&x.rights&&/^student\/[\w-]+\.(webp|jpg|png)$/i.test(x.images?.[0])&&data[+x.styleId-1])
if(list.length)$('approved').innerHTML=list.map((x,i)=>'<section class="card"><b>'+esc(x.alias||x.id)+' · 照片</b><img src="'+x.images[0]+'"><p>'+esc(x.note)+'</p>'+esc(x.materials)+' · '+esc(x.rights)+btn('參考史料 '+names[x.styleId-1],'go('+(x.styleId-1)+')')+btn('本機朗讀','readNote('+i+')')+'<small id="msg'+i+'"></small></section>').join('')
window.readNote=i=>{stop();if(!tw()){$('msg'+i).textContent='沒有本機台灣華語聲線，請看文字。';return}utter=new SpeechSynthesisUtterance(list[i].note);utter.voice=tw();utter.lang='zh-TW';speech.speak(utter)}
}).catch(()=>{});return}
const from=/^studio(\d+)?(?:c([0-5]))?$/.exec(p)
let saved=imported
if(p.startsWith('draft')){
 const own=d=>String(d.id)===p.slice(5),newer=wips().find(own)
 saved=drafts.find(own)
 if(!saved){$('app').innerHTML='<h1>找不到這件草稿</h1><p>可能已刪除，或存在另一台電腦、另一個瀏覽器。</p>'+btn('到我的展覽找',"go('exhibit')",'hot')+' '+btn('回到創作工坊',"go('studio')");return}
 if(newer){saved=newer;resumed=true}
}
let i=saved?.i??(data[from?.[1]]?+from[1]:0),labels=['我選擇','我的靈感來自','我想表達'],materials=['竹雕','布藝','再生塑膠']
const colors=['#102f48','#ffffff','#e92054','#fa7923','#ffc936','#83c638','#009f89','#0099ed','#4842bf','#aa44d1','#ff8dbc','#9d5532']
const tools=['✎ 畫筆','橡皮擦','● 圓點','★ 星星','✿ 花朵','➜ 箭頭','◩ 油漆桶']
$('app').innerHTML=`<div class="row"><h2 style="margin:0 auto 0 0">𓆝　我的雙面彩繪魚</h2><button id="shelf" class="hot" onclick="go('exhibit')">我的展覽 · ${drafts.length}</button></div>
<div id="resume"></div>
<div class="row" style="color:#103951"><select id="stylePick" aria-label="風格">${opts(names.map((n,j)=>data[j].room===2?n+"（平面練習）":n),i)}</select><select id="material" aria-label="尾材">${opts(materials,saved?materials.indexOf(saved.tail):tails[i].includes('竹')?0:tails[i].includes('布')?1:2)}</select></div>
<div class="pair" id="desk"><section class="case sticky" id="fish3d"><button class="phone" id="toPaper">↑ 回畫布</button><div id="v"></div>${capPanel()}<details id="lampbox" class="fold" open style="color:#103951;background:#ffffffad;padding:8px;border-radius:16px;margin:10px 0"><summary>瓶內燈光</summary>
<div class="row"><button id="lamp" aria-pressed="false">瓶內點燈</button><select aria-label="燈光顏色" id="lightType"><option>暖白</option><option>冷白</option><option>自訂彩色</option></select>
<input id="lightColor" aria-label="自訂燈色" type="color" value="#f55193" style="width:46px" hidden></div>
<label>亮度 <input type="range" min="0" max="100" value="60" id="power"> <output id="level">60%</output></label>
<small style="display:block">瓶內透光模擬，僅供預覽。平面印刷不含燈光。</small></details>
${pdfPanel()}<details><summary>動手前先看安全卡</summary><p class="note" style="color:#103951" id="safe"></p></details></section>
<section class="card"><div class="row"><button id="how" onclick="showGuide()">如何操作</button><button id="side0">畫正面</button><button id="side1">畫背面</button><button id="mirror"></button><select id="ground" aria-label="底色">${opts(['原作底圖','透明玻璃','奶油白','淺海藍'],saved?.ground||0)}</select></div>
<div id="guide" class="label" aria-live="polite"></div><div id="easel"><canvas id="paper" width="1024" height="512" tabindex="0" aria-label="單側魚身畫布"></canvas></div>
<div class="row" id="lens"><button id="big" aria-pressed="false">🔍 放大畫</button><button data-pan="0">◀ 左邊</button><button data-pan="1">中間</button><button data-pan="2">右邊 ▶</button><button class="phone" id="to3d">看 3D 魚 ↓</button></div>
<small id="autosave" role="status" style="display:block"></small>
<div id="hint" class="label" role="status"></div><div class="row" id="tools">${tools.map((t,j)=>'<button id="tool'+j+'">'+t+'</button>').join('')}</div>
<div id="palette">${colors.map((c,j)=>'<button style="background:'+c+'" aria-label="'+['墨藍','雪白','莓紅','橘色','金黃','草綠','青綠','天空藍','靛藍','紫色','粉紅','栗棕'][j]+'"></button>').join('')}</div>
<div class="row"><label>自訂色 <input type="color" aria-label="顏色" id="color" value="#e92054"></label><label>粗細 <input id="width" type="range" min="4" max="90" value="24"></label></div>
<div class="row"><button id="undo">↶ 復原</button><button id="redo">↷ 重做</button><button id="clear">清除筆畫</button></div>
<details id="motifs" open style="background:#fff4d6;border-radius:16px;padding:12px;color:#123850;margin:8px 0">
<summary style="cursor:pointer;font-weight:bold">▦　幾何打樣　·　${motifs.length} 種，點一下就套用</summary>
<div class="row"><select id="motifHue" aria-label="打樣配色">${opts(motifHues.map(h=>'配色：'+h[0]),0)}</select><select id="motifCell" aria-label="圖案大小"><option value="96">大圖案</option><option value="64" selected>中圖案</option><option value="44">小圖案</option></select><label><input type="checkbox" id="motifFace" checked> 連魚臉一起換</label><button id="motifOff">移除打樣</button></div>
<div id="motifList" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:6px"></div>
<small id="motifNote" role="status">打樣墊在你的筆畫下面。套用後可以繼續畫，也能用油漆桶替一格換色。</small>
</details>
<details id="jewel" style="background:#e3f4f6;border-radius:16px;padding:12px;color:#123850;margin:8px 0">
<summary style="cursor:pointer;font-weight:bold">◇　琉璃魚鱗　·　點一片，換一色</summary>
<div class="row"><select id="shape" aria-label="鱗片輪廓"><option>① 經典圓弧</option><option>② 深凹扣合</option><option>③ 長身流線</option><option selected>④ 飽滿扇弧瓦</option></select>
<select id="density" aria-label="鱗片大小"><option value="2">大鱗</option><option selected value="3">中鱗</option><option value="4">小鱗</option><option value="5">細鱗</option></select>
<button id="lay" class="hot" disabled>套用排列</button></div>
<div class="row"><label>魚鰓收邊 <select id="gills"><option>◖ 半片琉璃鱗</option><option>◂ 漸小鱗片</option><option>❯ 弧形鰓緣</option><option>▌ 純色飾帶</option></select></label><label>飾帶色 <input id="rim" type="color" value="#ffc75a" style="width:52px"></label></div>
<div id="stones" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(65px,1fr));gap:4px"></div>
<div class="row"><button id="drop">移除一片</button><button id="mixG">隨機配色</button><button id="offG">卸下整版</button></div>
<small>預設為④。先套版，再選色點鱗片。點空位可補回。保留魚頭和原畫，套版只重排琉璃層。印刷僅呈現光澤圖像。</small>
</details>
<details id="textures" style="background:#eef8f5;border-radius:18px;padding:12px;margin:10px 0;color:#113f49">
<summary style="cursor:pointer;font-weight:bold">▧　材質層　·　12 種質感</summary>
<small>先用油漆桶上色，再選材質，點一下魚鱗。調整後再點一次，就能換質感。</small>
<div id="swatches" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(74px,1fr));gap:5px;margin:10px 0"></div>
<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">
<canvas id="sample" width="200" height="200" style="width:94px;height:94px;border-radius:18px"></canvas>
<div style="flex:1;min-width:155px">
<label>大小 <output id="zoomOut"></output><input style="width:100%" type="range" id="zoom" min="25" max="150" value="60"></label>
<label>方向 <output id="turnOut"></output><input style="width:100%" type="range" id="turn" min="0" max="180" step="5" value="0"></label>
<label>透明度 <output id="fadeOut"></output><input style="width:100%" type="range" id="fade" min="0" max="95" value="30"></label>
</div></div>
<div class="row"><button id="strip">移除材質</button><button id="peek">只看底色</button></div>
<small>小樣以目前選色為底。列印呈現視覺紋理，實體材質需另外加工。</small>
</details>
<small>拖曳畫線，輕點蓋印章。方向鍵移動，空白鍵落筆。對稱只影響接下來的筆畫。</small>`+
'<h2>03　我來解說</h2>請用作品編號，不填姓名或個資。<input id="code" maxlength="24" value="'+esc(saved?.alias||'魚-'+(drafts.length+1))+'">'+labels.map((l,j)=>'<label>'+l+'<textarea rows="1" maxlength="60" id="line'+j+'">'+esc(saved?.values[j]||'')+'</textarea></label>').join('')+'<div class="row">'+btn('儲存草稿','saveWork()','hot')+btn('下載魚學習單 PNG','outPNG()','hot')+btn('下載純加工圖 PNG','outPNG(true)')+btn('匯出 JSON','outJSON()')+'</div><label>開啟作品 JSON <input type="file" id="loadJSON" accept=".json"></label><div id="pngResult" role="status"></div><details id="pngPanel"><summary>預覽上下鏡射加工圖</summary><small>兩張 PNG 都取正面圖案。尺寸沿用加工 PDF 欄位。背面單獨畫的筆觸只保留在作品中。</small><canvas id="pngPreview" style="display:block;margin:12px auto;max-height:340px;max-width:100%;object-fit:contain"></canvas><small id="pngCaption"></small></details><div role="status" id="result"></div></section></div>'
let paper=$('paper'),ctx=paper.getContext('2d'),id=saved?.id||Date.now(),base,view
const layer=()=>{let c=document.createElement('canvas');c.width=1024;c.height=512;return c}
const ink=[layer(),layer()],motif=[layer(),layer()],atlas=layer(),preview=layer()
atlas.height=1024;preview.height=1024
let side=saved?.side||0,mirror=saved?.mirror??true,tool=0,steps=[...(saved?.steps||[])],future=[...(saved?.future||[])],key=[512,256],pointer=null,legacy=null,frame=0
const forms=[[1,.28,.65],[1,.43,.85],[1.3,.30,.60],[.83,.40,.60]],jNames=['海藍','紅寶','翡翠','琥珀','紫晶','冰藍'],gems=[],gemLayer=[layer(),layer()]
let layouts=[null,null],tone=0,loaded=false
const plans=new Map(),samplesRGB=[]
// Each pixel belongs to one half-open interval. Adjacent columns use the same edge.
function plan(form,rows){
 const key=form+':'+rows
 if(plans.has(key))return plans.get(key)
 const [W,B,P]=forms[form],h=512/rows,dx=W*h
 const ids=new Uint16Array(1024*512),uv=new Uint32Array(ids.length),items=[],byKey=new Map()
 for(let y=0;y<512;y++){
  let left=244
  for(let col=-1;left<990;col++){
   let v=(y+.5)/h+(col&1)*.5,row=Math.floor(v),t=v-row
   let edge=244+h*((col+1)*W+B*Math.sin(Math.PI*t)**P),right=Math.min(990,Math.ceil(edge-.5))
   let prev=244+h*(col*W+B*Math.sin(Math.PI*((t+.5)%1))**P)
   if(right>left){
    let k=col+':'+row
    if(!byKey.has(k))byKey.set(k,items.push([0,0,0,col+1,row]))
    let id=byKey.get(k)
    for(let x=left;x<right;x++){
     const n=y*1024+x
     ids[n]=id;uv[n]=Math.floor(t*640)*640+Math.min(639,Math.max(0,Math.floor(640*(x+.5-prev)/(edge-prev))))
    }
   }
   left=right
  }
 }
 const result={ids,uv,items}
 if(plans.size>=3)plans.delete(plans.keys().next().value)
 plans.set(key,result);return result
}
const cells=(f,r)=>plan(f,r).items
function rgb(j){
 if(!samplesRGB[j]){
  let c=document.createElement('canvas');c.width=c.height=640
  const g=c.getContext('2d');g.drawImage(gems[j],0,0)
  samplesRGB[j]=new Uint32Array(g.getImageData(0,0,640,640).data.buffer)
 }
 return samplesRGB[j]
}
const boundary=Array.from({length:512},(_,y)=>{
 const q=Math.sin(Math.PI*(y+.5)/512)**2
 return [Math.round(248+65*q),Math.round(941+45*q)]
})
// Common inverse map for drawing and hit testing. -2 marks the ornamental band.
function locate(x,y,mode){
 const [lo,hi]=boundary[y]
 if(x<lo||x>=hi)return -1
 const d=x-lo
 if((mode===2&&d<36)||(mode===3&&d<54))return -2
 if(mode===1&&x<552){
  const t=d/(552-lo)
  x=Math.floor(244+308*(t+.76*t*(1-t)**2))
 }
 return y*1024+x
}
function border(m,y,x){
 const d=x-boundary[y][0],c=parseInt((m.trim||'#ffc75a').slice(1),16)
 const s=m.mode===2?.5+.49*Math.sin(Math.PI*(d%12)/12):1
 const h=m.mode===2?Math.round(94*Math.exp(-(((d%12-4)/1.45)**2))):0
 const byte=k=>Math.min(255,Math.round(((c>>k)&255)*s)+h)
 return 0xff000000|byte(16)|(byte(8)<<8)|(byte(0)<<16)
}
function trimUI(){
 const m=layouts[side]
 if(!m)return
 $('gills').selectedIndex=m.mode||0;$('rim').value=m.trim||'#ffc75a'
 $('shape').selectedIndex=m.form;$('density').value=m.rows;samples()
}
function updateTrim(){
 const mode=$('gills').selectedIndex,trim=$('rim').value
 if(!layouts[side])return
 commitG({edging:true,mode,trim})
 $('hint').textContent='鰓緣已更新，其他魚鱗保留原色。'
}
$('gills').onchange=$('rim').onchange=updateTrim
function renderG(){
 for(let face of [0,1]){
  const c=gemLayer[face].getContext('2d'),m=layouts[face]
  c.clearRect(0,0,1024,512)
  if(!m||!loaded)continue
  const {ids,uv}=plan(m.form,m.rows),img=c.createImageData(1024,512),pixels=new Uint32Array(img.data.buffer)
  const inks=m.colors.map(t=>t<0?null:rgb(6*m.form+t))
  for(let y=0;y<512;y++)for(let x=boundary[y][0];x<boundary[y][1];x++){
   const n=y*1024+x,k=locate(x,y,m.mode),dest=face?n^1023:n
   if(k===-2){pixels[dest]=border(m,y,x);continue}
   const src=inks[ids[k]-1]
   if(src)pixels[dest]=src[uv[k]]
  }
  c.putImageData(img,0,0)
 }
}
function replayG(s){
 for(const f of s.mirror?[0,1]:[s.side]){
  if(s.edging){if(layouts[f])layouts[f]={...layouts[f],mode:s.mode,trim:s.trim}}
  else if(s.layout)layouts[f]=s.layout
  else if(s.index==null)layouts[f]=null
  else{
   let m=layouts[f]
   if(!m||m.form!==s.form||m.rows!==s.rows)m={form:s.form,rows:s.rows,colors:cells(s.form,s.rows).map(()=>-1)}
   let colors=m.colors.slice();colors[s.index]=s.tone;layouts[f]={...m,colors}
  }
 }
}
function commitG(op){
 const s={tool:8,mirror,side,...op}
 steps.push(s);future=[];replayG(s);renderG();paint();refresh()
}
function changeG([px,py]){
 const m=layouts[side]
 if(!m){$('hint').textContent='先按「套用排列」放上魚鱗。';return}
 const x=side?1023-px:px
 const n=py<0||py>=512?-1:locate(x,py,m.mode)
 const index=n<0?-1:plan(m.form,m.rows).ids[n]-1
 if(index<0){$('hint').textContent='請點鱗片中央。';return}
 const other=layouts[1-side]
 if(mirror&&other&&(other.form!==m.form||other.rows!==m.rows)&&!confirm('另一面排列不同，要清空另一面琉璃層並同步這片嗎？'))return
 commitG({index,tone,form:m.form,rows:m.rows})
 $('hint').textContent=tone<0?'已移除，選顏色可以補回。':'這片換成了'+jNames[tone]+'！'
}
function pickG(j){
 tool=8;tone=j;refresh()
 $('hint').textContent=j<0?'點一下要移除的魚鱗。':'已選 '+jNames[j]+'，點一下魚鱗換色。'
}
for(let j=0;j<24;j++){
 let t=new Image(),key='gem'+Math.floor(j/6)+'-'+j%6+'.webp'
 t.src=typeof files==='undefined'?key:files[key];gems.push(t)
}
jNames.forEach((name,j)=>{
 let b=document.createElement('button')
 b.id='gem'+j;b.style.cssText='font-size:14px;padding:3px;border-radius:12px'
 b.onclick=()=>pickG(j);b.append(document.createElement('canvas'),name);b.firstChild.alt='';b.firstChild.style.cssText='display:block;width:100%;height:58px;object-fit:contain'
 $('stones').append(b)
})
function samples(){
 if(!loaded)return
 const f=$('shape').selectedIndex,[W,B,P]=forms[f]
 jNames.forEach((_,j)=>{
  const c=$('gem'+j).firstChild,h=200
  c.width=Math.ceil(h*(W+B));c.height=h
  const g=c.getContext('2d'),arc=t=>B*h*Math.sin(Math.PI*(t%1))**P
  for(let y=0;y<h;y++){
   const t=(y+.5)/h,x=arc(t+.5)
   g.drawImage(gems[f*6+j],0,y*640/h,640,640/h,x,y,W*h+arc(t)-x,1)
  }
 })
}
$('shape').onchange=samples;samples()
Promise.all(gems.map(t=>t.decode())).then(()=>{if(paper.isConnected){loaded=true;samples();$('lay').disabled=false;renderG();paint()}}).catch(()=>{if(paper.isConnected)$('hint').textContent='魚鱗載入失敗，請開啟完整離線檔。'})
$('drop').onclick=()=>pickG(-1)
$('offG').onclick=()=>{if(confirm('卸下'+(mirror?'兩面':'這面')+'的琉璃魚鱗？底下的畫會保留。'))commitG({})}
$('lay').onclick=()=>{
 if(!loaded||!confirm('重排'+(mirror?'兩面':'這面')+'的琉璃魚鱗？原畫保留，可以復原。'))return
 const form=$('shape').selectedIndex,rows=+$('density').value
 const colors=cells(form,rows).map(([x,y,r,c,j])=>[0,5,2,3,1][(Math.floor(c/2)+j)%5])
 commitG({layout:{form,rows,colors,mode:$('gills').selectedIndex,trim:$('rim').value}});pickG(0)
}
$('mixG').onclick=()=>{
 const m=layouts[side]
 if(!m){$('hint').textContent='先套用排列。';return}
 if(mirror&&!confirm('兩面同步使用這面的排列與隨機顏色嗎？'))return
 commitG({layout:{...m,colors:m.colors.map(t=>t<0?t:Math.floor(Math.random()*6))}})
}
const finish=[layer(),layer()],stamp=layer(),tiles=[],tileNames='竹編 藤編 木紋 麻布 棉布 丹寧 蕾絲 毛線 皮革 馬賽克 金屬 軟木'.split(' ')
let fabric=0,visible=true,ready=false
function settings(){return {fabric,zoom:+$('zoom').value,turn:+$('turn').value,fade:+$('fade').value}}
function surface(c,s){
 let pat=c.createPattern(tiles[s.fabric],'repeat')
 pat.setTransform(new DOMMatrix().rotate(s.turn).scale(s.zoom/100))
 c.fillStyle=pat;c.globalAlpha=1-s.fade/100
}
function showTile(){
 if(!ready)return
 let s=settings(),c=$('sample').getContext('2d')
 c.save();c.fillStyle=$('color').value;c.fillRect(0,0,200,200);if(s.fabric>=0){surface(c,s);c.fillRect(0,0,200,200)};c.restore()
 for(let k of ['zoom','turn','fade'])$(k+'Out').value=s[k]+(k==='turn'?'°':'%')
}
function selectTile(j){
 tool=7;fabric=j;visible=true
 $('hint').textContent=j<0?'點一下要移除材質的區域，保留原色。':'已選 '+tileNames[j]+'，請點畫板裡的一格。'
 paint();refresh()
}
tileNames.forEach((name,j)=>{
 let b=document.createElement('button'),im=new Image()
 im.src=typeof files==='undefined'?'t'+j+'.webp':files['t'+j+'.webp']
 tiles.push(im);b.id='tile'+j;b.disabled=true;b.style.cssText='padding:4px;font-size:14px;border-radius:12px'
 im.style.cssText='display:block;width:100%;height:46px;object-fit:cover;border-radius:9px;margin-bottom:3px'
 im.alt='';b.append(im,name);b.onclick=()=>selectTile(j);$('swatches').append(b)
})
Promise.all(tiles.map(t=>t.decode())).then(()=>{
 if(!paper.isConnected)return
 ready=true;tiles.forEach((_,j)=>$('tile'+j).disabled=false);rebuild()
}).catch(()=>{if(paper.isConnected)$('hint').textContent='材質載入失敗，請重新開啟完整離線檔。'})
for(let k of ['zoom','turn','fade'])$(k).oninput=showTile
$('strip').onclick=()=>selectTile(-1)
$('peek').onclick=()=>{visible=!visible;paint();refresh()}
function textureStep(s){
 if(!ready)return
 let c=stamp.getContext('2d');c.clearRect(0,0,1024,512);c.save()
 for(let j=0;j<s.runs.length;j+=2)c.fillRect(s.runs[j]%1024,s.runs[j]>>10,s.runs[j+1],1)
 for(let face of s.mirror?[0,1]:[s.side]){
  let g=finish[face].getContext('2d');g.save()
  if(face!==s.side){g.translate(1024,0);g.scale(-1,1)}
  g.globalCompositeOperation='destination-out';g.drawImage(stamp,0,0);g.restore()
 }
 if(s.fabric>=0){
  c.globalCompositeOperation='source-in';surface(c,s);c.fillRect(0,0,1024,512)
  for(let face of s.mirror?[0,1]:[s.side]){
   let g=finish[face].getContext('2d');g.save()
   if(face!==s.side){g.translate(1024,0);g.scale(-1,1)}
   g.drawImage(stamp,0,0);g.restore()
  }
 }
 c.restore()
}
$('loadJSON').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 try{
  if(file.size>25e6)throw Error()
  const d=JSON.parse(await file.text()),num=Number.isInteger
  if(!num(d.i)||!data[d.i]||![0,1].includes(d.side)||!Array.isArray(d.values)||!Array.isArray(d.steps)||!Array.isArray(d.future)||d.ink&&!/^data:image\/(png|webp);base64,[a-zA-Z0-9+/=]+$/.test(d.ink))throw Error()
  for(const s of [...d.steps,...d.future]){
   if(s.clear)continue
   if(s.tool===9){if(!num(s.pattern)||s.pattern< -1||s.pattern>=motifs.length||![0,1].includes(s.side)||![96,64,44].includes(s.cell)||!Array.isArray(s.hues)||s.hues.length!==5||!s.hues.every(c=>/^#[a-f0-9]{6}$/i.test(c)))throw Error();continue}
   if(s.tool===8){
    const m=s.layout||s
    if(m.trim!=null&&(typeof m.trim!=='string'||!/^#[a-f0-9]{6}$/i.test(m.trim)))throw Error()
    if(![0,1].includes(s.side))throw Error()
    if(s.layout||s.index!=null){
     if(![0,1,2,3].includes(m.form)||![2,3,4,5].includes(m.rows))throw Error()
     const n=cells(m.form,m.rows).length,valid=x=>num(x)&&x>=-1&&x<6
     if(s.layout?(!Array.isArray(m.colors)||m.colors.length!==n||!m.colors.every(valid)):(!num(s.index)||s.index<0||s.index>=n||!valid(s.tone)))throw Error()
    }
    continue
   }
   if(![0,1].includes(s.side)||!num(s.tool)||s.tool<0||s.tool>7||!Array.isArray(s.points)||!s.points.length||!s.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))throw Error()
   if(s.tool>=6&&(!Array.isArray(s.runs)||s.runs.length%2||!s.runs.every(num)||!Array.isArray(s.edge)))throw Error()
   if(s.tool===7&&(!num(s.fabric)||s.fabric< -1||s.fabric>11||![s.fade,s.zoom,s.turn].every(Number.isFinite)||s.zoom<25||s.zoom>150))throw Error()
  }
  if(steps.length&&!confirm('要開啟另一件作品嗎？目前這件會先自動暫存。'))return
  d.id=Date.now();reopen(d,false)
 }catch{$('result').textContent='無法開啟，請選擇工坊匯出的完整 JSON。'}
}
// Each side has a screen-facing coordinate system. The back UV winds in the opposite direction.
let lampOn=false
function shine(){
 if(!view||!$('lamp'))return
 const k=$('lightType').selectedIndex,power=+$('power').value
 $('lamp').textContent=lampOn?'關燈':'瓶內點燈';$('lamp').setAttribute('aria-pressed',lampOn)
 $('lightColor').hidden=k!==2;$('level').value=power+'%'
 if(!lampOn){view.illuminate('#ffffff',0);return}
 const mask=layer();mask.height=1024
 const g=mask.getContext('2d')
 if(visible)for(let j=0;j<2;j++){
  g.save()
  if(j){g.translate(1024,0);g.scale(-1,1)}else{g.translate(0,1024);g.scale(1,-1)}
  g.drawImage(finish[j],0,0)
  g.globalCompositeOperation='destination-out';g.drawImage(gemLayer[j],0,0);g.restore()
 }
 view.illuminate(['#ffdfac','#cceaff',$('lightColor').value][k],power/100,g.getImageData(0,0,1024,1024).data)
}
$('lamp').onclick=()=>{lampOn=!lampOn;shine()}
$('lightType').onchange=$('lightColor').oninput=$('power').oninput=shine
function paint(){
 let a=atlas.getContext('2d'),g=preview.getContext('2d'),bg=+$('ground').value
 a.clearRect(0,0,1024,1024)
 if(!bg)a.drawImage(base,0,0)
 if(bg>1){a.fillStyle=bg===2?'#fff0c4':'#bde9f4';a.fillRect(0,0,1024,1024)}
 a.save();a.translate(0,1024);a.scale(1,-1);a.drawImage(motif[0],0,0);a.drawImage(ink[0],0,0);if(visible)a.drawImage(finish[0],0,0);a.drawImage(gemLayer[0],0,0);a.restore()
 a.save();a.translate(1024,0);a.scale(-1,1);a.drawImage(motif[1],0,0);a.drawImage(ink[1],0,0);if(visible)a.drawImage(finish[1],0,0);a.drawImage(gemLayer[1],0,0);a.restore()
 g.clearRect(0,0,1024,1024);g.save();g.translate(0,512);g.scale(1,-1);g.drawImage(atlas,0,512,1024,512,0,0,1024,512);g.restore()
 g.save();g.translate(1024,512);g.scale(-1,1);g.drawImage(atlas,0,0,1024,512,0,0,1024,512);g.restore()
 ctx.clearRect(0,0,1024,512);ctx.drawImage(preview,0,512*side,1024,512,0,0,1024,512)
 if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(paper.isConnected){view?.draw();if(lampOn)shine();refreshPattern()}})
}
// Flood one outward-facing UV half. Store scanline spans so replay never depends on later background changes.
function bucket([x,y]){
 const W=1024,H=512,N=W*H
 if(x<0||y<0||x>=W||y>=H)return
 const start=y*W+x,queue=new Int32Array(N),state=new Uint8Array(N)
 const pixels=ink[side].getContext('2d').getImageData(0,0,W,H).data
 // The first pass uses real pixels. Only retry for ink tips within one row of the frame.
 let nearTip=false
 function region(d,original,bridge=false){
  state.fill(0)
  const k=start*4,r=d[k],g=d[k+1],b=d[k+2],a=d[k+3]
  function tip(n){
   if(original||a>=16)return false
   const step=n<W?W:n>=N-W?-W:n%W===0?1:n%W===W-1?-1:0
   return step!==0&&d[4*n+3]<16&&d[4*(n+step)+3]>=128&&d[4*(n+2*step)+3]>=128
  }
  if(bridge&&tip(start))return
  let count=1,sides=0
  queue[0]=start;state[start]=1
  function visit(n){
   if(state[n])return
   if(tip(n)){
    nearTip=true
    // State 3 is a fill-only barrier. Never include it in stroke or edge spans.
    if(bridge){state[n]=3;return}
   }
   let j=n*4,alpha=d[j+3]
   // Compare to seed, never to previous pixel. A gradual antialiased edge cannot accumulate drift.
   if((a<16?alpha<16:tool===7&&!original?alpha===a&&d[j]===r&&d[j+1]===g&&d[j+2]===b:Math.abs(alpha-a)<=12&&Math.abs(d[j]-r)<=14&&Math.abs(d[j+1]-g)<=14&&Math.abs(d[j+2]-b)<=14)&&(!original||pixels[j+3]<16)){
    state[n]=1;queue[count++]=n
   }else state[n]=2
  }
  for(let h=0;h<count;h++){
   const n=queue[h]
   // No wrapping across rows. Protect the unpartitioned background.
   const x=n%W
   sides|=(x===0?1:0)|(x===W-1?2:0)|(n<W?4:0)|(n>=N-W?8:0)
   if(x>0)visit(n-1)
   if(x<W-1)visit(n+1)
   if(n>=W)visit(n-W)
   if(n<N-W)visit(n+W)
  }
  if(count<3||sides===15)return
  let runs=[],edge=[]
  for(let n=0;n<N;n++){
   if(state[n]===1){
    let l=n
    while(n%W!==W-1&&state[n+1]===1)n++
    runs.push(l,n-l+1)
   }else if(state[n]===2&&pixels[4*n+3]>0&&pixels[4*n+3]<255)edge.push(n)
  }
  return {runs,edge}
 }
 const mask=region(pixels,false)||(nearTip&&region(pixels,false,true))
 if(mask)return mask
 const under=motif[side].getContext('2d').getImageData(0,0,W,H).data
 if(pixels[start*4+3]<16&&under[start*4+3]>=128)return region(under,true)
 if(pixels[start*4+3]<16&&+$('ground').value===0)
  {
   // Inspect the underlying design even when the texture is visible.
   const c=layer().getContext('2d')
   if(side){c.translate(W,0);c.scale(-1,1)}else{c.translate(0,H);c.scale(1,-1)}
   c.drawImage(base,0,side?0:H,W,H,0,0,W,H)
   return region(c.getImageData(0,0,W,H).data,true)
  }
}

function apply(s){
 if(s.tool===8)return replayG(s)
 if(s.tool===9)return motifStep(s)
 if(s.clear)wipeMotif([0,1])
 if(s.clear)layouts=[null,null]
 if(s.tool===7)return textureStep(s)
 if(s.clear)finish.forEach(c=>c.getContext('2d').clearRect(0,0,1024,512))
 for(let face of s.mirror?[0,1]:[s.side]){
 let g=ink[face].getContext('2d')
 if(s.clear){g.clearRect(0,0,1024,512);continue}
 g.save()
 if(face!==s.side){g.translate(1024,0);g.scale(-1,1)}
 g.strokeStyle=g.fillStyle=s.color;g.lineCap=g.lineJoin='round';g.lineWidth=s.size
 if(s.tool===6){
  for(let j=0;j<s.runs.length;j+=2){let n=s.runs[j];g.fillRect(n%1024,n>>10,s.runs[j+1],1)}
  g.globalCompositeOperation='destination-over'
  for(let n of s.edge)g.fillRect(n%1024,n>>10,1,1)
  g.restore();continue
 }
 let [x,y]=s.points[0]
 if(s.tool<2){
 if(s.tool===1)g.globalCompositeOperation='destination-out'
 g.beginPath();g.moveTo(x,y);if(s.points.length===1)g.lineTo(x+.01,y)
 for(let p of s.points)g.lineTo(...p)
 g.stroke()
 }else{
 g.translate(x,y);g.scale(s.size*2,s.size*2)
 const circle=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 if(s.tool===2)circle(0,0,.76)
 if(s.tool===3){g.beginPath();for(let j=0;j<10;j++){let t=j*Math.PI/5,r=j%2?.46:1;g.lineTo(Math.sin(t)*r,-Math.cos(t)*r)}g.fill()}
 if(s.tool===4){for(let j=0;j<6;j++){g.rotate(Math.PI/3);circle(.58,0,.35)}g.fillStyle='#ffcf43';circle(0,0,.31)}
 if(s.tool===5)g.fill(new Path2D('M-1 -.21 H.15 V-.65 L1 0 .15 .65 V.21 H-1 Z'))
 }
 g.restore()
 }}
const wipeMotif=faces=>faces.forEach(j=>motif[j].getContext('2d').clearRect(0,0,1024,512))
// A pattern step replaces the pattern on its side. The back is the front seen in a mirror.
function motifStep(s){
 const faces=s.mirror?[0,1]:[s.side];wipeMotif(faces)
 if(s.pattern<0)return
 for(const j of faces){const g=motif[j].getContext('2d');g.save();if(j){g.translate(1024,0);g.scale(-1,1)}drawMotif(g,s);g.restore()}
}
const motifNow=()=>{for(let k=steps.length-1;k>=0;k--){const s=steps[k];if(s.clear)return;if(s.tool===9&&(s.mirror||s.side===side))return s.pattern<0?undefined:s}}
const motifLook=()=>({hues:motifHues[$('motifHue').selectedIndex][1],cell:+$('motifCell').value,face:$('motifFace').checked})
function putMotif(pattern){
 const s={tool:9,pattern,side,mirror,...motifLook()},last=steps.at(-1)
 // Trying other colours or sizes of one pattern counts as a single step.
 if(last?.tool===9&&last.pattern===pattern&&last.side===side&&last.mirror===mirror)steps.pop()
 steps.push(s);future=[];motifStep(s);paint();refresh()
 $('motifNote').textContent=pattern<0?'已移除打樣，筆畫還在。':'已套用「'+motifs[pattern][0]+'」'+(mirror?'，兩面都有。':'，只套這一面。')+'可以繼續畫，或換配色和大小。'
}
function motifThumbs(){
 const look=motifLook();$('motifList').querySelectorAll('canvas').forEach((c,k)=>{const g=c.getContext('2d');g.setTransform(c.width/1024,0,0,c.height/512,0,0);drawMotif(g,{...look,face:true,pattern:k})})
}
$('motifList').innerHTML=motifs.map(([n],k)=>'<button id="motif'+k+'" style="padding:4px;border-radius:12px"><canvas width="170" height="160" aria-hidden="true" style="width:100%;display:block;border-radius:8px"></canvas><small>'+n+'</small></button>').join('')
motifs.forEach((_,k)=>$('motif'+k).onclick=()=>putMotif(k))
{const s=[...steps].reverse().find(s=>s.tool===9&&s.pattern>=0);if(s){$('motifHue').selectedIndex=Math.max(0,motifHues.findIndex(h=>h[1].join()===s.hues.join()));$('motifCell').value=s.cell;$('motifFace').checked=s.face}}
for(const q of ['motifHue','motifCell','motifFace'])$(q).onchange=()=>{motifThumbs();const s=motifNow();if(s)putMotif(s.pattern)}
$('motifOff').onclick=()=>{if(motifNow())putMotif(-1)}
motifThumbs()
function rebuild(){
 wipeMotif([0,1])
 finish.forEach(c=>c.getContext('2d').clearRect(0,0,1024,512))
 ink.forEach((c,j)=>{let g=c.getContext('2d');g.clearRect(0,0,1024,512);if(legacy){g.save();if(j){g.translate(1024,0);g.scale(-1,1)}else{g.translate(0,512);g.scale(1,-1)}g.drawImage(legacy,0,j?0:512,1024,512,0,0,1024,512);g.restore()}})
 layouts=[null,null];steps.forEach(apply);trimUI();renderG();paint();refresh()
}
function refresh(){
 press($('drop'),tool===8&&tone<0)
 jNames.forEach((_,j)=>press($('gem'+j),tool===8&&tone===j))
 $('peek').textContent=visible?'只看底色':'顯示材質'
 press($('strip'),tool===7&&fabric<0)
 tiles.forEach((_,j)=>press($('tile'+j),tool===7&&fabric===j))
 showTile()
 {const s=motifNow();motifs.forEach((_,k)=>press($('motif'+k),s?.pattern===k));$('motifOff').disabled=!s}
 $('undo').disabled=!steps.length;$('redo').disabled=!future.length
 $('mirror').textContent=mirror?'↔ 對稱開啟':'只畫這面'
 $('guide').textContent=(side?'魚尾　←　背面　→　魚頭':'魚頭　←　正面　→　魚尾')+(mirror?'　·　另一面會跟著畫':'　·　另一面保持原樣')
 function press(el,on){el.setAttribute('aria-pressed',String(on))}
 press($('mirror'),mirror);for(let j of [0,1])press($('side'+j),side===j)
 tools.forEach((_,j)=>press($('tool'+j),tool===j))
 Array.from($('palette').children).forEach((el,j)=>press(el,colors[j]===$('color').value))
}
function faceView(){trimUI();view?.control([side?Math.PI:0,0]);paint();refresh()}
for(let j of [0,1])$('side'+j).onclick=()=>{side=j;faceView()}
$('mirror').onclick=()=>{mirror=!mirror;refresh()}
const easel=$('easel'),pan=k=>{easel.scrollLeft=k*(easel.scrollWidth-easel.clientWidth)/2}
$('big').onclick=()=>{const on=easel.classList.toggle('big');$('big').setAttribute('aria-pressed',on);$('big').textContent=on?'🔍 縮回原大小':'🔍 放大畫';pan(on&&side?2:0)}
document.querySelectorAll('#lens [data-pan]').forEach(b=>b.onclick=()=>pan(+b.dataset.pan))
$('to3d').onclick=()=>$('fish3d').scrollIntoView({behavior:'smooth'});$('toPaper').onclick=()=>$('guide').scrollIntoView({behavior:'smooth'})
foldOnPhone('#caps','#lampbox','.printbox','#motifs')
tools.forEach((_,j)=>$('tool'+j).onclick=()=>{tool=j;$('hint').textContent=j===6?'四邊和角落都可以當邊線。選好顏色，點一下圈內。':j===1?'橡皮擦只擦自己畫的線和顏色，底圖、幾何打樣、材質和琉璃鱗片不會動。想從空白開始，請把「原作底圖」改成「透明玻璃」。':'';refresh()})
Array.from($('palette').children).forEach((el,j)=>el.onclick=()=>{$('color').value=colors[j];if(tool===1)tool=0;refresh()})
$('color').oninput=refresh;$('ground').onchange=paint
$('undo').onclick=()=>{if(steps.length)future.push(steps.pop());rebuild()}
$('redo').onclick=()=>{if(future.length)steps.push(future.pop());rebuild()}
$('clear').onclick=()=>{if(confirm('清除兩面所有筆畫、幾何打樣、材質與琉璃鱗片？底圖會保留。')){steps.push({clear:true,mirror:true});future=[];rebuild()}}
function begin(point){
 if(tool===8){changeG(point);return {tool:8}}
 let s={mirror,side,tool,color:$('color').value,size:+$('width').value,points:[point]}
 if(tool===6||tool===7){
  const mask=bucket(point)
  if(!mask){$('hint').textContent='沒有填色。這裡連到全部四邊。請畫一個圈，或把線的兩端接到畫板邊框。';return s}
  Object.assign(s,mask)
  if(tool===7){
   if(!ready)return s
   Object.assign(s,settings());visible=true
   $('hint').textContent=fabric<0?'已移除此區材質，底色保留。':'已疊上'+tileNames[fabric]+'。調整後再點一次可更換。'
  }else
  $('hint').textContent=mirror?'兩面都填好了！換個顏色，再點下一格。':'填好這一面了！'
 }
 steps.push(s);future=[];apply(s);paint();refresh();return s
}
function coords(e){let r=paper.getBoundingClientRect();return [Math.round((e.clientX-r.left)*1024/r.width),Math.round((e.clientY-r.top)*512/r.height)]}
let stroke
paper.onpointerdown=e=>{if(pointer!==null||e.button!==0)return;pointer=e.pointerId;paper.setPointerCapture(pointer);stroke=begin(coords(e))}
paper.onpointermove=e=>{
 if(pointer!==e.pointerId||stroke.tool>1)return
 let point=coords(e),prev=stroke.points.at(-1)
 if(point[0]===prev[0]&&point[1]===prev[1])return
 stroke.points.push(point);apply({...stroke,points:[prev,point]});paint()
}
paper.onpointerup=paper.onpointercancel=paper.onlostpointercapture=e=>{if(e.pointerId===pointer){pointer=null;if(stroke.tool<2)rebuild()}}
paper.onkeydown=e=>{if(e.key===' '||e.key.startsWith('Arrow')){e.preventDefault();paint();key=key.map((x,j)=>Math.min(j?508:1020,Math.max(4,x+({ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key]||[0,0])[j])));if(e.key===' ')begin(key);else {ctx.lineWidth=5;ctx.strokeRect(key[0]-12,key[1]-12,24,24)}}}
let cap=Number.isInteger(saved?.cap)&&capNames[saved.cap]?saved.cap:saved?0:+(from?.[2]||0)
const capUpdate=bindCaps(()=>view,()=>cap,k=>cap=k,'尾鰭可另外選。尾蓋不印在魚身展開圖上。','目前無法預覽 3D 尾蓋，仍可儲存選擇。')
function show(){
i=+$('stylePick').value;base=skin(i,true);paint()
if(view){views.splice(views.indexOf(view),1);view.dispose()}
let mat=materials[$('material').value]
view=stage(i,'v',mat,atlas);faceView();capUpdate()
$('safe').textContent=mat+' · '+['由成人修整竹片、去尖角。','選乾淨布料，針剪交給成人。','洗淨回收塑膠，由成人修圓邊緣。'][$('material').value]+' 有裂痕即淘汰。玻璃不可切、鑽、磨。成人處理刀具與黏著，底座防滾。只用適齡無毒外部彩繪材料，完成後只供裝飾，不可盛裝飲食。'}
$('stylePick').onchange=$('material').onchange=show;show();bindPDF(()=>{visible=true;paint();refresh();return {view,i,preview,code:$('code').value}})
rebuild()
if(layouts[side]){
 $('shape').selectedIndex=layouts[side].form;$('density').value=layouts[side].rows
 samples();$('jewel').open=true;pickG(0)
}
if(saved?.ink){let im=new Image();im.onload=()=>{legacy=im;rebuild()};im.src=saved.ink}
function snapshot(){let values=labels.map((l,j)=>$('line'+j).value);return {id,i,styleId:num(i),alias:$('code').value,values,lines:values.map((s,j)=>labels[j]+s),cap,tail:materials[$('material').value],ink:saved?.ink,steps,future,mirror,side,ground:+$('ground').value,version:'2.2',source:data[i].sourceLinks,status:'本機草稿'}}
function record(){visible=true;refresh();paint();return {...snapshot(),image:preview.toDataURL('image/webp',.76)}}
// Autosave compares a small signature after each action, so drawing code needs no hooks.
const sign=()=>JSON.stringify([i,$('code').value,labels.map((l,j)=>$('line'+j).value),$('material').value,cap,$('ground').value,steps.length,steps.at(-1),future.length])
let clean=imported||resumed?null:sign(),kept=resumed||!imported?sign():null,timer=0
const watch=new AbortController(),on=(el,types,f)=>types.split(' ').forEach(t=>el.addEventListener(t,f,{signal:watch.signal}))
function flush(){
 clearTimeout(timer);timer=0
 if(!paper.isConnected)return
 const now=sign();if(now===kept)return
 kept=now
 if(now===clean){dropWip(id);$('autosave').textContent='';return}
 const t=new Date()
 $('autosave').textContent=keepWip({...snapshot(),at:+t})?'已自動暫存 '+two(t.getHours())+':'+two(t.getMinutes())+'。做完請按「儲存草稿」。':'空間不足，無法自動暫存。請按「匯出 JSON」保留作品。'
}
on($('app'),'input change click pointerup keyup',()=>{clearTimeout(timer);timer=setTimeout(flush,700)})
on(window,'pagehide',flush);on(document,'visibilitychange',()=>{if(document.hidden)flush()})
on(window,'beforeunload',e=>{flush();if(sign()!==clean){e.preventDefault();e.returnValue=''}})
leaving=()=>{flush();watch.abort()}
function reopen(d,isWip){
 leaving?.();leaving=null;views.forEach(v=>v.dispose());views=[]
 page=isWip&&drafts.some(x=>x.id===d.id)?'draft'+d.id:'studio';history.replaceState(null,'','#p'+page)
 workshop('studio',d,isWip);scrollTo(0,0)
}
const resume=$('resume')
if(resumed&&drafts.some(d=>d.id===id)){
 resume.innerHTML='<div class="row"><span>已接回上次還沒儲存的修改。</span><button>改回上次儲存的樣子</button></div>'
 resume.querySelector('button').onclick=()=>{if(!confirm('要放棄還沒儲存的修改嗎？'))return;clearTimeout(timer);watch.abort();leaving=null;dropWip(id);history.replaceState(null,'','#pdraft'+id);route()}
}else if(!imported&&!saved){
 const found=wips().slice(0,wipLimit)
 if(found.length){
  resume.innerHTML='<b>有還沒儲存的作品，要接著做嗎？</b>'+found.map(d=>{const t=new Date(d.at);return '<div class="row"><span>'+esc(d.alias||'未編號')+' · '+names[d.i]+' · '+(t.getMonth()+1)+'/'+t.getDate()+' '+two(t.getHours())+':'+two(t.getMinutes())+'</span><button class="hot">接著做</button><button>丟掉</button></div>'}).join('')
  resume.querySelectorAll('.row').forEach((row,k)=>{
   const [go1,drop]=row.querySelectorAll('button'),d=found[k]
   go1.onclick=()=>reopen(d,true)
   drop.onclick=()=>{if(confirm('要丟掉「'+(d.alias||'未編號')+'」還沒儲存的內容嗎？')){dropWip(d.id);row.remove();if(!resume.querySelector('.row'))resume.innerHTML=''}}
  })
 }
}
window.saveWork=()=>{
 const d=record();if(!changeDrafts(list=>[d,...list.filter(x=>x.id!==id)]))return
 clearTimeout(timer);clean=kept=sign();dropWip(id);resume.innerHTML='';$('autosave').textContent=''
 page='draft'+id;history.replaceState(null,'','#p'+page);$('shelf').textContent='我的展覽 · '+drafts.length
 $('result').innerHTML='已儲存在這個瀏覽器。'+btn('預覽展覽',"go('exhibit')")
}
window.outJSON=()=>{let url=URL.createObjectURL(new Blob([JSON.stringify(record(),null,2)],{type:'application/json'}));download(fileTag($('code').value)+'-魚作品.json',url);setTimeout(()=>URL.revokeObjectURL(url),5000)}
// Keep the two-sided editing atlas and JSON intact. Only the PNG print products use the front half.
function printSize(){
 const x=$('cmW'),y=$('cmH'),demo=!x.value&&!y.value,w=demo?16:+x.value,h=demo?16:+y.value
 if(x.validity.badInput||y.validity.badInput||w<.01||h<.01||w>29.7||h>21)throw Error('請在加工展開圖欄位填入寬與總高，最大 29.7 × 21 公分。')
 return {w,h,demo,W:Math.max(1,Math.round(300*w/2.54)),H:2*Math.max(1,Math.round(150*h/2.54))}
}
function mirroredPNG(dim){
 const {W,H}=dim,c=document.createElement('canvas');c.width=W;c.height=H
 const g=c.getContext('2d',{alpha:false});g.fillStyle='#fff';g.fillRect(0,0,W,H)
 g.imageSmoothingQuality='high'
 g.drawImage(preview,0,0,1024,512,0,0,W,H/2)
 const pixels=g.getImageData(0,0,W,H/2),out=g.createImageData(W,H/2)
 const stride=W*4
 for(let y=0;y<H/2;y++)out.data.set(pixels.data.subarray(y*stride,(y+1)*stride),(H/2-y-1)*stride)
 g.putImageData(out,0,H/2)
 return c
}
function refreshPattern(){
 if(!$('pngPanel')?.open)return
 try{
  const d=printSize(),a=$('pngPreview'),r=Math.min(1,380/d.W,540/d.H)
  const W=Math.max(1,Math.round(d.W*r)),H=2*Math.max(1,Math.round(d.H*r/2))
  a.width=W;a.height=H;a.getContext('2d').drawImage(mirroredPNG({W,H}),0,0)
  $('pngCaption').textContent=(d.demo?'示意尺寸，非實物 · ':'')+d.w+' × '+d.h+' cm　／　'+d.W+' × '+d.H+' px'
 }catch(e){$('pngPreview').width=1;$('pngCaption').textContent=e.message}
}
$('pngPanel').ontoggle=refreshPattern
for(const k of ['cmW','cmH','lockPDF'])$(k).addEventListener(k==='lockPDF'?'change':'input',refreshPattern)
function sheetPNG(pattern,dim){
 const c=document.createElement('canvas');c.width=3508;c.height=2480
 const g=c.getContext('2d')
 function box(x,y,w,h,col,r=0){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=col;g.fill()}
 function text(t,x,y,size,max,col='#103c51',weight=600){g.fillStyle=col;g.font=weight+' '+size+'px "Noto Sans CJK TC","Microsoft JhengHei",sans-serif';g.fillText(t,x,y,max)}
 const teal='#086c71',pale='#e9f5f2'
 box(0,0,3508,2480,'white')
 box(144,135,29,141,'#f1ae43',14)
 text('鯉藝時光館',222,206,80,700)
 text('GLASS FISH ART JOURNEY',225,275,35,750,teal)
 text('我的玻璃魚學習單',1103,249,96,1260)
 text($('code').value.trim()||'作品編號 __________',2510,234,56,824,teal)
 box(144,341,3220,5,'#a5cdca')
 box(144,401,1140,1780,pale,56)
 const ratio=Math.min(1,1030/pattern.width,1650/pattern.height)
 const W=Math.max(1,Math.round(pattern.width*ratio)),H=2*Math.max(1,Math.round(pattern.height*ratio/2))
 const art=ratio===1?pattern:mirroredPNG({W,H})
 g.drawImage(art,Math.round(714-W/2),1291-H/2)
 text('魚身展開圖　·　上下鏡射'+(ratio<1?'（縮圖）':dim.demo?'（示意）':''),264,2283,48,1000,teal)
 text('藝術風格',1440,491,49,330,teal)
 text(names[i],1755,504,74,1585)
 text('魚尾材質　'+materials[$('material').value]+'　　　'+(dim.demo?'示意尺寸':'圖案尺寸')+'　'+dim.w+' × '+dim.h+' cm',1440,617,48,1850)
 labels.forEach((l,j)=>{
  const top=722+j*476
  box(1440,top,104,89,teal,26);text('0'+(j+1),1457,top+63,48,82,'white')
  text(l,1590,top+69,62,1650)
  const rows=Array.from($('line'+j).value.replace(/\s+/g,' ').trim())
  for(let k=0;k<3;k++){
   let y=top+188+99*k
   text(rows.slice(k*26,k*26+26).join(''),1450,y,56,1860,'#183e4a',400)
   box(1440,y+29,1914,3,'#b9d4d2')
  }
 })
 text('參考作品　'+data[i].works[0].title,1440,2225,46,1870,teal)
 text('僅供裝飾　／　禁止切割、鑽孔或磨削玻璃',1440,2316,43,1850,'#475d66',400)
 return c
}
window.outPNG=async(pure=false)=>{
 visible=true;refresh()
 const msg=$('pngResult')
 try{
  paint()
  const dim=printSize(),pattern=mirroredPNG(dim),canvas=pure?pattern:sheetPNG(pattern,dim)
  const blob=await png300(canvas),url=URL.createObjectURL(blob)
  download(fileTag($('code').value)+'-'+(pure?'純加工圖-'+(dim.demo?'示意非實物':dim.w+'x'+dim.h+'cm'):'魚學習單-A4')+'.png',url)
  setTimeout(()=>URL.revokeObjectURL(url),60000)
  msg.textContent=(pure?'純加工圖':'魚學習單')+'已產生 · '+canvas.width+' × '+canvas.height+' px · 300 dpi'
 }catch(e){msg.textContent=e.message}
}}
async function png300(c){
 const blob=await new Promise(ok=>c.toBlob(ok,'image/png'))
 const bytes=new Uint8Array(await blob.arrayBuffer()),reader=new DataView(bytes.buffer)
 // PNG pHYs: 11811 pixels/metre in each direction. Replace browser density metadata.
 const chunk=new Uint8Array(21),dv=new DataView(chunk.buffer)
 dv.setUint32(0,9);chunk.set([112,72,89,115],4)
 dv.setUint32(8,11811);dv.setUint32(12,11811);chunk[16]=1
 let crc=0xffffffff
 for(let n=4;n<17;n++){crc^=chunk[n];for(let b=0;b<8;b++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 dv.setUint32(17,~crc)
 const parts=[bytes.subarray(0,33),chunk]
 for(let off=33;off<bytes.length;){
  let next=off+12+reader.getUint32(off)
  if(reader.getUint32(off+4)!==0x70485973)parts.push(bytes.subarray(off,next))
  off=next
 }
 return new Blob(parts,{type:'image/png'})
}
function removeDraft(id){if(confirm('確定要刪除此本機草稿？')&&changeDrafts(list=>list.filter(d=>d.id!==id))){dropWip(id);route()}}
function neighbor(i,offset){
 let ids=data.map((d,j)=>j).filter(j=>hall(j)===hall(i)).sort((a,b)=>data[a].rank-data[b].rank)
 return ids[(ids.indexOf(i)+ids.length+offset)%ids.length]
}
function browse(p){
 const time=p==='time',start=time?1:Number(p[4])+1||0
 $('app').innerHTML='<div class="row"><h1 style="margin-right:auto">'+(time?'藝術時光軸':'玻璃魚展廳')+'</h1>'+btn('混搭實驗室',"go(\'mix\')",'hot')+'</div><p>'+(time?'挑一條路線，由早到晚看。藝術傳統會重疊，排列依代表時期。':'選一座展廳，再用關鍵字找畫家、材料或作品。')+'</p><div class="row filters"><select id="room" aria-label="展廳">'+opts(['全部展廳',...halls].slice(0,time?3:5),start)+'</select><select id="era" aria-label="時代或組合"></select><select id="kind" aria-label="技法"></select><select id="tail" aria-label="尾材">'+opts(['所有尾材','竹','布','塑膠'],0)+'</select><input type="search" id="q" placeholder="找作品、年代或技法"></div><div id="count" role="status"></div>'+(time?'<section id="cards"></section>':'<section class="grid" id="cards"></section>')+'<button class="hot" id="nextBatch">再看下一批 ↓</button>'
 const room=$('room'),era=$('era'),kind=$('kind'),tail=$('tail'),q=$('q'),next=$('nextBatch')
 if(time)room.options[0].disabled=true
 let limit=12,pool,eras,kinds
 const back=hallState?.p===p?hallState:null
 function reset(){
 pool=data.map((_,j)=>j).filter(j=>!+room.value||data[j].room===+room.value-1).sort((a,b)=>data[a].room-data[b].room||data[a].rank-data[b].rank)
 eras=['全部時代或組合',...new Set(pool.map(j=>data[j].era))]
 kinds=['全部技法與類別',...new Set(pool.map(j=>data[j].category))]
 era.innerHTML=opts(eras,0);kind.innerHTML=opts(kinds,0);limit=12;drawList()
 }
 function drawList(){
 let list=pool.filter(i=>{let d=data[i];return (!+era.value||d.era===eras[era.value])&&(!+kind.value||d.category===kinds[kind.value])&&tails[i].includes(['','竹','布','塑膠'][tail.value])&&[d.id,d.zhName,d.enName,d.history,d.place,d.period,d.method,d.category,d.artists.join(),d.works[0].title].join(' ').toLowerCase().includes(q.value.trim().toLowerCase())})
 if(time)limit=list.length
 hallLimit=limit
 const card=j=>btn('<small>'+data[j].period+' · '+data[j].category+'</small>'+img(j)+num(j)+'　'+names[j]+'<small>'+hall(j)+' · '+tails[j]+'尾</small>','go('+j+')','tile')
 // The timeline is one rail with a stop per era. Halls stay a plain grid.
 $('cards').innerHTML=(time?[...new Set(list.map(j=>data[j].era))].map((e,n)=>{const own=list.filter(j=>data[j].era===e);return '<section class="epoch"><h2>'+e+'<small>第 '+(n+1)+' 站 · '+own.length+' 件</small></h2><div class="grid">'+own.map(card).join('')+'</div></section>'}):list.slice(0,limit).map(card)).join('')||'沒有符合條件的展品，請調整搜尋。'
 $('count').textContent='AI 設計示意　／　已顯示 '+Math.min(list.length,limit)+' 件，共 '+list.length+' 件'
 next.hidden=list.length<=limit
 }
 room.onchange=reset;era.onchange=kind.onchange=tail.onchange=q.oninput=()=>{limit=12;drawList()}
 next.onclick=()=>{limit+=12;drawList()}
 if(back)room.value=back.room
 reset()
 if(back){for(const [el,k] of [[era,'era'],[kind,'kind'],[tail,'tail'],[q,'q']])el.value=back[k];limit=back.limit;drawList();scrollTo(0,back.scroll)}
}
function mix(){
 $('app').innerHTML='<h1>混搭實驗室</h1><p>選一組已設計的搭配，轉動觀察兩種材料的交界。想一想，先包哪一層才能把另一層固定？</p><div class="pair"><section class="case"><div id="mixView"></div></section><section class="card"><select aria-label="混搭組合" id="mixSelect">'+opts(names.slice(78),0)+'</select><div id="recipe"></div></section></div>'
 const sel=$('mixSelect');let old
 sel.onchange=()=>{if(old){views.splice(views.indexOf(old),1);old.dispose()}let i=78+Number(sel.value),d=data[i];old=stage(i,'mixView');$('recipe').innerHTML='<h2>'+d.zhName+'</h2>'+d.history+'<p class="note">'+d.method+'</p>'+btn('聆聽這件作品','go('+i+')','hot')+btn('並排比較',"go(\'compare"+i+"\')")};sel.onchange()
}
// One A4 landscape page, byte offsets calculated after encoding every PDF object.
async function rgbPage(canvas){
 const jpeg=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.975))
 if(!jpeg)throw Error('image')
 const parts=[],offset=[0];let length=0
 function put(s){let b=typeof s==='string'?new TextEncoder().encode(s):s;parts.push(b);length+=b.size??b.byteLength}
 function obj(n,s){offset[n]=length;put(n+' 0 obj\n'+s+'\nendobj\n')}
 put('%PDF-1.4\n%âãÏÓ\n')
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
 obj(2,'<< /Type /Pages /Count 1 /Kids [3 0 R] >>')
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.88976 595.27559] /Resources << /XObject << /Art 5 0 R >> >> /Contents 4 0 R >>')
 let draw='q\n841.88976 0 0 595.27559 0 0 cm\n/Art Do\nQ\n'
 obj(4,'<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream')
 offset[5]=length
 put('5 0 obj\n<< /Type /XObject /Subtype /Image /Width 3508 /Height 2480 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.size+' >>\nstream\n')
 put(jpeg);put('\nendstream\nendobj\n')
 const xref=length
 put('xref\n0 6\n0000000000 65535 f \n')
 for(let n of offset.slice(1))put(String(n).padStart(10,'0')+' 00000 n \n')
 put('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n')
 return new Blob(parts,{type:'application/pdf'})
}
function pdfPanel(){
 return '<details class="printbox fold" open><summary>列印與 PDF</summary><div class="row"><select id="layoutPDF" aria-label="PDF 版面"><option value="flat">加工展開圖 PDF</option><option value="sheet">3D 作品單</option><option value="art">3D 純作品無文字</option></select><button id="savePDF" class="hot">下載彩色 PDF</button></div><div id="flatOptions"><small>取正面圖案上下鏡射，魚頭朝左。背面獨有筆畫、立體包覆與外接尾材不印入展開圖。</small><div class="row"><label>頭尾長 <input id="cmW" value="7.2" type="number" min="0.01" step="0.01" placeholder="公分"></label><label>環繞總寬 <input id="cmH" value="13.6" type="number" min="0.01" step="0.01" placeholder="公分"></label></div><div class="row"><label><input type="checkbox" id="lockPDF" checked>保持比例</label><label><input type="checkbox" id="axisPDF">水平中線</label><label><input type="checkbox" id="trimPDF">裁切線</label><label><input type="checkbox" id="marginPDF" checked>保留 1 cm 白邊</label></div></div><div hidden id="fieldsPDF"><input id="titlePDF" aria-label="作品名" placeholder="作品名（可留白）" maxlength="24"><input id="datePDF" aria-label="日期" type="date"></div><small id="statusPDF" role="status">橫式白底 · 上方正面，下方背面</small></details>'
}
function bindPDF(getModel){
 const button=$('savePDF'),status=$('statusPDF'),layout=$('layoutPDF')
 const W=$('cmW'),H=$('cmH'),lock=$('lockPDF')
 function hint(){
  $('fieldsPDF').hidden=layout.value!=='sheet'
  $('flatOptions').hidden=layout.value!=='flat'
  status.textContent=layout.value!=='flat'?'A4 橫式 · 上正面，下背面':!W.value&&!H.value?'示意尺寸、非實物尺寸（16 × 16 cm）':'環繞總寬含上下兩半。請用 100% 實際大小列印。'
 }
 W.oninput=()=>{if(lock.checked)H.value=W.value?+(+W.value*136/72).toFixed(4):"";hint()}
 H.oninput=()=>{if(lock.checked)W.value=H.value?+(+H.value*72/136).toFixed(4):"";hint()}
 lock.onchange=()=>{if(lock.checked)W.value?W.oninput():H.oninput();hint()}
 layout.onchange=hint;hint()
 button.onclick=async()=>{
  const {view,i,preview,code}=getModel(),prefix=code==null?'GlassFish-v2.2-'+num(i):fileTag(code),sheet=layout.value==='sheet',title=$('titlePDF').value.trim(),date=$('datePDF').value
  if(layout.value==='flat'){
   const demo=!W.value&&!H.value,margin=$('marginPDF').checked?1:0,w=demo?16:+W.value,h=demo?16:+H.value
   if(W.validity.badInput||H.validity.badInput||w<.01||h<.01){status.textContent='請填好寬與總高，單位為公分，兩欄都留空則用示意尺寸。';return}
   if(w>29.7-2*margin||h>21-2*margin){status.textContent='超出 A4 可用範圍 '+(margin?'27.7 × 19':'29.7 × 21')+' cm，未縮放或下載。請調整尺寸或白邊。';return}
   button.disabled=true
   try{
    let file=await flatFile(preview||frontArt(i),w,h,$('axisPDF').checked,$('trimPDF').checked,demo)
    let url=URL.createObjectURL(file)
    download(prefix+'-加工展開圖-'+(demo?'示意非實物':w+'x'+h+'cm')+'.pdf',url)
    setTimeout(()=>URL.revokeObjectURL(url),60000)
    status.textContent=(demo?'示意尺寸、非實物尺寸。':w+' × '+h+' cm。')+'已產生 PDF，請以 100% 列印，勿縮放。'
   }catch(e){console.error(e);status.textContent='展開圖輸出失敗，請先儲存作品再試。'}finally{button.disabled=false}
   return
  }
  if(!view){status.textContent='需要啟用 WebGL 才能輸出 3D 作品，請改用支援的瀏覽器。';return}
  button.disabled=true;status.textContent='正在繪製正面與背面…'
  let c=document.createElement('canvas')
  try{
   await new Promise(ok=>requestAnimationFrame(()=>setTimeout(ok,0)))
   if(!button.isConnected)return
   c.width=3508;c.height=2480
   const g=c.getContext('2d',{alpha:false})
   g.fillStyle='white';g.fillRect(0,0,c.width,c.height)
   view.printPair(g,sheet)
   if(sheet){
    function textAt(t,x,y,size,w,color='#123e55'){g.fillStyle=color;g.font='bold '+size+'px "Noto Sans CJK TC","Microsoft JhengHei",sans-serif';g.fillText(t,x,y,w)}
    function rule(x,y,w){g.fillStyle='#9dc8c7';g.fillRect(x,y,w,3)}
    textAt('鯉藝時光館',142,177,73,500);textAt('作品名',818,173,46,210)
    textAt(title,1015,170,50,1310);rule(1000,193,1370)
    textAt('日期',2560,173,46,152);textAt(date,2740,170,50,610);rule(2710,193,640)
    for(let j=0;j<2;j++){
     let y=760+j*1030;g.fillStyle='#0e7376';g.fillRect(150,y-48,13,62)
     textAt(j?'背面':'正面',196,y,49,180,'#0e7376')
    }
    g.fillStyle='#0e7376';g.fillRect(2790,392,13,62);textAt('尾部',2836,440,49,180,'#0e7376')
    rule(150,1251,3200)
    textAt('風格參考　'+names[i],150,2333,46,2050)
    textAt('玻璃魚創作  /  '+num(i),2780,2333,40,565,'#0e7376')
   }
   const file=await rgbPage(c),url=URL.createObjectURL(file)
   download(prefix+(sheet?'-作品單':'-純作品')+'.pdf',url)
   setTimeout(()=>URL.revokeObjectURL(url),60000)
   status.textContent='PDF 已產生，請到下載資料夾查看。'
  }catch(e){console.error(e);status.textContent='無法輸出，請確認 WebGL 已啟用，儲存草稿後重新開啟再試。'}
  finally{c.width=c.height=1;button.disabled=false}
 }
}
// Flat template. Copy rows, never reverse columns. The PDF matrix alone controls physical size.
async function flatFile(source,w,h,guide,trim,demo){
 const half=document.createElement('canvas');half.width=1024;half.height=512
 const g=half.getContext('2d');g.fillStyle='white';g.fillRect(0,0,1024,512)
 g.drawImage(source,0,0,1024,512,0,0,1024,512)
 let rgba=g.getImageData(0,0,1024,512).data,raw=new Uint8Array(1024*1024*3)
 for(let y=0;y<512;y++){
  let j=y*3072
  for(let i=y*4096;i<(y+1)*4096;i+=4){raw[j++]=rgba[i];raw[j++]=rgba[i+1];raw[j++]=rgba[i+2]}
  raw.copyWithin((1023-y)*3072,y*3072,j)
 }
 const unit=72/2.54,pw=29.7*unit,ph=21*unit,dx=w*unit,dy=h*unit,x=(pw-dx)/2,y=(ph-dy)/2
 let ops='q '+dx+' 0 0 '+dy+' '+x+' '+y+' cm /Art Do Q\n'
 if(guide)ops+='q 0.18 0.28 0.3 RG 0.5 w [5 4] 0 d '+x+' '+ph/2+' m '+(x+dx)+' '+ph/2+' l S Q\n'
 if(trim)ops+='q 0.3 G 0.35 w '+x+' '+y+' '+dx+' '+dy+' re S Q\n'
 if(!demo&&h<=16.5){
  let mid=pw/2
  ops+='q 0.16 G 0.6 w '+(mid-2.5*unit)+' 47 m '+(mid+2.5*unit)+' 47 l S '+(mid-2.5*unit)+' 42 m '+(mid-2.5*unit)+' 52 l S '+(mid+2.5*unit)+' 42 m '+(mid+2.5*unit)+' 52 l S Q\n'
 }
 if(demo||h<=16.5){
  let label=document.createElement('canvas');label.width=1600;label.height=76
  let z=label.getContext('2d');z.fillStyle='white';z.fillRect(0,0,1600,76);z.font='40px sans-serif';z.textAlign='center';z.fillStyle='#435866'
  z.fillText(demo?'示意尺寸、非實物尺寸　｜　16 × 16 cm　｜　列印選 100% 實際大小':'校準線 50 mm　｜　實際大小／100%，不要使用配合頁面',800,53)
  let bits=z.getImageData(0,0,1600,76).data,hex=''
  for(let j=0;j<bits.length;j+=4)hex+=bits[j].toString(16).padStart(2,'0')
  ops+='q 350 0 0 16.625 '+((pw-350)/2)+' 22 cm BI /W 1600 /H 76 /CS /G /BPC 8 /F /AHx ID\n'+hex+'>\nEI Q\n'
 }
 return pdfImage(raw,ops)
}
async function pdfImage(raw,ops){
 let bytes=new Blob([raw]),filter=''
 if(window.CompressionStream){
  bytes=await new Response(bytes.stream().pipeThrough(new CompressionStream('deflate'))).blob()
  filter='/Filter /FlateDecode'
 }
 const parts=[],offset=[0];let n=0
 function add(t){let b=typeof t==='string'?new TextEncoder().encode(t):t;parts.push(b);n+=b.size??b.byteLength}
 function obj(k,s){offset[k]=n;add(k+' 0 obj\n'+s+'\nendobj\n')}
 add('%PDF-1.4\n%âãÏÓ\n')
 obj(1,'<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None >> >>')
 obj(2,'<< /Type /Pages /Count 1 /Kids [3 0 R] >>')
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.889764 595.275591] /Resources << /XObject << /Art 5 0 R >> >> /Contents 4 0 R >>')
 obj(4,'<< /Length '+ops.length+' >>\nstream\n'+ops+'endstream')
 offset[5]=n;add('5 0 obj\n<< /Type /XObject /Subtype /Image /Width 1024 /Height 1024 /ColorSpace /DeviceRGB /BitsPerComponent 8 '+filter+' /Length '+bytes.size+' >>\nstream\n')
 add(bytes);add('\nendstream\nendobj\n')
 let start=n;add('xref\n0 6\n0000000000 65535 f \n')
 for(let a of offset.slice(1))add(String(a).padStart(10,'0')+' 00000 n \n')
 add('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n')
 return new Blob(parts,{type:'application/pdf'})
}
function frontArt(i){
 let a=document.createElement('canvas');a.width=1024;a.height=512
 let g=a.getContext('2d');g.translate(0,512);g.scale(1,-1);g.drawImage(skin(i),0,512,1024,512,0,0,1024,512)
 return a
}
