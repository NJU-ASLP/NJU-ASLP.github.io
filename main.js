const pages={
 home:['Home','首页'],about:['About','实验室简介'],news:['News','新闻公告'],research:['Research','研究方向'],people:['People','团队成员'],publications:['Publications','论文发表'],projects:['Projects','开源项目'],contact:['Contact','联系我们']
}
// Add records as {title: ['English','中文'], date: '2026', url: '...'}.
const records={about:[],news:[
 {date:'2026.12',title:['ASLP@NJU and ASLP@NPU take second place in the ICASSP 2027 Audio Editing Challenge single-model track with Muguet','ASLP@NJU 与 ASLP@NPU 联合团队凭 Muguet 获 ICASSP 2027 音频编辑挑战赛单模型赛道亚军'],url:'https://lmxue.github.io/'},
 {date:'WeChat',title:['ASLP@NJU · Read the original WeChat article','ASLP@NJU 公众号文章 · 阅读原文'],url:'https://mp.weixin.qq.com/s/U294Ra-o1tK-BOMuvLslzA'}],
 research:[],people:[],publications:[],projects:[{title:['Muguet · Audio Editing','Muguet · 音频编辑'],url:'https://github.com/NJU-ASLP/Muguet'}],contact:[]}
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
 $('#copyright').textContent=zh?'© 2026 南京大学 音频语音与语言处理研究组 (ASLP@NJU)':'© 2026 Nanjing University · Audio, Speech and Language Processing Group (ASLP@NJU)'
 $('#school').textContent=zh?'中国 苏州 南京大学 智能科学与技术学院':'School of Intelligence Science and Technology, Nanjing University · Suzhou, China' 
 $('#name').textContent=zh?'音频语音与语言处理研究组':'Audio, Speech and Language Processing Group'

 const section=home?'news':page
 $('#content').innerHTML='<h2>'+(home?(zh?'最新动态':'Latest News'):pages[page][zh])+'</h2>'
 const list=home?records.news.slice(0,4):records[section]
 for(const item of list){
 const a=document.createElement(item.url?'a':'div')
 a.className='row'
 if(item.url)a.href=item.url
 a.innerHTML=(item.date?'<small>'+(zh&&item.date==='WeChat'?'公众号':item.date)+'</small>':'')+'<div>'+item.title[zh]+'</div><span>↗</span>'
 a.target='_blank';a.rel='noopener noreferrer'
 $('#content').append(a)
 }
 if(page==='people'){
 $('#content').insertAdjacentHTML('beforeend','<article class="person"><img src="xue.png" alt="薛浏蒙"><div><h3>'+(zh?'薛浏蒙':'Liumeng Xue')+'</h3><strong>'+(zh?'准聘助理教授 · 特聘研究员 · 博士生导师':'Assistant Professor · PhD Supervisor')+'</strong><p>'+(zh?'研究方向包括语音、音乐与音频理解与生成，情感与拟人化语音交互，具身听觉、空间音频和人机交互。':'Research interests include speech, music and audio understanding and generation, expressive speech interaction, embodied hearing, spatial audio and human–computer interaction.')+'</p><a href="https://is.nju.edu.cn/xlm/main.htm">'+(zh?'学院主页':'Faculty profile')+' ↗</a>　<a href="https://lmxue.github.io/">'+(zh?'个人主页':'Homepage')+' ↗</a>　<a href="mailto:lmxue@nju.edu.cn">lmxue@nju.edu.cn</a></div></article>')
 }
 if(page==='contact')$('#content').insertAdjacentHTML('beforeend','<p>'+$('#school').textContent+'</p>')
 if(!list.length&&!['people','contact'].includes(page))$('#content').insertAdjacentHTML('beforeend','<div class="empty">'+(zh?'内容将于近期更新。':home?'No announcements yet.':'Coming soon.')+'</div>')
 if(home && records.news.length>4)$('#content').insertAdjacentHTML('beforeend','<a href="#news">'+(zh?'全部动态':'All news')+' →</a>')
 if(section==='projects'||section==='contact')$('#content').insertAdjacentHTML('beforeend','<a class="row" href="https://github.com/NJU-ASLP">ASLP@NJU · GitHub <span>↗</span></a>')
 if(home){
 $('#content h2').insertAdjacentHTML('beforeend','<a href="#news">'+(zh?'全部新闻':'All news')+' →</a>')
 $('#content').insertAdjacentHTML('beforeend','<section class="intro"><img src="logo.jpg" alt=""><div><h2>'+pages.about[zh]+'</h2><p>'+$('#name').textContent+' · '+$('#uni').textContent+'</p><a href="#about">'+(zh?'了解更多':'About the lab')+' →</a></div></section>')

 }else if(page==='about'){
 $('.empty')?.remove()
 $('#content').insertAdjacentHTML('beforeend','<p>'+$('#name').textContent+' · '+$('#uni').textContent+'</p>')
 }
}
$('#lang').onclick=()=>{zh=1-zh;localStorage.setItem('language',zh?'zh':'en');render()}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
window.onhashchange=()=>{render();scrollTo(0,0)}
render()
