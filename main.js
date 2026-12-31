const pages={
 home:['Home','首页'],about:['About','实验室简介'],news:['News','新闻公告'],research:['Research','研究方向'],people:['Lab Members','实验室成员'],publications:['Publications','论文发表'],projects:['Projects','开源项目'],contact:['Contact','联系我们']
}
// Add records as {title: ['English','中文'], date: '2026', url: '...'}.
const records={about:[],news:[
{"date": "2026.12.01", "title": ["Speech Generation for Interactive Intelligence — Liumeng Xue’s Annual Meeting Talk", "《面向交互智能的语音生成》｜根据薛浏蒙教授声学楼年会报告整理"], "url": "https://mp.weixin.qq.com/s/fY1zQaeqPU7FsNSz5w2sGg"},
{"date": "2026.11.30", "title": ["MINT-Bench wins an Outstanding Paper Award at ACM MM 2026", "喜报！指令跟随TTS基准MINT-Bench 获得 ACM MM 2026 杰出论文奖"], "url": "https://mp.weixin.qq.com/s/eOmlb9GKke04pHSonvryyg"},
{"date": "2026.11.10", "title": ["ISCSLP 2026 · LALM-NVV: Continuous Autoregressive Nonverbal Vocalization Synthesis with LALM Feedback and Preference Optimization", "ISCSLP 2026 | LALM-NVV：基于 LALM 反馈偏好优化的连续自回归非语言发声生成"], "url": "https://mp.weixin.qq.com/s/RqDi-vAGaF7VKVFm2qZfaQ"},
{"date": "2026.10.21", "title": ["ChinaVoices Challenge 2026 · Chinese dialect recognition session schedule", "ChinaVoices Challenge 2026 中文多方言语音识别挑战赛报告议程正式发布！"], "url": "https://mp.weixin.qq.com/s/oZnLgvqwN5baDsDJutdjPw"},
{"date": "2026.10.19", "title": ["NVVSpeech Challenge at ISCSLP 2026 · Schedule and resources for nonverbal vocalization understanding and generation", "竞赛日程和资源公布｜NVVSpeech Challenge@ISCSLP 2026：聚焦非语言发声语音理解与生成"], "url": "https://mp.weixin.qq.com/s/BiwJdjR1U6uAWIq4AZ00WQ"},
{"date": "2026.09.23", "title": ["Eight papers from ASLP at NPU and NJU accepted at ISCSLP 2026", "ASLP@NPU&NJU实验室8篇论文被ISCSLP 2026录用"], "url": "https://mp.weixin.qq.com/s/whkARXSzIiivmZDsePTYJw"},
{"date": "2026.09.14", "title": ["NVVSpeech Challenge at ISCSLP 2026 · Final results announced", "让 AI 听懂并表达“语言之外的声音”｜NVVSpeech Challenge@ISCSLP 2026 最终结果揭晓"], "url": "https://mp.weixin.qq.com/s/U294Ra-o1tK-BOMuvLslzA"}],
 research:[],people:[],publications:[],projects:['Muguet','NIELLE'].map(name=>({title:[name,name],url:'https://nju-aslp.github.io/'+name+'/',links:[['GitHub','https://github.com/NJU-ASLP/'+name]]})),contact:[]}
records.news.push(...[
  {
    "date": "2026.12.14",
    "title": [
      "SmartGlasses Challenge at IEEE SLT 2026 in Palermo",
      "团队参与组织 IEEE SLT 2026 SmartGlasses 挑战赛"
    ],
    "url": "https://aslp-lab.github.io/SmartGlasses/",
    "links": []
  },
  {
    "date": "2026.12.11",
    "title": [
      "VoiceJudge released for multidimensional speech evaluation and post-training",
      "VoiceJudge 发布：面向多维语音评估与后训练的奖励模型"
    ],
    "url": "https://arxiv.org/abs/2612.18832",
    "links": [
      [
        "GitHub",
        "https://github.com/ASLP-lab/VoiceJudge"
      ],
      [
        "Hugging Face",
        "https://huggingface.co/collections/ASLP-lab/voicejudge"
      ]
    ]
  },
  {
    "date": "2026.12",
    "title": [
      "Preference Optimization for Non-Verbal Vocalization Synthesis published in IEEE Signal Processing Letters",
      "非语言发声合成偏好优化研究发表于 IEEE Signal Processing Letters"
    ],
    "url": "https://doi.org/10.1109/LSP.2026.3762497",
    "links": []
  },
  {
    "date": "2026.11.15",
    "title": [
      "NVVSpeech Challenge at ISCSLP 2026",
      "团队参与组织 ISCSLP 2026 NVVSpeech 挑战赛"
    ],
    "url": "https://nvvspeech-challenge.github.io/",
    "links": [
      [
        [
          "Overview paper",
          "综述论文"
        ],
        "https://arxiv.org/abs/2610.16076"
      ],
      [
        [
          "Final results",
          "最终结果"
        ],
        "https://nvvspeech-challenge.github.io/NVVSpeech-Challenge-Leaderboard/"
      ]
    ]
  },
  {
    "date": "2026.11.07",
    "title": [
      "ChinaVoices Challenge at NCMMSC 2026",
      "团队参与组织 NCMMSC 2026 ChinaVoices 中文多方言语音识别挑战赛"
    ],
    "url": "https://aslp-lab.github.io/ChinaVoices-Challenge/",
    "links": []
  }
])
records.news.sort((a,b)=>b.date.localeCompare(a.date))
const $=q=>document.querySelector(q)
let zh=Number(localStorage.getItem('language')==='zh')
const groups={faculty:['Faculty','教师'],phd:['PhD Students','博士生'],masters:['Master’s Students','硕士生'],undergrad:['Undergraduates','本科生'],alumni:['Alumni','毕业学生'],visiting:['Visiting Scholars','访问学者']}
function render(){
 const [key,group]=location.hash.slice(1).split("/")
 const active=Object.hasOwn(groups,group)?group:"faculty"
 const  page=Object.hasOwn(pages,key)?key:'home', home=page==='home'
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
 const row=document.createElement('div')
 row.className='row'
 if(item.date){
  const stamp=document.createElement('small')
  stamp.textContent=item.date
  row.append(stamp)
 }
 const body=document.createElement('div')
 function link(label,url){
  const a=document.createElement('a')
  a.href=url
  a.textContent=label
  a.target='_blank'
  a.rel='noopener noreferrer'
  return a
 }
 body.append(link(item.title[zh]+' ↗',item.url))
 if(item.links?.length){
  const extra=document.createElement('div')
  extra.className='related'
  for(const [label,url] of item.links)extra.append(link(Array.isArray(label)?label[zh]:label,url))
  body.append(extra)
 }
 row.append(body)
 $('#content').append(row)
 }
 if(page==='people'){
 const links=Object.entries(groups).map(([id,label])=>'<a href="#people/'+id+'" '+(active===id?'aria-current="page"':'')+'>'+label[zh]+'</a>').join('')
 $('#content').innerHTML='<div class="members"><aside><strong>'+pages.people[zh]+'</strong>'+links+'</aside><section id="roster"><h2>'+groups[active][zh]+'</h2></section></div>'
 if(active!=='faculty'){
 return
 }
 
 $('#roster').insertAdjacentHTML('beforeend','<article class="person"><img src="xue.png" alt="薛浏蒙"><div><h3>'+(zh?'薛浏蒙':'Liumeng Xue')+'</h3><strong>'+(zh?'准聘助理教授 · 特聘研究员 · 博士生导师':'Assistant Professor · PhD Supervisor')+'</strong><p>'+(zh?'研究方向包括语音、音乐与音频理解与生成，情感与拟人化语音交互，具身听觉、空间音频和人机交互。':'Research interests include speech, music and audio understanding and generation, expressive speech interaction, embodied hearing, spatial audio and human–computer interaction.')+'</p><a href="https://is.nju.edu.cn/xlm/main.htm">'+(zh?'学院主页':'Faculty profile')+' ↗</a>　<a href="https://lmxue.github.io/">'+(zh?'个人主页':'Homepage')+' ↗</a>　<a href="mailto:lmxue@nju.edu.cn">lmxue@nju.edu.cn</a></div></article>')
 }
 if(page==='contact')$('#content').insertAdjacentHTML('beforeend','<p>'+$('#school').textContent+'</p>')
 if(!list.length&&!['people','contact'].includes(page))$('#content').insertAdjacentHTML('beforeend','<div class="empty">'+(zh?'内容将于近期更新。':home?'No announcements yet.':'Coming soon.')+'</div>')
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
