const pages={
 home:['Home','首页'],news:['News','新闻动态'],research:['Research','研究方向'],people:['People','团队成员'],publications:['Publications','论文发表'],projects:['Projects','开源项目'],contact:['Contact','联系我们']
}
// Add records as {title: ['English','中文'], date: '2026', url: '...'}.
const records={news:[],research:[],people:[],publications:[],projects:[],contact:[]}
const $=q=>document.querySelector(q)
let zh=Number(localStorage.getItem('language')==='zh')
function render(){
 const key=location.hash.slice(1), page=Object.hasOwn(pages,key)?key:'home', home=page==='home'
 document.documentElement.lang=zh?'zh-CN':'en'
 document.title=pages[page][zh]+' · ASLP@NJU'
 $('#lang').textContent=zh?'EN':'中文'
 $('nav').innerHTML=Object.entries(pages).map(([k,v])=>'<a href="#'+k+'" '+(page===k?'class="active" aria-current="page"':'')+'>'+v[zh]+'</a>').join('')
 $('nav').classList.remove('open')
 $('#menu').setAttribute('aria-expanded','false')
 $('#hero').hidden=!home
 $('#uni').textContent=zh?'南京大学':'Nanjing University'
 $('#nju').textContent=$('#uni').textContent+' ↗'
 $('#name').textContent=zh?'音频、语音与语言处理实验室':'Audio, Speech and Language Processing Laboratory'
 $('.cta').textContent=zh?'探索研究方向':'Explore research'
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
 if(section==='projects'||section==='contact')$('#content').insertAdjacentHTML('beforeend','<a class="row" href="https://github.com/NJU-ASLP">ASLP@NJU · GitHub <span>↗</span></a>')
 $('#content').hidden=home&&!list.length
 $('#links').hidden=!home
 $('#links').innerHTML=['research','people','publications'].map((id,i)=>'<a href="#'+id+'"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="'+icons[i]+'"/></svg><strong>'+pages[id][zh]+'</strong><span>↗</span></a>').join('')
 if(home)draw()
}
$('#lang').onclick=()=>{zh=1-zh;localStorage.setItem('language',zh?'zh':'en');render()}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
window.onhashchange=()=>{render();scrollTo(0,0)}
const icons=['M4 21v6m6-13v20m7-26v32m7-25v18m7-23v28m7-21v14m6-10v6','M30 15a7 7 0 1 1-14 0 7 7 0 1 1 14 0M10 40v-3a13 11 0 0 1 26 0v3M35 10a6 6 0 0 1 0 12m2 5q7 2 7 11M11 10a6 6 0 0 0 0 12M9 27q-7 2-7 11','M24 14Q16 8 4 10v27q12-2 20 4 8-6 20-4V10Q32 8 24 14v27M10 18l8 1m-8 6 8 1m12-7 8-1m-8 8 8-1']
let mode=0
function draw(){
 const c=$('canvas'),w=c.clientWidth,h=c.clientHeight
 if(!w)return
 $('#modes').innerHTML=['Audio','Speech','Language'].map((label,i)=>'<button aria-pressed="'+(i===mode)+'" data-mode="'+i+'">'+(zh?['音频','语音','语言'][i]:label)+'</button>').join('')
 const d=Math.min(2,devicePixelRatio),g=c.getContext('2d')
 c.width=w*d;c.height=h*d;g.scale(d,d)
 g.globalCompositeOperation='lighter'
 const {sin,cos,PI}=Math,scale=Math.min(w*.405,h*.41)
 for(let j=0;j<95;j++){
  const v=j*2*PI/95
  g.fillStyle='hsla('+(250+37*sin(v)+16*mode)+',90%,72%,'+(.37+.18*cos(v))+')'
  for(let i=0;i<490;i++){
   const u=i*2*PI/490, a=u*(mode+3)+.48*sin(2*u), r=.72+.17*cos(a)+(.21+.09*sin(3*u))*cos(v+a)
   let x=r*cos(u),y=r*sin(u),z=.32*sin(v+a)+.23*sin(a)
   if(mode===1){x=2*i/490-1;y=.72*sin(10*x+v*.45)*Math.exp(-2*x*x)+.18*cos(v);z=.22*sin(v+u)}
   if(mode===2){x=.89*cos(u)*cos(v);y=.91*sin(u);z=.88*cos(u)*sin(v)+.12*cos(8*u+3*v)}
   const size=.85+.48*(1+z)
   g.fillRect(w*.5+scale*(x+.29*y),h*.48+scale*(.82*y-.45*x+.61*z),size,size)
  }
 }
}
$('#modes').onclick=e=>{if(e.target.dataset.mode){mode=Number(e.target.dataset.mode);draw()}}
window.onresize=draw
render()
