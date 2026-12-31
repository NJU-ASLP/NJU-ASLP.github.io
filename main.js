const pages={
 home:['Home','首页'],about:['About','实验室简介'],news:['News','新闻公告'],research:['Research','研究方向'],people:['People','团队成员'],publications:['Publications','论文发表'],projects:['Projects','开源项目'],contact:['Contact','联系我们']
}
// Add records as {title: ['English','中文'], date: '2026', url: '...'}.
const records={about:[],news:[],research:[],people:[],publications:[],projects:[],contact:[]}
const $=q=>document.querySelector(q)
let zh=Number(localStorage.getItem('language')==='zh')
function render(){
 const key=location.hash.slice(1), page=Object.hasOwn(pages,key)?key:'home', home=page==='home'
 document.documentElement.lang=zh?'zh-CN':'en'
 document.title=pages[page][zh]+' · NJU-ASLP Lab'
 $('#lang').textContent=zh?'EN':'中文'
 $('nav').innerHTML=Object.entries(pages).map(([k,v])=>'<a href="#'+k+'" '+(page===k?'class="active" aria-current="page"':'')+'>'+v[zh]+'</a>').join('')
 $('nav').classList.remove('open')
 $('#menu').setAttribute('aria-expanded','false')
 $('#hero').hidden=!home
 $('#uni').textContent=zh?'南京大学':'Nanjing University'
 $('#nju').textContent=$('#uni').textContent+' ↗'
 $('#name').textContent=zh?'音频、语音与语言处理实验室':'Audio, Speech and Language Processing Laboratory'

 const section=home?'news':page
 $('#content').innerHTML='<h2>'+(home?(zh?'最新动态':'Latest News'):pages[page][zh])+'</h2>'
 const list=home?records.news.slice(0,4):records[section]
 for(const item of list){
 const a=document.createElement(item.url?'a':'div')
 a.className='row'
 if(item.url)a.href=item.url
 a.textContent=[item.date,item.title[zh]].filter(Boolean).join('   ')
 $('#content').append(a)
 }
 if(!list.length)$('#content').insertAdjacentHTML('beforeend','<div class="empty">'+(zh?'内容将于近期更新。':home?'No announcements yet.':'Coming soon.')+'</div>')
 if(home && records.news.length>4)$('#content').insertAdjacentHTML('beforeend','<a href="#news">'+(zh?'全部动态':'All news')+' →</a>')
 if(section==='projects'||section==='contact')$('#content').insertAdjacentHTML('beforeend','<a class="row" href="https://github.com/NJU-ASLP">NJU-ASLP · GitHub <span>↗</span></a>')
 if(home){
 $('#content h2').insertAdjacentHTML('beforeend','<a href="#news">'+(zh?'全部新闻':'All news')+' →</a>')
 $('#content').insertAdjacentHTML('beforeend','<section class="intro"><img src="logo.jpg" alt=""><div><h2>'+pages.about[zh]+'</h2><p>'+$('#name').textContent+' · '+$('#uni').textContent+'</p><a href="#about">'+(zh?'了解更多':'About the lab')+' →</a></div></section>')
 draw()
 }else if(page==='about'){
 $('.empty')?.remove()
 $('#content').insertAdjacentHTML('beforeend','<p>'+$('#name').textContent+' · '+$('#uni').textContent+'</p>')
 }
}
$('#lang').onclick=()=>{zh=1-zh;localStorage.setItem('language',zh?'zh':'en');render()}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
window.onhashchange=()=>{render();scrollTo(0,0)}
function draw(){
const c=$('canvas'),w=c.clientWidth,h=c.clientHeight
if(!w)return
const d=Math.min(2,devicePixelRatio),g=c.getContext('2d')
c.width=w*d;c.height=h*d;g.scale(d,d)
for(let k=0;k<3;k++){
 const col=['108,22,158','121,77,222','183,87,199'][k]
 const grad=g.createLinearGradient(0,0,w,0)
 grad.addColorStop(.25,'rgba('+col+',0)')
 grad.addColorStop(.55,'rgba('+col+',.16)')
 grad.addColorStop(.8,'rgba('+col+',.65)')
 grad.addColorStop(1,'rgba('+col+',.27)')
 g.strokeStyle=grad;g.lineWidth=.85
 for(let i=0;i<76;i++){
 const t=i/75
 g.beginPath()
 for(let x=w*.25;x<=w+2;x+=1.5){
 const u=x/w,amp=Math.exp(-(((u-.81)/.245)**2))
 const y=.57+amp*(.29*Math.sin(15*u+2.5*t+k*.72-1.75)+.16*(t-.5)*Math.cos(25*u+k)+.12*Math.sin(7*u+k)-.045)
 g.lineTo(x,h*y)
 }
 g.stroke()
 }
}
}
function slide(i){
 $('#hero').classList.toggle('wave',!!i)
 document.querySelectorAll('#slides button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
}
slide(0)
let timer=setInterval(()=>{if(!document.hidden&&!$('#hero').hidden)slide(Number(!$('#hero').classList.contains('wave')))},7000)
if(matchMedia('(prefers-reduced-motion: reduce)').matches)clearInterval(timer)
$('#slides').onclick=e=>{if(e.target.dataset.slide){clearInterval(timer);slide(+e.target.dataset.slide)}}
window.onresize=draw
render()
