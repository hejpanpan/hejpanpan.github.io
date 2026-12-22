// 两层画布共用同一像素密度，书桌仍可独立移动。
const layers=[['room',room],['desk',desk]].map(([name,parent])=>{
 const art=document.createElement('canvas'),img=new Image()
 art.className='art';parent.prepend(art)
 img.onload=paint;img.src=name+'.png'
 return {art,img,name}
})
function paint(){
 const width=Number($('#res').value)
 $('#resVal').value=width+' px'
 for(const {art,img,name} of layers){
  if(!img.naturalWidth)continue
  art.width=name==='room'?width:Math.round(width*.44)
  art.height=Math.round(art.width*img.naturalHeight/img.naturalWidth)
  art.getContext('2d').drawImage(img,0,0,art.width,art.height)
 }
}
function tint(){
 const value=$('#sat').value
 document.documentElement.style.setProperty('--sat',value/100)
 $('#satVal').value=value+'%'
}
$('#sat').oninput=tint;$('#res').oninput=paint;tint();paint()
$('#reset').onclick=()=>{$('#sat').value=24;$('#res').value=320;tint();paint()}
$('#marks').onclick=e=>{
 const on=room.classList.toggle('marked')
 e.target.setAttribute('aria-pressed',on);e.target.textContent=on?'隐藏互动点':'显示互动点'
}
$('#learn').onclick=e=>{
 const panel=$('#lab');panel.hidden=!panel.hidden
 e.target.setAttribute('aria-expanded',!panel.hidden)
 if(!panel.hidden)panel.scrollIntoView({block:'nearest'})
}
let last
function syncPanel(){
 for(const el of document.querySelectorAll('body > header,.grid,#lab'))el.inert=!page.hidden
 if(page.hidden&&last){last.focus({preventScroll:true});last=null}
}
document.addEventListener('click',e=>{if(page.hidden&&e.target.closest('a'))last=e.target.closest('a')},true)
window.addEventListener('hashchange',syncPanel);syncPanel()
