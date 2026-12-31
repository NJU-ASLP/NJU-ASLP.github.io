const pages={
 home:['Home','首页'],about:['About Us','关于我们'],news:['News','新闻公告'],research:['Research','研究方向'],people:['Lab Members','实验室成员'],publications:['Publications','论文发表'],projects:['Projects','开源项目']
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
 research:[],people:[],publications:[],projects:['Muguet','NIELLE'].map(name=>({title:[name,name],url:'https://nju-aslp.github.io/'+name+'/',links:[['GitHub','https://github.com/NJU-ASLP/'+name]]}))}
records.news.push(...[
  {
    "date": "2026.12",
    "title": [
      "ASLP@NJU and ASLP@NPU won second place with Muguet in the single-model track of the ICASSP 2027 Audio Editing Challenge.",
      "ASLP@NJU 与 ASLP@NPU 联合团队凭 Muguet 获 ICASSP 2027 音频编辑挑战赛单模型赛道亚军"
    ],
    "url": "https://arxiv.org/abs/2612.29252",
    "links": [
      [
        "ICASSP 2027 Audio Editing Challenge",
        "https://audio-editing-challenge.github.io/"
      ]
    ]
  },
  {
    "date": "2026.12.14",
    "title": [
      "Liumeng Xue and collaborators co-organized the SmartGlasses Challenge at IEEE SLT 2026 in Palermo, Italy.",
      "薛浏蒙老师参与组织 IEEE SLT 2026 SmartGlasses 挑战赛"
    ],
    "url": "https://aslp-lab.github.io/SmartGlasses/",
    "links": []
  },
  {
    "date": "2026.12.11",
    "title": [
      "Liumeng Xue and collaborators released VoiceJudge, a family of human-aligned reward models for multidimensional speech evaluation and post-training.",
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
      "Liumeng Xue and collaborators’ paper Preference Optimization for Non-Verbal Vocalization Synthesis is now available in IEEE Signal Processing Letters.",
      "非语言发声合成偏好优化研究发表于 IEEE Signal Processing Letters"
    ],
    "url": "https://doi.org/10.1109/LSP.2026.3762497",
    "links": []
  },
  {
    "date": "2026.11.16",
    "title": [
      "Liumeng Xue and collaborators’ four papers in the ISCSLP 2026 challenge sessions covered context-aware TTS, bilingual ASR, nonverbal vocalization synthesis, and rare vocalization recognition. Liumeng Xue also served as a Publicity Chair.",
      "ISCSLP 2026 挑战赛单元展示四篇论文，涵盖上下文语音合成、双语识别及非语言发声合成与识别，薛浏蒙老师担任宣传主席"
    ],
    "url": "https://arxiv.org/abs/2609.14740",
    "links": [
      [
        "bilingual ASR",
        "https://arxiv.org/abs/2609.09929"
      ],
      [
        "nonverbal vocalization synthesis",
        "https://arxiv.org/abs/2609.11260"
      ],
      [
        "rare vocalization recognition",
        "https://arxiv.org/abs/2609.23462"
      ],
      [
        "Publicity Chair",
        "https://iscslp.org/2026/committees"
      ]
    ]
  },
  {
    "date": "2026.11.15",
    "title": [
      "Liumeng Xue and collaborators co-organized the NVVSpeech Challenge at ISCSLP 2026.",
      "薛浏蒙老师参与组织 ISCSLP 2026 NVVSpeech 挑战赛"
    ],
    "url": "https://nvvspeech-challenge.github.io/",
    "links": [
      [
        "Overview paper",
        "https://arxiv.org/abs/2610.16076"
      ],
      [
        "Final results",
        "https://nvvspeech-challenge.github.io/NVVSpeech-Challenge-Leaderboard/"
      ]
    ]
  },
  {
    "date": "2026.11.13",
    "title": [
      "MINT-Bench (Oral) won an Outstanding Paper Award at ACM MM 2026. The program also featured PodEval (Poster) and MER 2026 (Grand Challenge).",
      "MINT-Bench 获 ACM MM 2026 杰出论文奖，PodEval 与 MER 2026 同期亮相"
    ],
    "url": "https://arxiv.org/abs/2604.17958",
    "links": [
      [
        "Outstanding Paper Award",
        "https://2026.acmmm.org/site/awards.html#:~:text=MINT%2DBench"
      ],
      [
        "PodEval",
        "https://arxiv.org/abs/2510.00485"
      ],
      [
        "MER 2026",
        "https://arxiv.org/abs/2604.19417"
      ]
    ]
  },
  {
    "date": "2026.11.08",
    "title": [
      "At the NCMMSC 2026 Young Researchers Forum, Liumeng Xue gave an invited talk on Evaluating Paralinguistic Capabilities of Speech for Natural Human-Computer Interaction: From Instruction Following to Non-verbal Vocalization.",
      "薛浏蒙老师在 NCMMSC 2026 青年学者论坛作副语言能力评估特邀报告"
    ],
    "url": "https://www.ncmmsc.org.cn/en/news/show.asp?id=62",
    "links": []
  },
  {
    "date": "2026.11.08",
    "title": [
      "Liumeng Xue and collaborators’ three papers at NCMMSC 2026 included SpeechAnnotator (Oral), the ChinaVoices Challenge overview (Oral), and NVV-Locator (Poster).",
      "SpeechAnnotator、ChinaVoices 挑战赛综述及 NVV-Locator 三篇论文亮相 NCMMSC 2026"
    ],
    "url": "https://arxiv.org/abs/2609.09947",
    "links": [
      [
        "ChinaVoices Challenge overview",
        "https://arxiv.org/abs/2609.03471"
      ],
      [
        "NVV-Locator",
        "https://arxiv.org/abs/2609.09940"
      ]
    ]
  },
  {
    "date": "2026.11.07",
    "title": [
      "Liumeng Xue and collaborators co-organized the ChinaVoices Challenge on multi-dialect Chinese speech recognition at NCMMSC 2026.",
      "薛浏蒙老师参与组织 NCMMSC 2026 ChinaVoices 中文多方言语音识别挑战赛"
    ],
    "url": "https://aslp-lab.github.io/ChinaVoices-Challenge/",
    "links": []
  },
  {
    "date": "2026.11.07",
    "title": [
      "Liumeng Xue co-organized the NCMMSC 2026 special session on Spatial Hearing and Human-Robot Interaction for Embodied Intelligence.",
      "薛浏蒙老师参与组织 NCMMSC 2026 具身智能空间听觉与人机交互专题"
    ],
    "url": "https://www.ncmmsc.org.cn/en/news/show.asp?id=43",
    "links": []
  },
  {
    "date": "2026.11",
    "title": [
      "Liumeng Xue and collaborators released M5-TTS, a compact text-to-speech model supporting multiple languages and dialects.",
      "轻量级多语言、多方言语音合成模型 M5-TTS 发布"
    ],
    "url": "https://arxiv.org/abs/2611.10162",
    "links": [
      [
        "GitHub",
        "https://github.com/ASLP-lab/M5-TTS"
      ]
    ]
  },
  {
    "date": "2026.10.22",
    "title": [
      "Liumeng Xue and collaborators released DRAMA-Eval, a benchmark for context-aware, multi-turn, multi-speaker speech generation.",
      "上下文感知的多轮多说话人语音生成评测基准 DRAMA-Eval 发布"
    ],
    "url": "https://arxiv.org/abs/2610.31796",
    "links": [
      [
        "GitHub",
        "https://github.com/ASLP-lab/DRAMA-Eval"
      ],
      [
        "Dataset",
        "https://huggingface.co/datasets/ASLP-lab/DRAMA-Eval"
      ]
    ]
  },
  {
    "date": "2026.10.02",
    "title": [
      "Liumeng Xue and collaborators co-organized the 2nd MLC-SLM Challenge and Workshop at INTERSPEECH 2026 in Sydney. The challenge drew 91 teams worldwide.",
      "第二届 MLC-SLM 挑战赛与研讨会在悉尼 INTERSPEECH 2026 举行，吸引全球 91 支队伍"
    ],
    "url": "https://www.nexdata.ai/competition/mlc-slm",
    "links": [
      [
        "Overview paper",
        "https://arxiv.org/abs/2609.27514"
      ]
    ]
  },
  {
    "date": "2026.10.01",
    "title": [
      "Liumeng Xue and collaborators’ long papers NVV-SuperBench and Iterate to Differentiate were both selected for oral presentations at INTERSPEECH 2026.",
      "NVV-SuperBench 与 Iterate to Differentiate 入选 INTERSPEECH 2026 长文口头报告"
    ],
    "url": "https://www.isca-archive.org/interspeech_2026/xue26c_interspeech.html",
    "links": [
      [
        "Iterate to Differentiate",
        "https://www.isca-archive.org/interspeech_2026/shen26d_interspeech.html"
      ],
      [
        "NVV-SuperBench demo",
        "https://lmxue.github.io/NVV-SuperBench/"
      ],
      [
        "GitHub",
        "https://github.com/lmxue/NVV-SuperBench"
      ]
    ]
  },
  {
    "date": "2026.09.29",
    "title": [
      "Liumeng Xue and collaborators introduced WenetSpeech-Min, an open corpus of about 10,000 hours of Minnan speech with paired Minnan and Mandarin transcripts.",
      "WenetSpeech-Min 发布，开放约一万小时闽南语语音及闽南语、普通话双语转写"
    ],
    "url": "https://arxiv.org/abs/2609.36834",
    "links": [
      [
        "GitHub",
        "https://github.com/ASLP-lab/WenetSpeech-Min-Repo"
      ]
    ]
  },
  {
    "date": "2026.09",
    "title": [
      "Liumeng Xue and collaborators released YuE2, which unifies symbolic and audio music generation.",
      "YuE2 发布，统一符号音乐与音频音乐生成"
    ],
    "url": "https://github.com/multimodal-art-projection/YuE",
    "links": [
      [
        "Technical report",
        "https://arxiv.org/abs/2609.33757"
      ]
    ]
  },
  {
    "date": "2026.08",
    "title": [
      "Liumeng Xue and collaborators’ paper Prompt2Binaural on controllable binaural speech synthesis is now available in IEEE Transactions on Cognitive and Developmental Systems.",
      "可控双耳语音合成研究 Prompt2Binaural 发表于 IEEE TCDS"
    ],
    "url": "https://doi.org/10.1109/TCDS.2026.3728163",
    "links": []
  },
  {
    "date": "2026.04.07",
    "title": [
      "S2S-Arena: Evaluating Paralinguistic Instruction Following in Speech-to-Speech Models was accepted to the ACL 2026 main conference.",
      "副语言指令跟随评测 S2S-Arena 获 ACL 2026 主会录用"
    ],
    "url": "https://aclanthology.org/2026.acl-long.1615/",
    "links": []
  },
  {
    "date": "2026.01.26",
    "title": [
      "AudioX: A Unified Framework for Anything-to-Audio Generation and YuE: Scaling Open Foundation Models for Long-Form Music Generation are accepted by ICLR 2026.",
      "AudioX 与 YuE 获 ICLR 2026 录用"
    ],
    "url": "https://zeyuet.github.io/AudioX/",
    "links": [
      [
        "YuE: Scaling Open Foundation Models for Long-Form Music Generation",
        "https://map-yue.github.io/"
      ]
    ]
  },
  {
    "date": "2026.01.08",
    "title": [
      "SLAM-LLM: A Modular, Open-Source Multimodal Large Language Model Framework and Best Practice for Speech, Language, Audio and Music Processing is accepted by IEEE Journal of Selected Topics in Signal Processing.",
      "开源多模态大语言模型框架 SLAM-LLM 获 IEEE JSTSP 录用"
    ],
    "url": "https://ieeexplore.ieee.org/abstract/document/11346946/",
    "links": []
  },
  {
    "date": "2025.09.26",
    "title": [
      "LLM4MA Workshop@ISMIR 2025 is launched.",
      "ISMIR 2025 LLM4MA 研讨会启动"
    ],
    "url": "https://m-a-p.ai/LLM4Music/",
    "links": []
  },
  {
    "date": "2025.03.19",
    "title": [
      "Apple’s Josh Gardner invited Liumeng Xue to present Audio-FLAN.",
      "薛浏蒙老师应苹果公司 Josh Gardner 邀请作 Audio-FLAN 报告"
    ],
    "url": "https://scholar.google.com/citations?user=SSq1t_YAAAAJ&hl=en",
    "links": [
      [
        "Audio-FLAN",
        "https://github.com/lmxue/Audio-FLAN"
      ]
    ]
  },
  {
    "date": "2025.03.03",
    "title": [
      "Spark-TTS: An Efficient LLM-Based Text-to-Speech Model with Single-Stream Decoupled Speech Tokens is released.",
      "单流解耦语音令牌合成模型 Spark-TTS 发布"
    ],
    "url": "https://arxiv.org/pdf/2503.01710?",
    "links": [
      [
        "GitHub",
        "https://github.com/SparkAudio/Spark-TTS"
      ],
      [
        "Demo",
        "https://sparkaudio.github.io/spark-tts/"
      ]
    ]
  },
  {
    "date": "2025.02.23",
    "title": [
      "Audio-FLAN: An Instruction-Following Dataset for Unified Understanding and Generation of Speech, Music, and Sound is released.",
      "语音、音乐与声音统一理解和生成指令数据集 Audio-FLAN 发布"
    ],
    "url": "https://arxiv.org/pdf/2502.16584",
    "links": [
      [
        "GitHub",
        "https://github.com/lmxue/Audio-FLAN"
      ],
      [
        "HuggingFace",
        "https://huggingface.co/datasets/HKUSTAudio/Audio-FLAN-Dataset"
      ],
      [
        "!Selected as one of the Best Audio Papers of 2025!",
        "https://cslikai.cn/Best-Audio-Paper-2025/"
      ]
    ]
  },
  {
    "date": "2025.02.06",
    "title": [
      "Llasa: Scaling Train-Time and Inference-Time Compute for Llama-based Speech Synthesis is released.",
      "基于 Llama 的语音合成模型 Llasa 发布"
    ],
    "url": "https://arxiv.org/pdf/2502.04128",
    "links": [
      [
        "GitHub",
        "https://github.com/zhenye234/LLaSA_training"
      ],
      [
        "Demo",
        "https://llasatts.github.io/llasatts/"
      ]
    ]
  },
  {
    "date": "2025.01.18",
    "title": [
      "YuE: Scaling Open Foundation Models for Long-Form Music Generation is released.",
      "长篇音乐生成开源模型 YuE 发布"
    ],
    "url": "https://arxiv.org/pdf/2503.08638?",
    "links": [
      [
        "GitHub",
        "https://github.com/multimodal-art-projection/YuE"
      ],
      [
        "Demo",
        "https://map-yue.github.io/"
      ]
    ]
  },
  {
    "date": "2024.08.30",
    "title": [
      "Amphion: An Open-Source Audio, Music and Speech Generation Toolkit is accepted by IEEE SLT 2024.",
      "音频、音乐和语音生成工具包 Amphion 获 IEEE SLT 2024 录用"
    ],
    "url": "https://arxiv.org/abs/2312.09911",
    "links": []
  },
  {
    "date": "2024.08.30",
    "title": [
      "Leveraging Diverse Semantic-based Audio Pretrained Models for Singing Voice Conversion is accepted by IEEE SLT 2024.",
      "利用多种语义音频预训练模型进行歌声转换的研究获 IEEE SLT 2024 录用"
    ],
    "url": "https://arxiv.org/abs/2310.11160",
    "links": []
  },
  {
    "date": "2024.08.20",
    "title": [
      "The ISCSLP 2024 Conversational Voice Clone (CoVoC) Challenge: Tasks, Results and Findings is accepted by ISCSLP 2024.",
      "对话语音克隆挑战赛 CoVoC 综述获 ISCSLP 2024 录用"
    ],
    "url": "https://arxiv.org/abs/2411.00064",
    "links": []
  },
  {
    "date": "2024.08.20",
    "title": [
      "SingVisio is accepted by Computers & Graphics.",
      "SingVisio 获 Computers & Graphics 录用"
    ],
    "url": "https://arxiv.org/abs/2402.12660",
    "links": []
  },
  {
    "date": "2024.06.13",
    "title": [
      "Multi-Level Temporal-Channel Speaker Retrieval for Zero-Shot Voice Conversion is accepted and published by TASLP.",
      "零样本音色转换中的多层次时间与通道说话人检索研究发表于 TASLP"
    ],
    "url": "https://ieeexplore.ieee.org/abstract/document/10542423",
    "links": []
  },
  {
    "date": "2024.06.04",
    "title": [
      "WenetSpeech4TTS, Single-Codec, TACA-Audiobook are accepted by INTERSPEECH2024.",
      "WenetSpeech4TTS、Single-Codec 和 TACA-Audiobook 获 INTERSPEECH 2024 录用"
    ],
    "url": "https://arxiv.org/abs/2406.05763",
    "links": [
      [
        "Single-Codec",
        "https://www.arxiv.org/abs/2406.07422"
      ],
      [
        "TACA-Audiobook",
        "https://arxiv.org/abs/2406.05672"
      ]
    ]
  },
  {
    "date": "2024.05.31",
    "title": [
      "Conversational Voice Clone Challenge (CoVoC) is launched.",
      "对话语音克隆挑战赛 CoVoC 启动"
    ],
    "url": "https://www.magicdatatech.com/iscslp-2024",
    "links": []
  },
  {
    "date": "2024.02.28",
    "title": [
      "IEEE SLT 2024 is launched.",
      "IEEE SLT 2024 启动"
    ],
    "url": "https://2024.ieeeslt.org",
    "links": []
  },
  {
    "date": "2023.12.18",
    "title": [
      "Amphion released. Co-founder Liumeng Xue built the shared generation framework, led TTS reproduction and checkpoint releases, and developed SingVisio.",
      "Amphion 开源音频、音乐与语音生成平台发布。联合发起人薛浏蒙老师搭建了统一生成框架，牵头复现语音合成模型、发布预训练权重并开发歌声转换可视化平台 SingVisio。"
    ],
    "url": "https://arxiv.org/abs/2312.09911",
    "links": [
      [
        "Github",
        "https://github.com/open-mmlab/Amphion"
      ],
      [
        "HuggingFace",
        "https://huggingface.co/amphion"
      ],
      [
        "SingVisio",
        "https://arxiv.org/abs/2402.12660"
      ],
      [
        "Try it",
        "https://dsvc.openmmlab.org.cn/"
      ]
    ]
  }
])
records.news.sort((a,b)=>b.date.localeCompare(a.date))
const $=q=>document.querySelector(q)
let zh=Number(localStorage.getItem('language')==='zh')
const groups={faculty:['Faculty','教师'],phd:['PhD Students','博士生'],masters:['Master’s Students','硕士生'],undergrad:['Undergraduates','本科生'],alumni:['Alumni','毕业学生'],visiting:['Visiting Scholars','访问学者']}
function aboutText(){
 const paragraphs=zh?[
 '南京大学音频语音与语言处理研究组（ASLP@NJU）由<a href="https://is.nju.edu.cn/xlm/main.htm">薛浏蒙</a>老师领衔，依托南京大学智能科学与技术学院，研究语音、音乐与环境声音的理解与生成。',
 '一句话里的停顿、笑声和语气，如何影响我们对说话人意图的判断？身处嘈杂的房间，机器人如何听出谁在说话、声音来自哪里？我们从这些日常交流中的问题出发，探索语音识别与合成、情感语音交互、音频语言模型，以及具身智能中的空间听觉。',
 '我们也关注如何衡量模型在真实场景中的表现。从评估合成语音能否遵循细致的表达指令，到研究如何用自然语言编辑音频，我们通过公开评测、模型和代码，与研究社区分享成果。'
 ]:[
 'Led by <a href="https://is.nju.edu.cn/xlm/main.htm">Liumeng Xue</a>, the Audio, Speech and Language Processing Group (ASLP@NJU) at Nanjing University’s School of Intelligence Science and Technology studies how machines understand and generate speech, music and environmental sounds.',
 'How do pauses, laughter and tone change what a listener understands? In a noisy room, how can a robot tell who is speaking and where the voice comes from? These questions guide our work on speech recognition and synthesis, expressive voice interaction, audio language models and spatial hearing for embodied AI.',
 'We also study how to evaluate models in real-world settings. Our work ranges from testing how closely synthesized speech follows instructions about delivery to editing audio with natural language. We share benchmarks, models and code with the research community.'
 ]
 return '<div class="about-copy">'+paragraphs.map(t=>'<p>'+t+'</p>').join('')+'</div>'
}
const directions=[
  [
    [
      "Speech synthesis and editing",
      "语音合成与编辑"
    ],
    [
      "We study how to synthesize speech across languages while preserving a speaker’s voice, and how to edit pronunciation, pacing and emphasis without changing the surrounding audio. Our work also covers music generation and sound design for video.",
      "我们研究如何在跨语言合成中保留说话人的音色，以及如何局部调整发音、语速和重音，同时保持其他语音和背景声不变。相关工作也涵盖音乐生成与视频配音配乐。"
    ],
    [
      "2611.10162",
      "2503.01710",
      "2502.04128",
      "2612.29252",
      "2503.10522",
      "2609.33757"
    ]
  ],
  [
    [
      "Natural spoken interaction",
      "自然语音交互"
    ],
    [
      "Laughter, sighs and pauses can change the meaning of a conversation. We study how models locate and generate these cues, and how dialogue history shapes the delivery of each turn.",
      "一句话里的笑声、叹息和停顿会改变听者对说话人意图的理解。我们研究如何识别这些声音出现的位置，以及如何结合多轮对话的上下文，在合适的时刻生成自然的语气和非语言声音。"
    ],
    [
      "2609.11260",
      "2609.09940",
      "2610.16076"
    ]
  ],
  [
    [
      "Multilingual speech recognition and data",
      "多语言语音识别与数据资源"
    ],
    [
      "We build speech corpora and study how data selection and annotation affect recognition across dialects, languages and recording conditions.",
      "我们关注方言和多语言场景中的语音识别，通过建设语音语料库、筛选不同来源的数据和改进标注方法，研究如何提高模型在不同口音和录音条件下的识别能力。"
    ],
    [
      "2609.36834",
      "2609.09929",
      "2609.03471"
    ]
  ],
  [
    [
      "Speech generation evaluation",
      "语音生成评测"
    ],
    [
      "We test whether generated speech follows detailed instructions and stays coherent across speakers and turns. We also train reward models to capture how listeners judge speech quality.",
      "我们评估合成语音能否遵循细致的表达指令，以及多人对话中的音色和语气能否保持连贯。我们还研究如何用奖励模型刻画听者对语音质量的判断。"
    ],
    [
      "2612.18832",
      "2604.17958",
      "2610.31796"
    ]
  ]
]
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
 if(page==='research'){
  for(const [name,desc,ids] of directions){
   const block=document.createElement('section')
   block.className='direction'
   block.innerHTML='<h3>'+name[zh]+'</h3><p>'+desc[zh]+'</p><strong>'+(zh?'代表性论文':'Selected papers')+'</strong><ul></ul>'
   for(const id of ids){
    const paper=papers.find(p=>p.id===id)
    const li=document.createElement('li')
    const a=document.createElement('a')
    a.href='https://arxiv.org/abs/'+id
    a.textContent=paper.title+' ↗'
    a.target='_blank'
    a.rel='noopener noreferrer'
    li.append(a)
    block.querySelector('ul').append(li)
   }
   $('#content').append(block)
  }
  return
 }
 if(page==='publications'){
  let year
  for(const paper of papers){
   if(year!==paper.year){
    year=paper.year
    $('#content').insertAdjacentHTML('beforeend','<h3 class="pub-year">'+year+'</h3>')
   }
   const entry=document.createElement('article')
   entry.className='paper'
   const title=document.createElement('strong')
   title.textContent=paper.title
   const byline=document.createElement('details')
   const summary=document.createElement('summary')
   summary.textContent=paper.authors.slice(0,3).join(', ')+(zh?' 等':' et al.')+' · '+paper.venue
   byline.append(summary)
   paper.authors.forEach((name,i)=>{
    if(i)byline.append(', ')
    if(name==='Liumeng Xue'){
     const b=document.createElement('b')
     b.textContent=name
     byline.append(b)
    }else byline.append(name)
   })
   entry.append(title)
   for(const [label,url] of [['arXiv','https://arxiv.org/abs/'+paper.id],['Code',paper.code&&'https://github.com/'+paper.code]]){
    if(!url)continue
    const chip=document.createElement('a')
    chip.textContent=label;chip.href=url;chip.target='_blank';chip.rel='noopener noreferrer'
    entry.append(chip)
   }
   entry.append(byline)
   $('#content').append(entry)
  }
  return
 }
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
 body.append(item.url?link(item.title[zh]+' ↗',item.url):item.title[zh])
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
 if(!list.length&&page!=='people')$('#content').insertAdjacentHTML('beforeend','<div class="empty">'+(zh?'内容将于近期更新。':home?'No announcements yet.':'Coming soon.')+'</div>')
 if(section==='projects')$('#content').insertAdjacentHTML('beforeend','<a class="row" href="https://github.com/NJU-ASLP">ASLP@NJU · GitHub <span>↗</span></a>')
 if(home){
 $('#content h2').insertAdjacentHTML('beforeend','<a href="#news">'+(zh?'全部新闻':'All news')+' →</a>')
 $('#content').insertAdjacentHTML('beforeend','<section class="about-home"><h2>'+pages.about[zh]+'</h2>'+aboutText()+'</section>')

 }else if(page==='about'){
 $('.empty')?.remove()
 $('#content').insertAdjacentHTML('beforeend',aboutText())
 }
}
$('#lang').onclick=()=>{zh=1-zh;localStorage.setItem('language',zh?'zh':'en');render()}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
window.onhashchange=()=>{render();scrollTo(0,0)}
render()
