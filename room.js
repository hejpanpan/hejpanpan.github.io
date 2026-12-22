const data=[
['lamp',76,0,10,14,'吊灯','夜间照明','调节工作室的亮度，回到房间查看效果。','<input type=range min=45 max=120 value=100 aria-label="亮度" oninput="document.querySelector(&quot;section&quot;).style.filter=\'brightness(\'+this.value+\'%)\'">'],
['seat',38,70,11,25,'圆凳','坐下之后','换一个坐姿，再看看窗外。身体的位置改变了，眼前的世界有什么不同？','<a href="#explore">读一读身体与经验</a>'],
['bin',23,74,8,15,'纸篓','丢掉一句话','写下想放下的念头。这里的文字不会保存。','<textarea rows=3 aria-label="草稿"></textarea><button onclick="this.previousSibling.value=\'\';this.textContent=\'已丢进纸篓\'">丢掉</button>'],
['crystal',6,41,6,9,'水晶','随机漫游','让水晶替你挑一件物品。','<button onclick="location.hash=data[Math.floor(Math.random()*(data.length-6)+6)][0]">随机探索</button>'],
['records',77,65,11,14,'唱片架','聆听练习','先听十秒钟最近的声音，再试着分辨最远的声音。','<a href="#music">打开唱片机</a>'],
['lantern',6,26,6,12,'方灯','阅读角','从一个问题开始今晚的阅读。','<a href="profile.html#about">从问题出发，保持开放</a>'],
['about',34,42,11,22,'电脑','关于 Pan','我是 Pan，一名独立研究者。在哲学、身体经验与创造性实践之间，探索我们如何认识自己、理解世界，并寻找归属。','<a href="profile.html">阅读完整双语介绍 / About & Practice</a>'],
['explore',4,10,17,16,'书架','身体与经验','从现象学、哲学与个人经验出发，思考感知、身体与自我的关系。','试着闭上眼，用手摸一摸书脊。还没有看见书名之前，你已经知道了什么？'],
['world',6,51,7,15,'地球仪','知识与归属','通过宗教、文化与身份的视角，探索知识、差异与归属的可能。','如果要在地图上标出「家」，你会画一个点、一条路，还是一片区域？'],
['practice',77,15,22,29,'照片墙','正在探索','身体、身份与归属 · 围绕身体经验、自我认知与社会规范展开阅读和提问。','<a href="#memory">记忆宫殿与语言学习</a><br><a href="#fiber">纤维、身体与创作</a>'],
['notes',48,58,12,8,'手账','雨夜手记','此刻，什么问题还留在脑海里？','<textarea rows=6 placeholder="写在这里…" aria-label="手记"></textarea><small id=status>仅保存在这台设备的当前浏览器中</small>'],
['music',73,45,21,18,'唱片机','窗边雨声','一段实时合成的雨声。离开这个页面，声音就会停下来。','<button id=play>播放雨声</button>'],
['rest',72,80,20,17,'睡猫','休息一分钟','把视线从屏幕移开，听听房间里最远的声音。','<h1 id=time>01:00</h1><button id=start>开始休息</button>'],
['city',29,6,45,31,'窗户','雨夜观察','从最近的屋顶看到最远的塔尖。哪些灯光让你觉得那里有人？','<div style="aspect-ratio:3;background:url(room.png) 51% 10%/210%"></div>'],
['photo',13,30,7,9,'相机','取景练习','拖动滑块，在同一个房间里寻找不同的画面。','<div id=frame style="aspect-ratio:1.6;background:url(room.png) center/260%"></div><input aria-label="取景位置" style="width:100%" type=range>'],
['memory',21,53,9,12,'书堆','记忆宫殿与语言学习','把三个词放进房间，再合上提示，沿着书架、电脑、窗户的顺序回忆。','<details><summary>查看词卡</summary>书架 · spine 书脊<br>电脑 · cursor 光标<br>窗户 · skyline 天际线</details>'],
['fiber',8,80,12,13,'编织篮','纤维、身体与创作','以编织和材料实践，思考身体、触觉与创造之间的联系。','找一块织物，分别顺着经线和纬线轻轻拉动。手指感受到的阻力有什么差异？'],
['light',50,38,11,19,'台灯','创造与媒介','在文字、游戏与纤维材料之间，寻找让思想变得可感的形式。','<a href="#notes">写一段文字</a><a href="#memory">做一次记忆练习</a><a href="#fiber">触摸材料</a>'],
['coffee',45,50,4,12,'咖啡杯','咖啡时间','如果暂时不用回答任何人的期待，你会把今晚留给什么？','<a href="#notes">记下答案</a>'],
['plant',65,66,9,21,'绿植','缓慢观察','选一片叶子，观察它的轮廓。试着用一句话描述它，避开「绿色」和「植物」。','<a href="#notes">写下观察</a>'],
['flower',61,44,7,18,'花瓶','花枝速写','沿着花枝的方向，用手指或鼠标画一条连续的线。','<canvas width=800 height=420 style="width:100%;background:#09091b;touch-action:none"></canvas><button id=clear>清空画布</button>'],
['archive',55,67,10,20,'抽屉','工作室档案','研究、互动游戏和材料实践的双语索引。','<a href="profile.html#practice">查看全部实践 / Practice</a>']
]
const $=s=>document.querySelector(s),room=$('section'),page=$('article'),seen=new Set
data.push(['pc',0,0,0,0,'电脑','Pan OS','', ''],['desk',0,0,0,0,'书桌','书桌布置','拖动桌沿或桌腿移动整张桌子。','<button onclick="move(28,44)">恢复原位</button>'],['vine',0,0,0,0,'藤蔓','成长记录','记录一次微小的变化。',''],['vase',0,0,0,0,'樱花','花期','收藏这个季节的片段。',''],['curtain',0,0,0,0,'窗帘','窗边收藏','留下一段窗边的记忆。',''],['keys',0,0,0,0,'键盘','文字练习','用三个词写下此刻的房间。',''],['box',0,0,0,0,'礼盒','小小收藏','保存一份想送给未来的礼物。',''])
data[1][5]='小兔';data[2][5]='收纳盒';data[3][8]='<button onclick="location.hash=data[6+Math.floor(Math.random()*16)][0]">随机探索</button>';data[5][5]='星星灯';data[16][5]='蝴蝶结'
const coords=[[27,1,8,14],[5,12,5,10],[16,25,4,8],[14,34,5,11],[82,58,17,13],[15,13,5,9],[10,12,5,10],[1,46,18,11],[2,34,6,11],[83,6,16,32],[70,32,18,13],[82,41,11,15],[83,75,16,18],[36,4,32,49],[5,25,6,8],[17,23,15,20],[6,60,6,8],[5,2,21,20],[61,29,9,12],[1,75,11,22],[84,14,13,18],[67,52,22,40],[33,3,27,34],[32,48,24,11],[0,0,8,12],[93,38,6,18],[20,13,5,33],[34,39,30,8],[15,59,4,8]]
const floating=[10,15,17,18,20,21,22,23,27]
let power=false, powerTimer=null
room.innerHTML='<div style="position:absolute;inset:4% 24% 46% 26%;overflow:hidden">'+Array.from({length:110},()=>'<i style="left:'+Math.random()*100+'%;animation-delay:-'+Math.random()+'s"></i>').join('')+'</div><div id=desk><div id=screen>⏻</div><div class="fx glow" style="inset:4% 70% 70% 13%"></div><div class=fx style="left:63%;top:21%">♨</div></div><div class=fx style="left:88%;top:72%">z Z</div>'
const desk=$('#desk')
for(let [i,d] of data.entries()){
let [x,y,w,h]=coords[i],a=document.createElement('a');a.className='hot';a.href='#'+d[0];a.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';a.innerHTML='<span>'+d[5]+'</span>';(floating.includes(i)?desk:room).append(a)}
for(let [x,y] of [[27,4],[31,7],[69,5],[73,8],[14,36],[94,48]])room.insertAdjacentHTML('beforeend','<div class="fx glow" style="left:'+x+'%;top:'+y+'%;width:6%;height:10%;animation-delay:-'+Math.random()*2+'s"></div>')
function move(x,y){desk.style.left=Math.min(48,Math.max(8,x))+'%';desk.style.top=Math.min(48,Math.max(25,y))+'%';try{localStorage.deskPos=JSON.stringify([x,y])}catch{}}
try{move(...JSON.parse(localStorage.deskPos))}catch{move(28,44)}
let drag,slid=false
desk.onpointerdown=e=>{slid=false;if(e.target.closest('a')&&!e.target.closest('[href="#desk"]'))return;drag=[e.clientX,e.clientY,desk.offsetLeft,desk.offsetTop];e.target.setPointerCapture(e.pointerId)}
desk.onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.hypot(dx,dy)>4)slid=true;if(slid)move(100*(drag[2]+dx)/room.clientWidth,100*(drag[3]+dy)/room.clientHeight)}
desk.onpointerup=desk.onpointercancel=()=>drag=null
desk.onclick=e=>{if(slid){e.preventDefault();slid=false}}
function computer(){
let screen=$('#screen');screen.classList.toggle('on',power);screen.textContent=power?'♥ PAN':'⏻'
data[22][8]=power?'<div class=files>'+[['about','关于我'],['practice','研究'],['notes','手记'],['flower','画稿'],['archive','档案'],['music','音乐']].map(([k,n])=>'<a class=folder href="#'+k+'">'+n+'</a>').join('')+'</div><button onclick="setComputerPower(false)">⏻ 关机</button>':'<p>电脑已关闭</p><button onclick="setComputerPower(true)">⏻ 开机</button>'
}
function setComputerPower(next){
 if(powerTimer!==null || next===power)return
 const screen=$('#screen'), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 screen.classList.add(next?'starting':'stopping')
 page.innerHTML='<aside><div class="crt '+(next?'crt-start':'crt-stop')+'" role="status"><div class="crt-content"><small>PAN / STUDIO OS</small><h1>'+(next?'正在开机':'正在关机')+'</h1><div class="crt-track"><div class="crt-progress"></div></div><p>'+(next?'载入工作室桌面…':'正在关闭桌面…')+'</p></div></div></aside>'
 powerTimer=setTimeout(()=>{
  power=next;powerTimer=null
  screen.classList.remove('starting','stopping')
  render()
  if(location.hash==='#pc')$('aside .folder, aside button')?.focus()
 },reduced?0:next?1500:950)
}
function edit(id){
let box=document.createElement('div');box.innerHTML='<p class=entry></p><details><summary>＋ 添加或编辑内容</summary><textarea rows=4 placeholder="写下文字或链接"></textarea><button>保存到本机</button> <small>仅当前浏览器可见</small></details>'
$('aside').insertBefore(box,$('nav'));let field=box.querySelector('textarea'),out=box.firstChild
try{out.textContent=field.value=localStorage['pan.item.'+id]||''}catch{}
box.querySelector('button').onclick=()=>{try{localStorage['pan.item.'+id]=out.textContent=field.value;box.querySelector('details').open=false}catch{box.querySelector('small').textContent='保存失败，请复制内容'}}
if(power&&id!='pc')$('nav').insertAdjacentHTML('afterbegin','<a href="#pc">电脑桌面</a>')
}
function layout(){let m=$('main');m.scrollLeft=(m.scrollWidth-m.clientWidth)/2;$('#tip').textContent=m.scrollWidth>m.clientWidth?'左右滑动 · 拖桌沿移动':'点物件探索 · 拖桌沿移动 · 点电脑开机'}
layout();onresize=layout
let sound,timer
function render(){
computer()
sound?.close();sound=null;clearInterval(timer)
let id=location.hash.slice(1),d=data.find(x=>x[0]===id)
if(d)seen.add(id)
$('#count').textContent='已探索 '+seen.size+' / '+data.length
page.hidden=!d&&id!='map'
document.title=(d?.[6]||'雨夜工作室')+' · Pan'
if(page.hidden){page.innerHTML='';return}
page.innerHTML='<aside><a class=back href="#">返回工作室</a><h1>'+(d?d[6]:'物件目录')+'</h1>'+(d?'<small>Pan / '+d[5]+'</small><p>'+d[7]+'</p>'+d[8]+'<nav><a href="#map">物件目录</a><a href="#'+data[(data.indexOf(d)+1)%data.length][0]+'">下一件 · '+data[(data.indexOf(d)+1)%data.length][5]+'</a></nav>':data.map(x=>'<div><a href="#'+x[0]+'">'+(seen.has(x[0])?'◆':'◇')+' '+x[5]+'　'+x[6]+'</a></div>').join(''))+'</aside>'
if(d)edit(id)
page.scrollTop=0;$('.back',page);$('aside a').focus()
if(id=='notes'){let el=$('textarea');try{el.value=localStorage.panNote||''}catch{}el.oninput=()=>{try{localStorage.panNote=el.value;$('#status').textContent='已保存到本机'}catch{$('#status').textContent='无法保存，请复制文字'}}}
if(id=='photo')$('input').oninput=e=>$('#frame').style.backgroundPosition=e.target.value+'% 50%'
if(id=='rest')$('#start').onclick=e=>{clearInterval(timer);let n=60;e.target.textContent='重新开始';$('#time').textContent='01:00';timer=setInterval(()=>{n--;$('#time').textContent=n?'00:'+String(n).padStart(2,'0'):'休息结束';if(!n)clearInterval(timer)},1000)}
if(id=='music')$('#play').onclick=e=>{if(sound){sound.close();sound=null;e.target.textContent='播放雨声';return}let a=sound=new AudioContext,b=a.createBuffer(1,a.sampleRate*5,a.sampleRate),v=b.getChannelData(0),s=a.createBufferSource(),z=0;for(let i=0;i<v.length;i++)v[i]=z=.92*z+.036*(Math.random()-.5);s.buffer=b;s.loop=true;s.connect(a.destination);s.start();e.target.textContent='停止雨声'}
if(id=='flower'){let c=$('canvas'),g=c.getContext('2d');g.strokeStyle='#ffacd8';g.lineWidth=5;c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);g.beginPath();g.moveTo(e.offsetX*800/c.clientWidth,e.offsetY*420/c.clientHeight)};c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId)){g.lineTo(e.offsetX*800/c.clientWidth,e.offsetY*420/c.clientHeight);g.stroke()}};$('#clear').onclick=()=>g.clearRect(0,0,800,420)}
}
onhashchange=()=>{
 if(powerTimer!==null){
  clearTimeout(powerTimer);powerTimer=null
  power=$('#screen').classList.contains('starting')
  $('#screen').classList.remove('starting','stopping')
 }
 render()
};onkeydown=e=>{if(e.key=='Escape')location.hash=''};render()
