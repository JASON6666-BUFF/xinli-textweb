import React, { useState, useEffect, useMemo } from 'react';

// ==============================================================================
// 1. 🤖 Gemini AI 集成层
// ==============================================================================
const GEMINI_API_KEY = ""; 

const callGeminiAPI = async (prompt) => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      }
    );
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "AI 暂时在思考人生...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "连接失败，请检查网络。";
  }
};

// ==============================================================================
// 2. 🎨 内置原生 SVG 图标库 (组件模式)
// ==============================================================================
const SvgIcon = ({ d, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>{d}</svg>
);

const Icons = {
  Ghost: (props) => <SvgIcon d={<><path d="M9 22v-2c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2v2"/><path d="M9 22v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4"/><circle cx="9" cy="9" r="1.5"/><circle cx="15" cy="9" r="1.5"/><path d="M5 22V7a7 7 0 0 1 14 0v15"/></>} {...props} />,
  Compass: (props) => <SvgIcon d={<><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></>} {...props} />,
  Sparkles: (props) => <SvgIcon d={<><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M9 3v4"/><path d="M3 5h4"/><path d="M3 9h4"/></>} {...props} />,
  Hourglass: (props) => <SvgIcon d={<><path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></>} {...props} />,
  Home: (props) => <SvgIcon d={<><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>} {...props} />,
  Heart: (props) => <SvgIcon d={<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>} {...props} />,
  Brain: (props) => <SvgIcon d={<><path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-1.98 3 2.5 2.5 0 0 0-1.32 4.24 3 3 0 0 0 .34 5.58 2.5 2.5 0 0 0 2.96 3.08 2.5 2.5 0 0 0 4.91.05L12 20V4.5Z"/><path d="M16 8a5 5 0 0 1 5 5c0 2.21-1.34 4.1-3.26 4.88a2.5 2.5 0 0 0-2.48 4.06c-.85.74-1.95 1.06-2.26 1.06-.7 0-1.46-.22-2-1.28"/></>} {...props} />,
  Zap: (props) => <SvgIcon d={<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>} {...props} />,
  Settings: (props) => <SvgIcon d={<><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></>} {...props} />,
  Key: (props) => <SvgIcon d={<><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3" /></>} {...props} />,
  Layout: (props) => <SvgIcon d={<><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9" /></>} {...props} />,
  Trash: (props) => <SvgIcon d={<><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></>} {...props} />,
  Plus: (props) => <SvgIcon d={<><path d="M5 12h14"/><path d="M12 5v14"/></>} {...props} />,
  X: (props) => <SvgIcon d={<><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>} {...props} />,
  ArrowRight: (props) => <SvgIcon d={<><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>} {...props} />,
  ArrowLeft: (props) => <SvgIcon d={<><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></>} {...props} />,
  ArrowUp: (props) => <SvgIcon d={<path d="m18 15-6-6-6 6"/>} {...props} />,
  ArrowDown: (props) => <SvgIcon d={<path d="m6 9 6 6 6-6"/>} {...props} />,
  Lock: (props) => <SvgIcon d={<><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>} {...props} />,
  Eye: (props) => <SvgIcon d={<><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3" /></>} {...props} />,
  EyeOff: (props) => <SvgIcon d={<><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></>} {...props} />,
  FileText: (props) => <SvgIcon d={<><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8" /></>} {...props} />,
  Upload: (props) => <SvgIcon d={<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></>} {...props} />,
  History: (props) => <SvgIcon d={<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2" /></>} {...props} />,
  MapPin: (props) => <SvgIcon d={<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>} {...props} />,
  Check: (props) => <SvgIcon d={<polyline points="20 6 9 17 4 12"/>} {...props} />,
  RefreshCcw: (props) => <SvgIcon d={<><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></>} {...props} />,
  Hash: (props) => <SvgIcon d={<><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></>} {...props} />,
  ChevronRight: (props) => <SvgIcon d={<path d="m9 18 6-6-6-6"/>} {...props} />,
  Fingerprint: (props) => <SvgIcon d={<><path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 6"/><path d="M5 15.888C7.166 17.965 9.493 19 12 19c2.507 0 4.834-1.035 7-3.112"/><path d="M15.5 8.5V21a1.5 1.5 0 1 0 3 0v-4.333"/><path d="M12.5 6.5V21a1.5 1.5 0 1 0 3 0v-7.333"/><path d="M9.5 8.5V21a1.5 1.5 0 1 0 3 0v-7.333"/><path d="M6.5 11V21a1.5 1.5 0 1 0 3 0v-4.333"/></>} {...props} />,
  Feather: (props) => <SvgIcon d={<><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" x2="2" y1="8" y2="22"/><line x1="17.5" x2="9" y1="15" y2="15"/></>} {...props} />,
  Edit: (props) => <SvgIcon d={<path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>} {...props} />,
  FileJson: (props) => <SvgIcon d={<><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M10 13a2 2 0 0 0 2 2h4"/><path d="M14 13a2 2 0 0 0 2-2"/></>} {...props} />,
  Search: (props) => <SvgIcon d={<><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></>} {...props} />,
  Play: (props) => <SvgIcon d={<polygon points="5 3 19 12 5 21 5 3"/>} {...props} />,
  Unlock: (props) => <SvgIcon d={<><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></>} {...props} />,
};

// ==============================================================================
// 3. 🏗️ 数据层 (Data Layer)
// ==============================================================================
const DEFAULT_QUIZ_LIST = [
  {
    id: "psy_001",
    status: "published", 
    category: "性格",
    tag: "潜意识投影",
    plays: 12580,
    icon: "Ghost", 
    color: "from-orange-100 to-amber-50",
    accent: "text-orange-400",
    title: "内在动物原型",
    description: "揭开伪装，在潜意识森林中找到你最原始的性格底色。",
    totalQuestions: 4,
    questions: [
      { id: 1, question: "在森林迷路时，你希望谁为你指路？", options: [{id:"A",text:"智慧的猫头鹰",score:5}, {id:"B",text:"敏捷的羚羊",score:3}, {id:"C",text:"强壮的黑熊",score:1}, {id:"D",text:"神秘的狐狸",score:7}] },
      { id: 2, question: "夜晚降临，你会选择在哪里休息？", options: [{id:"A",text:"高高的树枝上",score:5}, {id:"B",text:"隐蔽的山洞里",score:3}, {id:"C",text:"开阔的草地上",score:1}, {id:"D",text:"靠近水源的地方",score:4}] },
      { id: 3, question: "发现这片森林里有宝藏，你觉得藏在哪里？", options: [{id:"A",text:"古老的树洞",score:5}, {id:"B",text:"瀑布后面",score:3}, {id:"C",text:"地下深处",score:7}, {id:"D",text:"巨石之下",score:1}] },
      { id: 4, question: "走出森林时，你希望带走什么留念？", options: [{id:"A",text:"奇异的羽毛",score:5}, {id:"B",text:"清澈的泉水",score:3}, {id:"C",text:"发光的矿石",score:7}, {id:"D",text:"只是记忆",score:1}] }
    ],
    results: [
      { min: 0, max: 10, title: "守护者·棕熊", desc: "你给人安全感，稳重但可能略显固执。在团队中你是坚实的后盾。", tag: "守护者" },
      { min: 11, max: 20, title: "策略家·赤狐", desc: "你机智过人，善于变通，但有时会让别人觉得难以捉摸。", tag: "策略家" },
      { min: 21, max: 30, title: "领袖·狮子", desc: "你天生具有领导力，渴望掌控全局，但也需要注意倾听他人的意见。", tag: "领导者" }
    ]
  },
  {
    id: "psy_002",
    status: "published",
    category: "社交",
    tag: "社交面具",
    plays: 8920,
    icon: "Compass",
    color: "from-blue-100 to-indigo-50",
    accent: "text-indigo-400",
    title: "社交罗盘",
    description: "在复杂的社交网络中，你的边界感与掌控力究竟处于哪个象限？",
    totalQuestions: 4,
    questions: [
      { id: 1, question: "面对不喜欢的社交场合，你会？", options: [{id:"A",text:"直接拒绝，不留情面",score:5}, {id:"B",text:"找借口委婉离开",score:3}, {id:"C",text:"硬着头皮参加",score:1}, {id:"D",text:"默默忍受但在角落玩手机",score:2}] },
      { id: 2, question: "朋友向你借钱，你通常的反应是？", options: [{id:"A",text:"无论多少都借",score:0}, {id:"B",text:"看关系亲疏决定",score:3}, {id:"C",text:"原则上不借钱",score:5}, {id:"D",text:"只借救急不借救穷",score:4}] },
      { id: 3, question: "在群体讨论中，当大家意见一致但你觉得不对时？", options: [{id:"A",text:"立刻提出反对意见",score:5}, {id:"B",text:"私下找关键人物沟通",score:4}, {id:"C",text:"保持沉默",score:2}, {id:"D",text:"随大流附和",score:1}] },
      { id: 4, question: "你认为好的社交关系应该是？", options: [{id:"A",text:"时刻陪伴，形影不离",score:1}, {id:"B",text:"互利互惠，资源置换",score:3}, {id:"C",text:"君子之交淡如水",score:5}, {id:"D",text:"志同道合，共同进步",score:4}] }
    ],
    results: [
      { min: 0, max: 8, title: "温和的变色龙", desc: "你总是优先考虑他人感受，容易在社交中消耗能量，需要学会建立边界。", tag: "共情" },
      { min: 9, max: 15, title: "游刃有余的外交官", desc: "你懂得在各种关系中保持平衡，既不讨好也不冷漠，是天生的社交高手。", tag: "平衡" },
      { min: 16, max: 20, title: "独立的独行侠", desc: "你非常有主见，不在乎他人的眼光，虽然有时显得冷漠，但活得最真实。", tag: "独立" }
    ]
  },
  { id: "psy_003", status: "published", category: "潜能", tag: "天赋识别", plays: 5600, icon: "Sparkles", color: "from-yellow-100 to-amber-50", accent: "text-amber-400", title: "天赋光斑", description: "每个人都有独特的发光点，测测你未被察觉的隐藏天赋。", totalQuestions: 3, questions: [{ id: 1, question: "如果给你一年自由时间，你会学什么？", options: [{id:"A",text:"编程、逻辑或数学",score:5}, {id:"B",text:"绘画、设计或音乐",score:1}, {id:"C",text:"心理学、管理或演讲",score:3}, {id:"D",text:"烹饪、木工或园艺",score:2}] }, { id: 2, question: "解决难题时，你倾向于？", options: [{id:"A",text:"画图表，理清结构",score:5}, {id:"B",text:"凭直觉尝试",score:1}, {id:"C",text:"找人讨论，碰撞火花",score:3}, {id:"D",text:"动手拆解，实际操作",score:2}] }, { id: 3, question: "朋友们通常夸赞你？", options: [{id:"A",text:"逻辑清晰，条理分明",score:5}, {id:"B",text:"脑洞大，有创意",score:1}, {id:"C",text:"情商高，会说话",score:3}, {id:"D",text:"手巧，办事靠谱",score:2}] }], results: [{ min: 0, max: 5, title: "灵感捕手", desc: "你的右脑非常发达，拥有源源不断的创意。", tag: "创造" }, { min: 6, max: 10, title: "强力粘合剂", desc: "你对人非常敏感，善于沟通与协调。", tag: "社交" }, { min: 11, max: 15, title: "逻辑构建者", desc: "你善于透过现象看本质，具备强大的理性思维。", tag: "逻辑" }] },
  { id: "psy_004", status: "draft", category: "心智", tag: "灵魂年龄", plays: 23410, icon: "Hourglass", color: "from-purple-100 to-fuchsia-50", accent: "text-purple-400", title: "心理时钟（草稿演示）", description: "本测试处于草稿状态，前台不可见，请在后台发布。", totalQuestions: 4, questions: [{ id: 1, question: "对于流行的网络梗，你的态度是？", options: [{id:"A",text:"了如指掌，经常用",score:1}, {id:"B",text:"听过一些，偶尔用",score:3}, {id:"C",text:"不太懂，也不感兴趣",score:5}, {id:"D",text:"觉得很无聊",score:7}] }, { id: 2, question: "遇到不开心的事情，你会？", options: [{id:"A",text:"大哭一场或大吃一顿",score:1}, {id:"B",text:"找朋友倾诉吐槽",score:3}, {id:"C",text:"默默消化，睡一觉就好",score:5}, {id:"D",text:"理性分析原因，复盘",score:7}] }, { id: 3, question: "你相信童话故事里的美好结局吗？", options: [{id:"A",text:"深信不疑",score:1}, {id:"B",text:"希望是真的",score:3}, {id:"C",text:"那是骗小孩的",score:5}, {id:"D",text:"现实比童话残酷得多",score:7}] }, { id: 4, question: "周末早晨醒来，你的第一个念头是？", options: [{id:"A",text:"好累，想继续睡",score:5}, {id:"B",text:"今天去哪里玩呢",score:1}, {id:"C",text:"还有好多事没做",score:7}, {id:"D",text:"平静地起床",score:3}] }], results: [{ min: 0, max: 8, title: "纯真孩童", desc: "你保有一颗赤子之心，对世界充满好奇和热情。", tag: "纯真" }, { min: 9, max: 20, title: "热血青年", desc: "你正处于探索世界的阶段，既有梦想也有迷茫。", tag: "活力" }, { min: 21, max: 28, title: "沉稳智者", desc: "你的心理年龄远超实际年龄，看透世事，波澜不惊。", tag: "深沉" }] },
  { id: "psy_005", status: "published", category: "家庭", tag: "羁绊溯源", plays: 4100, icon: "Home", color: "from-rose-100 to-pink-50", accent: "text-rose-400", title: "原生牵绊", description: "回溯成长的轨迹，看见那些塑造了今日之你的隐形力量。", totalQuestions: 3, questions: [{ id: 1, question: "回想起童年，你脑海中浮现的第一个色调是？", options: [{id:"A",text:"温暖的橙黄色",score:1}, {id:"B",text:"忧郁的灰蓝色",score:5}, {id:"C",text:"压抑的深黑色",score:7}, {id:"D",text:"平淡的米白色",score:3}] }, { id: 2, question: "当你取得成就时，你第一反应是？", options: [{id:"A",text:"一定要告诉父母",score:1}, {id:"B",text:"他们肯定觉得不够好",score:5}, {id:"C",text:"与他们无关",score:3}, {id:"D",text:"担心自己无法维持现状",score:7}] }, { id: 3, question: "如果可以穿越回去，你想对小时候的自己说？", options: [{id:"A",text:"开心玩耍吧",score:1}, {id:"B",text:"你已经很棒了",score:5}, {id:"C",text:"快点长大离开这里",score:7}, {id:"D",text:"要学会保护自己",score:3}] }], results: [{ min: 0, max: 5, title: "滋养型", desc: "你的原生家庭给了你充足的爱与支持，是你自信的源泉。", tag: "温暖" }, { min: 6, max: 14, title: "疏离型", desc: "你与家庭保持着客气的距离，虽然独立，但内心深处可能渴望更深层的连接。", tag: "独立" }, { min: 15, max: 21, title: "羁绊型", desc: "家庭对你的影响很深，可能伴随着一些压力或创伤。", tag: "深刻" }] },
  { id: "psy_006", status: "published", category: "情感", tag: "亲密关系", plays: 1800, icon: "Heart", color: "from-red-100 to-rose-50", accent: "text-red-400", title: "依恋模式", description: "焦虑、回避还是安全？解读你在爱里的真实模样。", totalQuestions: 3, questions: [{ id: 1, question: "伴侣如果没有及时回复消息，你会？", options: [{id:"A",text:"非常焦虑，胡思乱想",score:5}, {id:"B",text:"不在意，忙完了会回的",score:1}, {id:"C",text:"有点生气，决定冷战",score:3}, {id:"D",text:"觉得正好，我也不想回",score:7}] }, { id: 2, question: "当伴侣想要更亲密的举动或承诺时，你会？", options: [{id:"A",text:"很开心，全力配合",score:1}, {id:"B",text:"感到压力，想要逃离",score:7}, {id:"C",text:"担心自己做不到",score:5}, {id:"D",text:"顺其自然",score:3}] }, { id: 3, question: "你认为在爱情中，最重要的是？", options: [{id:"A",text:"时刻粘在一起",score:5}, {id:"B",text:"彼此信任与空间",score:1}, {id:"C",text:"不被伤害",score:7}, {id:"D",text:"对方能懂我",score:3}] }], results: [{ min: 0, max: 5, title: "安全型依恋", desc: "你在关系中既舒适又自信，既能享受亲密，也能保持独立。", tag: "安全" }, { min: 6, max: 14, title: "焦虑型依恋", desc: "你非常渴望亲密，但总担心对方不够爱你。", tag: "焦虑" }, { min: 15, max: 21, title: "回避型依恋", desc: "你渴望爱但又害怕过于亲密会失去自我。当你感到压力时，本能反应是撤退。", tag: "回避" }] }
];

const DEFAULT_CODES = [
  { code: "FOX2026", targetQuizId: "psy_001", type: "one-time", status: "active", usage: 0, maxUsage: 1, logs: [] },
  { code: "VIP8888", targetQuizId: "all", type: "one-time", status: "active", usage: 0, maxUsage: 99, logs: [] }
];

// ==============================================================================
// 4. 🧩 UI 组件
// ==============================================================================

const QuizGridCard = ({ quiz, onClick }) => {
  const IconComponent = Icons[quiz.icon] || Icons.Sparkles;
  return (
    <div onClick={onClick} className="group relative bg-white rounded-[32px] p-8 cursor-pointer transition-all duration-500 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] border border-stone-50 hover:border-stone-100 overflow-hidden text-center">
      <div className={`absolute top-0 inset-x-0 h-32 bg-gradient-to-b ${quiz.color} opacity-30 rounded-t-[32px] transition-opacity duration-500 group-hover:opacity-50`} />
      <div className="absolute top-4 right-4">
        <span className="text-[10px] font-medium px-3 py-1 bg-white/60 backdrop-blur-md text-stone-500 rounded-full shadow-sm">{quiz.category}</span>
      </div>
      <div className="relative mb-6 mx-auto w-16 h-16 flex items-center justify-center">
        <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${quiz.color} opacity-60 blur-lg group-hover:blur-xl transition-all`} />
        <div className="relative bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300 text-slate-500">
          <IconComponent className={`w-7 h-7 ${quiz.accent}`} />
        </div>
      </div>
      <h3 className="relative font-serif text-xl font-medium text-stone-800 mb-3 group-hover:text-stone-600 transition-colors">{quiz.title}</h3>
      <p className="relative text-xs text-stone-400 leading-relaxed mb-8 line-clamp-2 px-2">{quiz.description}</p>
      <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold text-stone-500 bg-stone-50 group-hover:bg-stone-800 group-hover:text-white transition-all duration-300`}>
        开始旅程 <Icons.ArrowRight className="w-3 h-3" />
      </div>
    </div>
  );
};

const ActionButton = ({ onClick, children, disabled, variant = 'primary', className = '' }) => {
  const styles = {
    primary: "bg-[#D4A373] text-white hover:bg-[#C39363] shadow-lg shadow-[#D4A373]/20", 
    outline: "bg-transparent border border-[#D4A373] text-[#D4A373] hover:bg-[#D4A373]/10",
    ghost: "text-stone-400 hover:text-stone-600",
    ai: "bg-gradient-to-r from-indigo-400 to-purple-400 text-white shadow-lg shadow-purple-200 hover:shadow-purple-300 border-none",
    danger: "text-rose-400 hover:text-rose-600 hover:bg-rose-50"
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`w-full py-4 px-6 rounded-2xl font-medium tracking-wide transition-all duration-200 transform active:scale-95 flex items-center justify-center gap-2 text-sm ${styles[variant]} ${className} ${disabled ? 'opacity-50 grayscale' : ''}`}>
      {children}
    </button>
  );
};

// 确认删除弹窗
const DeleteConfirmModal = ({ isOpen, onConfirm, onCancel, title }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 z-[70] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-fade-in text-center">
        <div className="text-4xl mb-4">⚠️</div>
        <h3 className="font-bold text-lg text-slate-800 mb-2">确认删除？</h3>
        <p className="text-sm text-slate-500 mb-6">即将删除：<span className="font-bold text-slate-700">{title}</span><br/>此操作不可恢复。</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm">取消</button>
          <button onClick={onConfirm} className="flex-1 py-3 bg-rose-500 text-white rounded-xl font-bold text-sm hover:bg-rose-600">确认删除</button>
        </div>
      </div>
    </div>
  );
};

// ==============================================================================
// 5. 🛠️ 后台管理 (Admin) - 全功能CMS
// ==============================================================================
const AdminDashboard = ({ quizList, setQuizList, codes, setCodes, onExit }) => {
  const [activeTab, setActiveTab] = useState('codes'); 
  const [newCodeCount, setNewCodeCount] = useState(1);
  const [targetQuizId, setTargetQuizId] = useState(quizList[0].id);
  const [editingQuizId, setEditingQuizId] = useState(null);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
  const [aiPromptTopic, setAiPromptTopic] = useState('');
   
  // Import Modals State
  const [showQuestionImportModal, setShowQuestionImportModal] = useState(false);
  const [showQuizImportModal, setShowQuizImportModal] = useState(false); 
  const [importText, setImportText] = useState('');
   
  // Delete Confirm State
  const [deleteModalTarget, setDeleteModalTarget] = useState(null); 
   
  // Usage Log Modal
  const [selectedCodeLogs, setSelectedCodeLogs] = useState(null);

  // 1. 发卡逻辑
  const generateCodes = () => {
    const newCodesList = [];
    let prefix = 'VIP';
    
    if (targetQuizId !== 'all') {
      const parts = targetQuizId.split('_');
      if (parts.length > 1) {
        prefix = parts[1].length > 5 ? 'TEST' : parts[1].toUpperCase();
      } else {
        prefix = 'CODE';
      }
    }

    for (let i = 0; i < newCodeCount; i++) {
      const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
      newCodesList.push({
        code: `${prefix}-${randomStr}`,
        targetQuizId: targetQuizId,
        type: "one-time",
        status: "active",
        usage: 0,
        maxUsage: 1,
        createdAt: new Date().toISOString().split('T')[0],
        logs: [] 
      });
    }
    setCodes([...newCodesList, ...codes]);
    alert(`成功生成 ${newCodeCount} 个专用码！`);
  };

  // 2. CMS 编辑逻辑
  const editingQuiz = quizList.find(q => q.id === editingQuizId);

  const handleQuizUpdate = (id, field, value) => {
    setQuizList(quizList.map(q => q.id === id ? { ...q, [field]: value } : q));
  };

  const handleCreateQuiz = () => {
    const shortId = Math.random().toString(36).substring(2, 6);
    const newQuiz = {
      id: `psy_${shortId}`, 
      status: 'draft',
      category: '未分类',
      tag: '新测试',
      plays: 0,
      icon: 'Sparkles',
      color: "from-gray-100 to-gray-50",
      accent: "text-gray-400",
      title: '未命名测试',
      description: '请在这里输入测试描述...',
      totalQuestions: 0,
      questions: [],
      results: [{ min: 0, max: 99, title: "默认结果", desc: "请配置结果规则", tag: "默认" }]
    };
    setQuizList([newQuiz, ...quizList]); 
    setEditingQuizId(newQuiz.id); 
  };

  const confirmDeleteQuiz = () => {
    if (!deleteModalTarget) return;
    const newQuizList = quizList.filter(q => q.id !== deleteModalTarget.id);
    setQuizList(newQuizList);
    if (editingQuizId === deleteModalTarget.id) setEditingQuizId(null);
    setDeleteModalTarget(null);
  };

  const handleImportNewQuiz = () => {
    if (!importText.trim()) return;
    try {
      const lines = importText.split('\n').map(l => l.trim());
      
      const getValue = (key) => {
        const line = lines.find(l => l.startsWith(key + '：') || l.startsWith(key + ':'));
        return line ? line.split(/[:：]/)[1].trim() : '';
      };

      const title = getValue('标题') || '导入的测试';
      const category = getValue('分类') || '导入';
      const tag = getValue('标签') || 'Import';
      const desc = getValue('描述') || '暂无描述';

      const questions = [];
      let currentQ = null;
      let isParsingQuestions = false;
      let isParsingResults = false;
      const results = [];

      lines.forEach(line => {
        if (line.includes('[题目]')) {
          isParsingQuestions = true;
          isParsingResults = false;
          return;
        }
        if (line.includes('[结果]')) {
          isParsingQuestions = false;
          isParsingResults = true;
          return;
        }

        if (isParsingQuestions && line) {
          const optionMatch = line.match(/^([A-D1-4])[\.、]\s*(.+?)\s*[（\(](\d+)[）\)]/);
          if (optionMatch) {
            if (currentQ) {
              currentQ.options.push({
                id: optionMatch[1],
                text: optionMatch[2],
                score: parseInt(optionMatch[3])
              });
            }
          } else {
            if (!line.includes(':') && !line.includes('：')) {
               if (currentQ) questions.push(currentQ);
               currentQ = { id: Date.now() + Math.random(), question: line, options: [] };
            }
          }
        }

        if (isParsingResults && line) {
          const match = line.match(/^(\d+)-(\d+)[:：]\s*(.+?)\s*[|｜]\s*(.*)/);
          if (match) {
            results.push({
              min: parseInt(match[1]),
              max: parseInt(match[2]),
              title: match[3],
              desc: match[4],
              tag: 'Result'
            });
          }
        }
      });
      if (currentQ) questions.push(currentQ);

      if (results.length === 0) {
        results.push({ min: 0, max: 999, title: "默认结果", desc: "请配置结果", tag: "Default" });
      }

      const shortId = Math.random().toString(36).substring(2, 6);
      const newQuiz = {
        id: `psy_${shortId}`,
        status: 'draft',
        category,
        tag,
        plays: 0,
        icon: 'Sparkles',
        color: "from-blue-100 to-indigo-50",
        accent: "text-indigo-400",
        title,
        description: desc,
        totalQuestions: questions.length,
        questions,
        results
      };
      
      setQuizList([newQuiz, ...quizList]);
      setEditingQuizId(newQuiz.id);
      setShowQuizImportModal(false);
      setImportText('');
      alert("🎉 成功导入新测试！");

    } catch (e) {
      alert("解析失败，请检查格式。" + e.message);
    }
  };

  const handleQuestionTextChange = (qId, text) => {
    const updatedQuestions = editingQuiz.questions.map(q => q.id === qId ? { ...q, question: text } : q);
    handleQuizUpdate(editingQuiz.id, 'questions', updatedQuestions);
  };

  const handleOptionChange = (qId, optId, field, val) => {
    const updatedQuestions = editingQuiz.questions.map(q => {
      if (q.id !== qId) return q;
      const updatedOptions = q.options.map(opt => opt.id === optId ? { ...opt, [field]: val } : opt);
      return { ...q, options: updatedOptions };
    });
    handleQuizUpdate(editingQuiz.id, 'questions', updatedQuestions);
  };

  const handleAddQuestion = () => {
    const newQuestion = {
      id: Date.now() + Math.random(), 
      question: "在此输入新的题目内容...",
      options: [
        { id: "A", text: "选项A", score: 1 },
        { id: "B", text: "选项B", score: 3 },
        { id: "C", text: "选项C", score: 5 },
        { id: "D", text: "选项D", score: 7 }
      ]
    };
    const currentQuestions = editingQuiz.questions || [];
    handleQuizUpdate(editingQuiz.id, 'questions', [...currentQuestions, newQuestion]);
    
    setTimeout(() => {
        const container = document.getElementById('questions-container');
        if (container) container.scrollTop = container.scrollHeight;
    }, 100);
  };

  const handleDeleteQuestion = (qId) => {
    const updatedQuestions = editingQuiz.questions.filter(q => q.id !== qId);
    handleQuizUpdate(editingQuiz.id, 'questions', updatedQuestions);
  };

  const handleMoveQuestion = (index, direction) => {
    const questions = [...editingQuiz.questions];
    if (direction === -1 && index > 0) {
      [questions[index], questions[index - 1]] = [questions[index - 1], questions[index]];
    } else if (direction === 1 && index < questions.length - 1) {
      [questions[index], questions[index + 1]] = [questions[index + 1], questions[index]];
    }
    handleQuizUpdate(editingQuiz.id, 'questions', questions);
  };

  const handleAIGenerateQuestions = async () => {
    if (!aiPromptTopic) return alert("请输入主题");
    setIsGeneratingQuestions(true);
    const prompt = `设计 2 道莫兰迪风格心理测试题，主题：${aiPromptTopic}。4个选项分值1,3,5,7。严禁Markdown，只返回JSON数组。`;
    const result = await callGeminiAPI(prompt);
    try {
      const cleanJson = result.replace(/```json/g, '').replace(/```/g, '').trim();
      const newQuestions = JSON.parse(cleanJson).map((q, i) => ({ ...q, id: Date.now() + i }));
      if (editingQuizId) {
        const currentQuiz = quizList.find(q => q.id === editingQuizId);
        handleQuizUpdate(editingQuizId, 'questions', [...newQuestions, ...editingQuiz.questions]);
        alert(`✨ 成功生成并添加了 ${newQuestions.length} 道题目！`);
      }
    } catch (e) { alert("AI生成失败，请重试"); console.error(result); }
    setIsGeneratingQuestions(false);
  };

  const handleBulkImportQuestions = () => {
    if (!importText.trim()) return;
    
    let isSuccess = false;

    // 1. Try JSON First
    try {
      const parsed = JSON.parse(importText);
      if (Array.isArray(parsed)) {
         const newQuestions = parsed.map((q, i) => ({
             id: Date.now() + i,
             question: q.question || "未命名题目",
             options: q.options || []
         }));
         const currentQuiz = quizList.find(q => q.id === editingQuizId);
         handleQuizUpdate(editingQuiz.id, 'questions', [...currentQuiz.questions, ...newQuestions]);
         setShowQuestionImportModal(false);
         setImportText('');
         alert(`成功导入 ${newQuestions.length} 道题目！`);
         isSuccess = true;
         return;
      }
    } catch (e) {
      // JSON failed, silently ignore and try text
      console.log("JSON parse failed, trying text format...");
    }

    // 2. Try Text Format (only if JSON failed)
    if (!isSuccess) {
        try {
          const lines = importText.split('\n').filter(l => l.trim());
          const newQuestions = [];
          let currentQ = null;

          lines.forEach(line => {
            const optionMatch = line.match(/^([A-D1-4])[\.、]\s*(.+?)\s*[（\(](\d+)[）\)]/);
            if (optionMatch) {
               if (currentQ) {
                 currentQ.options.push({
                   id: optionMatch[1],
                   text: optionMatch[2],
                   score: parseInt(optionMatch[3])
                 });
               }
            } else {
               // It's a question line
               if (currentQ && currentQ.options.length > 0) newQuestions.push(currentQ);
               currentQ = {
                 id: Date.now() + Math.random(),
                 question: line,
                 options: []
               };
            }
          });
          // Push the last one
          if (currentQ && currentQ.options.length > 0) newQuestions.push(currentQ);

          if (newQuestions.length > 0) {
             const currentQuiz = quizList.find(q => q.id === editingQuizId);
             handleQuizUpdate(editingQuiz.id, 'questions', [...newQuestions, ...editingQuiz.questions]); 
             setShowQuestionImportModal(false);
             setImportText('');
             alert(`智能识别并导入 ${newQuestions.length} 道题目！`);
          } else {
            alert("格式无法识别。请使用标准格式：\n题目内容\nA. 选项一 (1)\nB. 选项二 (3)");
          }
        } catch (e) { 
            alert("导入失败: " + e.message); 
        }
    }
  };

  const toggleQuizStatus = () => {
    if (!editingQuiz) return;
    const newStatus = editingQuiz.status === 'published' ? 'draft' : 'published';
    handleQuizUpdate(editingQuiz.id, 'status', newStatus);
  };

  return (
    <div className="fixed inset-0 bg-[#FDFCF8] z-50 overflow-y-auto font-sans text-stone-700 animate-fade-in">
      <div className="bg-white/80 backdrop-blur-md border-b border-stone-100 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-stone-800 rounded-lg flex items-center justify-center text-white"><Icons.Settings className="w-4 h-4"/></div>
          <span className="font-bold text-stone-800">运营后台</span>
        </div>
        <button onClick={onExit}><Icons.X className="w-5 h-5 text-stone-400" /></button>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        <div className="flex gap-6 mb-8 border-b border-stone-200">
          <button onClick={() => setActiveTab('codes')} className={`pb-4 px-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'codes' ? 'border-[#D4A373] text-[#D4A373]' : 'border-transparent text-stone-400 hover:text-stone-600'}`}>
            <Icons.Key className="w-4 h-4" /> 通行证发行
          </button>
          <button onClick={() => setActiveTab('content')} className={`pb-4 px-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'content' ? 'border-[#D4A373] text-[#D4A373]' : 'border-transparent text-stone-400 hover:text-stone-600'}`}>
            <Icons.Layout className="w-4 h-4" /> 题库内容管理
          </button>
        </div>

        {activeTab === 'codes' && (
          <div className="bg-white p-8 rounded-[32px] shadow-sm mb-8 border border-stone-50 animate-fade-in">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
              <div>
                <label className="block text-xs font-bold text-stone-400 mb-2 uppercase tracking-wider">选择测试</label>
                <select value={targetQuizId} onChange={(e) => setTargetQuizId(e.target.value)} className="w-full px-4 py-3 bg-[#FAFAF9] border-none rounded-xl focus:ring-2 focus:ring-[#D4A373] outline-none text-sm font-medium text-stone-600">
                  {quizList.map(q => <option key={q.id} value={q.id}>{q.title}</option>)}
                  <option value="all">👑 全站通用码</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-400 mb-2 uppercase tracking-wider">数量</label>
                <select value={newCodeCount} onChange={(e) => setNewCodeCount(Number(e.target.value))} className="w-full px-4 py-3 bg-[#FAFAF9] border-none rounded-xl focus:ring-2 focus:ring-[#D4A373] outline-none text-sm font-medium text-stone-600">
                  <option value={1}>1 张</option>
                  <option value={3}>3 张</option>
                  <option value={10}>10 张</option>
                  <option value={50}>50 张</option>
                </select>
              </div>
              <ActionButton onClick={generateCodes}><Icons.Plus className="w-4 h-4" /> 生成</ActionButton>
            </div>
            
            <div className="mt-8 border-t border-stone-100 pt-6">
              <p className="text-xs text-stone-400 mb-4 font-bold">最近生成记录 (Displaying last 50)：</p>
              <div className="bg-[#FAFAF9] rounded-2xl p-4 space-y-2 max-h-60 overflow-y-auto">
                {codes.slice().reverse().slice(0, 50).map((c, i) => (
                  <div key={i} className="flex justify-between items-center text-sm border-b border-stone-100 last:border-0 pb-2 mb-2 last:mb-0 last:pb-0">
                    <span className="font-mono text-stone-600 bg-white px-2 py-1 rounded border border-stone-200 select-all w-24 text-center">{c.code}</span>
                    <span className="text-stone-400 text-xs w-20 text-center">{c.targetQuizId === 'all' ? '通用' : '专用'}</span>
                    <div className="flex-1 flex justify-end gap-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full ${c.usage > 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-stone-200 text-stone-500'}`}>
                          {c.usage}次使用
                        </span>
                        <button onClick={() => setSelectedCodeLogs(c)} className="text-[10px] flex items-center gap-1 text-[#D4A373] hover:underline">
                          <Icons.History className="w-3 h-3" /> 记录
                        </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="flex flex-col md:flex-row gap-6 h-[700px] animate-fade-in">
            {/* Sidebar */}
            <div className="w-full md:w-1/3 bg-white rounded-[24px] border border-stone-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-4 border-b border-stone-50 bg-stone-50/50">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-stone-600 text-sm">测试列表 ({quizList.length})</h4>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={handleCreateQuiz} 
                    className="flex items-center justify-center gap-1 py-2 bg-stone-100 hover:bg-[#D4A373] hover:text-white text-stone-600 rounded-lg text-xs font-bold transition-colors"
                  >
                    <Icons.Plus className="w-3 h-3" /> 新建空白
                  </button>
                  <button 
                    onClick={() => { setShowQuizImportModal(true); setImportText(''); }} 
                    className="flex items-center justify-center gap-1 py-2 bg-stone-100 hover:bg-[#D4A373] hover:text-white text-stone-600 rounded-lg text-xs font-bold transition-colors"
                  >
                    <Icons.FileText className="w-3 h-3" /> 导入完整
                  </button>
                </div>
              </div>
              <div className="overflow-y-auto flex-1 p-2 space-y-2">
                {quizList.map(quiz => {
                  const QuizIcon = Icons[quiz.icon] || Icons.Sparkles;
                  return (
                  <button key={quiz.id} onClick={() => setEditingQuizId(quiz.id)} className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between group ${editingQuizId === quiz.id ? 'bg-[#D4A373]/10 text-[#D4A373] border border-[#D4A373]/20' : 'hover:bg-stone-50 text-stone-600'}`}>
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-xs flex-shrink-0 text-slate-400">
                          <QuizIcon />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <div className="font-bold text-sm truncate max-w-[100px]">{quiz.title}</div>
                          {quiz.status === 'draft' && <span className="text-[9px] bg-stone-200 text-stone-500 px-1.5 rounded flex-shrink-0">草稿</span>}
                        </div>
                        <div className="text-[10px] opacity-70 truncate">{quiz.totalQuestions} Questions</div>
                      </div>
                    </div>
                    <div onClick={(e) => { e.stopPropagation(); setDeleteModalTarget({id: quiz.id, title: quiz.title}); }} className={`p-1.5 rounded cursor-pointer transition-colors text-stone-300 hover:text-rose-500 hover:bg-rose-50`}>
                        <Icons.Trash className="w-3 h-3"/>
                    </div>
                  </button>
                )})}
              </div>
            </div>

            {/* Editor */}
            <div className="flex-1 bg-white rounded-[24px] border border-stone-100 shadow-sm overflow-hidden flex flex-col relative">
              {editingQuiz ? (
                <>
                  <div className="p-6 border-b border-stone-50 bg-stone-50/30 flex justify-between items-center sticky top-0 z-20 backdrop-blur-sm">
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">当前状态</span>
                      <button 
                        onClick={toggleQuizStatus} 
                        className={`text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors font-medium border ${editingQuiz.status === 'published' ? 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100' : 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-stone-100'}`}
                      >
                        {editingQuiz.status === 'published' ? <span className="flex items-center gap-1"><Icons.Eye className="w-3 h-3"/> 已发布</span> : <span className="flex items-center gap-1"><Icons.EyeOff className="w-3 h-3"/> 草稿状态</span>}
                      </button>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-stone-400 font-mono bg-stone-100 px-2 py-1 rounded">
                        <Icons.Hash className="w-3 h-3" /> {editingQuiz.id}
                    </div>
                  </div>
                  
                  <div id="questions-container" className="overflow-y-auto flex-1 p-6 space-y-8 scroll-smooth">
                    {/* Basic Info */}
                    <div className="space-y-4 p-4 bg-[#FAFAF9] rounded-2xl border border-stone-100">
                      <div>
                        <label className="block text-xs font-bold text-stone-400 mb-1 uppercase">标题</label>
                        <input type="text" value={editingQuiz.title} onChange={(e) => handleQuizUpdate(editingQuiz.id, 'title', e.target.value)} className="w-full px-3 py-2 bg-white border border-stone-200 rounded-lg focus:ring-2 focus:ring-[#D4A373] outline-none text-sm font-bold text-stone-700" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-stone-400 mb-1 uppercase">描述</label>
                        <textarea value={editingQuiz.description} onChange={(e) => handleQuizUpdate(editingQuiz.id, 'description', e.target.value)} className="w-full px-3 py-2 bg-white border border-stone-200 rounded-lg focus:ring-2 focus:ring-[#D4A373] outline-none text-sm text-stone-600 h-20 resize-none" />
                      </div>
                    </div>

                    {/* AI Generator */}
                    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 p-4 rounded-xl">
                      <div className="flex gap-2 items-center mb-2"><Icons.Zap className="w-4 h-4 text-indigo-500" /><span className="text-xs font-bold text-indigo-700">Gemini 灵感生成器</span></div>
                      <div className="flex gap-2">
                        <input type="text" value={aiPromptTopic} onChange={(e) => setAiPromptTopic(e.target.value)} placeholder="输入主题 (如: 职场焦虑)" className="flex-1 px-3 py-1.5 rounded-lg border border-indigo-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white" />
                        <button onClick={handleAIGenerateQuestions} disabled={isGeneratingQuestions} className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors disabled:opacity-50 flex items-center gap-1">{isGeneratingQuestions ? <Icons.RefreshCcw className="w-3 h-3 animate-spin" /> : <Icons.Sparkles className="w-3 h-3" />} 生成</button>
                      </div>
                    </div>

                    {/* Questions List (Fully Editable) */}
                    <div>
                      <div className="flex items-center justify-between mb-4 sticky top-0 bg-[#FDFCF8]/95 z-10 py-2">
                        <label className="block text-xs font-bold text-stone-400 uppercase">题目列表 ({editingQuiz.questions.length})</label>
                        <div className="flex gap-2">
                           <button onClick={() => { setShowQuestionImportModal(true); setImportText(''); }} className="text-xs flex items-center gap-1 text-slate-500 hover:text-slate-800 font-bold bg-slate-100 px-3 py-1.5 rounded-lg transition-colors shadow-sm"><Icons.Upload className="w-3 h-3" /> 批量导入</button>
                           <button onClick={handleAddQuestion} className="text-xs flex items-center gap-1 text-[#D4A373] hover:text-[#C39363] font-bold bg-[#D4A373]/10 px-3 py-1.5 rounded-lg transition-colors shadow-sm"><Icons.Plus className="w-3 h-3" /> 添加新题目</button>
                        </div>
                      </div>
                      
                      <div className="space-y-4 pb-12">
                        {editingQuiz.questions.map((q, idx) => (
                          <div key={q.id} className="border border-stone-200 rounded-2xl p-4 bg-white shadow-sm hover:shadow-md transition-shadow group relative">
                            {/* Action Buttons */}
                            <div className="absolute top-4 right-4 flex gap-1">
                               <button onClick={() => handleMoveQuestion(idx, -1)} disabled={idx === 0} className="p-1.5 text-stone-300 hover:text-stone-600 hover:bg-stone-50 rounded disabled:opacity-30"><Icons.ArrowUp className="w-4 h-4" /></button>
                               <button onClick={() => handleMoveQuestion(idx, 1)} disabled={idx === editingQuiz.questions.length - 1} className="p-1.5 text-stone-300 hover:text-stone-600 hover:bg-stone-50 rounded disabled:opacity-30"><Icons.ArrowDown className="w-4 h-4" /></button>
                               <div className="w-px h-4 bg-stone-200 mx-1 my-auto"></div>
                               <button onClick={() => handleDeleteQuestion(q.id)} className="p-1.5 text-stone-300 hover:text-rose-500 hover:bg-rose-50 rounded"><Icons.Trash className="w-4 h-4" /></button>
                            </div>
                            
                            <div className="flex gap-3 mb-4 pr-24">
                              <span className="text-xs font-bold text-[#D4A373] mt-2.5">Q{idx + 1}</span>
                              <div className="flex-1">
                                <label className="block text-[10px] font-bold text-stone-300 uppercase mb-1">题目文案</label>
                                <input 
                                  value={q.question} 
                                  onChange={(e) => handleQuestionTextChange(q.id, e.target.value)}
                                  className="w-full px-3 py-2 bg-[#FAFAF9] border border-stone-200 rounded-lg focus:ring-2 focus:ring-[#D4A373] outline-none text-sm text-stone-700 font-medium placeholder-stone-300 transition-colors focus:bg-white"
                                  placeholder="请输入题目..."
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 gap-2 pl-7">
                              {q.options.map(opt => (
                                <div key={opt.id} className="flex gap-2 items-center">
                                  <span className="text-[10px] font-mono text-stone-400 w-4 text-center">{opt.id}</span>
                                  <input 
                                    value={opt.text}
                                    onChange={(e) => handleOptionChange(q.id, opt.id, 'text', e.target.value)}
                                    className="flex-1 px-2 py-1.5 bg-[#FAFAF9] border border-stone-100 rounded text-xs text-stone-600 focus:ring-1 focus:ring-[#D4A373] outline-none focus:bg-white transition-colors"
                                    placeholder="选项内容"
                                  />
                                  <div className="flex items-center gap-1 bg-stone-50 px-2 py-1.5 rounded border border-stone-100">
                                    <span className="text-[10px] text-stone-400">分</span>
                                    <input 
                                      type="number"
                                      value={opt.score}
                                      onChange={(e) => handleOptionChange(q.id, opt.id, 'score', Number(e.target.value))}
                                      className="w-8 bg-transparent text-center text-xs font-mono text-[#D4A373] outline-none"
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-stone-300">
                  <div className="w-16 h-16 mb-4 opacity-10 text-6xl text-center"><Icons.Layout className="w-16 h-16" /></div>
                  <p className="text-sm font-medium">请从左侧选择一个测试开始编辑</p>
                </div>
              )}
            </div>
          </div>
        )}
        
        {/* Modals for Import */}
        {showQuestionImportModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
            <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl animate-fade-in flex flex-col max-h-[90vh]">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-stone-800 flex items-center gap-2"><Icons.FileText className="w-5 h-5 text-stone-400"/> 批量导入题目</h3>
                <button onClick={() => setShowQuestionImportModal(false)}><Icons.X className="w-5 h-5 text-stone-400 hover:text-stone-600"/></button>
              </div>
              <div className="bg-amber-50 p-4 rounded-xl mb-4 border border-amber-100">
                <p className="text-xs font-bold text-amber-700 mb-2">📋 标准格式模板 (请直接复制)</p>
                <div className="bg-white p-3 rounded-lg border border-amber-200 text-xs font-mono text-stone-600 whitespace-pre overflow-x-auto select-all cursor-text">
{`周末想去哪里玩？
A. 游乐园 (1)
B. 图书馆 (3)
C. 家里蹲 (5)
D. 爬山去 (7)

遇到困难怎么办？
A. 找人帮忙 (1)
B. 自己死磕 (3)
C. 放弃躺平 (5)
D. 换个方向 (7)`}
                </div>
                <p className="text-[10px] text-amber-600 mt-2">* 提示：每道题之间空一行。括号内为分值。</p>
              </div>
              <textarea 
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                className="w-full flex-1 p-4 bg-stone-50 border border-stone-200 rounded-xl mb-4 text-xs font-mono focus:ring-2 focus:ring-[#D4A373] outline-none min-h-[150px]"
                placeholder="请将上方模板内容修改后粘贴到这里..."
              />
              <div className="flex justify-end gap-2">
                <button onClick={() => setShowQuestionImportModal(false)} className="px-4 py-2 text-xs font-bold text-stone-500 hover:bg-stone-100 rounded-lg">取消</button>
                <button onClick={handleBulkImportQuestions} className="px-4 py-2 text-xs font-bold text-white bg-[#D4A373] hover:bg-[#C39363] rounded-lg">智能识别并导入</button>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Import Full Quiz (Text Mode) */}
        {showQuizImportModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
            <div className="bg-white rounded-2xl w-full max-w-xl p-6 shadow-2xl animate-fade-in flex flex-col max-h-[90vh]">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-stone-800 flex items-center gap-2"><Icons.FileText className="w-5 h-5 text-stone-400"/> 导入完整测试 (文本模式)</h3>
                <button onClick={() => setShowQuizImportModal(false)}><Icons.X className="w-5 h-5 text-stone-400 hover:text-stone-600"/></button>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl mb-4 border border-blue-100">
                <p className="text-xs font-bold text-blue-700 mb-2">📋 完整测试文本模板 (请直接复制)</p>
                <div className="bg-white p-3 rounded-lg border border-blue-200 text-xs font-mono text-stone-600 whitespace-pre overflow-x-auto select-all cursor-text h-32 overflow-y-scroll">
{`标题: 我的新测试
分类: 性格
标签: 潜意识
描述: 这是一个非常有趣的测试...

[题目]
周末想去哪里玩？
A. 游乐园 (1)
B. 图书馆 (3)
C. 家里蹲 (5)
D. 爬山去 (7)

[结果]
0-5: 结果A | 描述A
6-10: 结果B | 描述B
11-99: 结果C | 描述C`}
                </div>
              </div>
              <textarea 
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                className="w-full flex-1 p-4 bg-stone-50 border border-stone-200 rounded-xl mb-4 text-xs font-mono focus:ring-2 focus:ring-[#D4A373] outline-none min-h-[150px]"
                placeholder="请粘贴完整的测试内容..."
              />
              <div className="flex justify-end gap-2">
                <button onClick={() => setShowQuizImportModal(false)} className="px-4 py-2 text-xs font-bold text-stone-500 hover:bg-stone-100 rounded-lg">取消</button>
                <button onClick={handleImportNewQuiz} className="px-4 py-2 text-xs font-bold text-white bg-blue-500 hover:bg-blue-600 rounded-lg">导入并创建</button>
              </div>
            </div>
          </div>
        )}

        <DeleteConfirmModal 
          isOpen={!!deleteModalTarget} 
          title={deleteModalTarget?.title}
          onConfirm={confirmDeleteQuiz}
          onCancel={() => setDeleteModalTarget(null)}
        />

        {selectedCodeLogs && (
          <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-6">
            <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
              <div className="flex justify-between items-center mb-4 border-b border-stone-100 pb-4">
                <h3 className="font-bold text-stone-800">使用记录: {selectedCodeLogs.code}</h3>
                <button onClick={() => setSelectedCodeLogs(null)}><Icons.X className="w-5 h-5 text-stone-400" /></button>
              </div>
              <div className="max-h-64 overflow-y-auto space-y-3">
                {selectedCodeLogs.logs && selectedCodeLogs.logs.length > 0 ? (
                  selectedCodeLogs.logs.map((log, idx) => (
                    <div key={idx} className="bg-stone-50 p-3 rounded-lg text-xs space-y-1">
                      <div className="flex justify-between text-stone-400">
                        <span>{log.time}</span>
                        <span className="flex items-center gap-1"><Icons.MapPin className="w-3 h-3"/> {log.ip}</span>
                      </div>
                      <div className="text-stone-600 font-medium">结果: {log.resultTitle}</div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-stone-400 py-8 text-sm">暂无使用记录</div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

// ==============================================================================
// 6. 🧠 核心逻辑层 (QuizApp Logic)
// ==============================================================================
const QuizApp = () => {
  const [view, setView] = useState('home'); // home, verification, quiz, result, admin_login, admin_dashboard
  const [quizList, setQuizList] = useState(DEFAULT_QUIZ_LIST);
  const [codes, setCodes] = useState(DEFAULT_CODES);
  
  // Quiz State
  const [activeQuizId, setActiveQuizId] = useState(null);
  const [pendingQuizId, setPendingQuizId] = useState(null); // Waiting for code
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { questionId: score }
  
  // Auth State
  const [inputCode, setInputCode] = useState('');
  const [authError, setAuthError] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  
  const activeQuiz = useMemo(() => quizList.find(q => q.id === activeQuizId), [quizList, activeQuizId]);
  const pendingQuiz = useMemo(() => quizList.find(q => q.id === pendingQuizId), [quizList, pendingQuizId]);
  
  // Handlers
  const initiateAuth = (id) => {
    setPendingQuizId(id);
    setInputCode('');
    setAuthError('');
    setView('verification');
  };

  const handleCodeVerification = () => {
    // 1. Find Code
    const foundCode = codes.find(c => c.code === inputCode && c.status === 'active');
    
    if (!foundCode) {
      setAuthError('无效的通行证代码');
      return;
    }

    // 2. Check Match (Specific ID or All)
    if (foundCode.targetQuizId !== 'all' && foundCode.targetQuizId !== pendingQuizId) {
      setAuthError('此代码不适用于当前测试');
      return;
    }

    // 3. Check Usage
    if (foundCode.usage >= foundCode.maxUsage) {
      setAuthError('此代码已达最大使用次数');
      return;
    }

    // Success! Update Code Usage
    const updatedCodes = codes.map(c => {
      if (c.code === inputCode) {
        return {
          ...c,
          usage: c.usage + 1,
          logs: [...c.logs, { time: new Date().toLocaleString(), ip: 'User', resultTitle: 'Started' }]
        };
      }
      return c;
    });
    setCodes(updatedCodes);
    
    // Start Quiz
    setActiveQuizId(pendingQuizId);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setView('quiz');
  };

  const handleOptionSelect = (score) => {
    const currentQ = activeQuiz.questions[currentQuestionIndex];
    setAnswers(prev => ({ ...prev, [currentQ.id]: score }));
    
    if (currentQuestionIndex < activeQuiz.questions.length - 1) {
      setTimeout(() => setCurrentQuestionIndex(prev => prev + 1), 250); 
    } else {
      setTimeout(() => setView('result'), 250);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const calculateResult = () => {
    if (!activeQuiz) return null;
    const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
    const result = activeQuiz.results.find(r => totalScore >= r.min && totalScore <= r.max) || activeQuiz.results[0];
    return { ...result, score: totalScore };
  };

  const handleAdminLogin = () => {
    if (adminPassword === 'admin') { 
      setView('admin_dashboard');
    } else {
      alert("密码错误 (提示: admin)");
    }
  };

  // Render Views
  if (view === 'admin_dashboard') {
    return <AdminDashboard quizList={quizList} setQuizList={setQuizList} codes={codes} setCodes={setCodes} onExit={() => setView('home')} />;
  }

  if (view === 'admin_login') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FDFCF8]">
        <div className="bg-white p-8 rounded-[32px] shadow-xl w-full max-w-sm border border-stone-100 text-center">
          <div className="w-12 h-12 bg-stone-900 text-white rounded-xl mx-auto flex items-center justify-center mb-6"><Icons.Lock className="w-6 h-6"/></div>
          <h2 className="text-xl font-serif font-bold text-stone-800 mb-2">后台管理</h2>
          <p className="text-xs text-stone-400 mb-6">请输入管理员密钥以继续</p>
          <input 
            type="password" 
            value={adminPassword} 
            onChange={(e) => setAdminPassword(e.target.value)}
            className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl mb-4 text-center focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
            placeholder="Password"
            onKeyDown={(e) => e.key === 'Enter' && handleAdminLogin()}
          />
          <ActionButton onClick={handleAdminLogin}>验证身份</ActionButton>
          <button onClick={() => setView('home')} className="mt-4 text-xs text-stone-400 hover:text-stone-600">返回首页</button>
        </div>
      </div>
    );
  }

  // New: Verification View
  if (view === 'verification' && pendingQuiz) {
    const QuizIcon = Icons[pendingQuiz.icon] || Icons.Sparkles;
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FDFCF8] p-6">
        <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-sm border border-stone-100 overflow-hidden relative">
          <button onClick={() => setView('home')} className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-600"><Icons.X className="w-5 h-5"/></button>
          
          <div className={`h-32 bg-gradient-to-b ${pendingQuiz.color} flex items-center justify-center`}>
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg text-stone-500">
                <QuizIcon className="w-8 h-8" />
             </div>
          </div>
          
          <div className="p-8 text-center">
            <h2 className="text-xl font-serif font-bold text-stone-800 mb-2">{pendingQuiz.title}</h2>
            <p className="text-xs text-stone-400 mb-8">此内容为专属测试，请输入通行证代码以继续。</p>
            
            <div className="relative mb-6">
               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400">
                 <Icons.Key className="w-4 h-4" />
               </div>
               <input 
                 type="text" 
                 value={inputCode} 
                 onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                 className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-center font-mono text-stone-700 focus:outline-none focus:ring-2 focus:ring-[#D4A373] tracking-widest placeholder-stone-300"
                 placeholder="VIP-XXXX"
                 maxLength={10}
               />
            </div>
            
            {authError && <div className="text-xs text-rose-500 font-bold mb-4 animate-bounce">{authError}</div>}
            
            <ActionButton onClick={handleCodeVerification} disabled={!inputCode}><Icons.Unlock className="w-4 h-4"/> 验证并开始</ActionButton>
            
            <div className="mt-6 pt-6 border-t border-stone-50 text-[10px] text-stone-400">
               没有通行证？<span className="underline decoration-stone-300 cursor-not-allowed">联系管理员获取</span>
               <div className="mt-1 font-mono text-stone-300">演示码: VIP8888 (通用) / FOX2026 (单次)</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'quiz' && activeQuiz) {
    const currentQ = activeQuiz.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / activeQuiz.questions.length) * 100;
    
    return (
      <div className={`min-h-screen bg-gradient-to-b ${activeQuiz.color} flex flex-col items-center justify-center p-6 transition-colors duration-1000`}>
        <div className="w-full max-w-lg">
          <div className="flex justify-between items-center mb-8 px-2">
             <button onClick={() => setView('home')} className="p-2 bg-white/50 backdrop-blur rounded-full hover:bg-white transition-colors text-stone-600"><Icons.X className="w-5 h-5"/></button>
             <span className="text-xs font-bold text-stone-500 bg-white/50 px-3 py-1 rounded-full">{currentQuestionIndex + 1} / {activeQuiz.questions.length}</span>
          </div>
          
          <div className="bg-white/80 backdrop-blur-xl rounded-[40px] p-8 shadow-2xl border border-white/50 relative overflow-hidden min-h-[400px] flex flex-col">
            <div className="absolute top-0 left-0 h-1.5 bg-[#D4A373] transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
            
            <h2 className="text-2xl font-serif font-bold text-stone-800 mb-8 leading-snug mt-4">{currentQ.question}</h2>
            
            <div className="space-y-3 flex-1">
              {currentQ.options.map((opt) => (
                <button 
                  key={opt.id}
                  onClick={() => handleOptionSelect(opt.score)}
                  className="w-full p-4 text-left bg-white border border-stone-100 rounded-2xl hover:bg-[#D4A373] hover:text-white hover:border-[#D4A373] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group flex items-center gap-4"
                >
                  <span className="w-8 h-8 rounded-lg bg-stone-100 text-stone-500 flex items-center justify-center text-sm font-bold group-hover:bg-white/20 group-hover:text-white transition-colors">{opt.id}</span>
                  <span className="font-medium text-sm">{opt.text}</span>
                </button>
              ))}
            </div>

            {/* Back Button Implementation */}
            <div className="mt-6 pt-4 border-t border-stone-100/50 flex justify-start">
               <button 
                 onClick={handlePrevQuestion}
                 disabled={currentQuestionIndex === 0}
                 className={`flex items-center gap-1 text-xs font-bold transition-colors ${currentQuestionIndex === 0 ? 'text-stone-300 cursor-not-allowed' : 'text-stone-500 hover:text-stone-800'}`}
               >
                 <Icons.ArrowLeft className="w-3 h-3" /> 返回上一题
               </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'result' && activeQuiz) {
    const result = calculateResult();
    const IconC = Icons[activeQuiz.icon] || Icons.Sparkles;
    return (
      <div className={`min-h-screen bg-gradient-to-b ${activeQuiz.color} flex flex-col items-center justify-center p-6`}>
        <div className="w-full max-w-md bg-white/90 backdrop-blur-xl rounded-[40px] shadow-2xl overflow-hidden animate-fade-in border border-white">
          <div className="h-40 bg-stone-800 relative flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
             <div className="relative z-10 text-center">
               <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-3 text-white">
                 <IconC className="w-8 h-8" />
               </div>
               <div className="text-stone-400 text-xs tracking-widest uppercase">Analysis Complete</div>
             </div>
          </div>
          <div className="p-10 text-center -mt-10 relative z-10">
             <div className="inline-block bg-white px-6 py-2 rounded-full shadow-sm text-sm font-bold text-[#D4A373] mb-6">{result.title}</div>
             <p className="text-stone-600 leading-relaxed mb-8">{result.desc}</p>
             <div className="space-y-3">
               <ActionButton onClick={() => initiateAuth(activeQuiz.id)}>再测一次</ActionButton>
               <ActionButton variant="outline" onClick={() => setView('home')}>返回大厅</ActionButton>
             </div>
          </div>
        </div>
      </div>
    );
  }

  // Home View
  return (
    <div className="min-h-screen bg-[#FDFCF8] font-sans text-stone-800">
      <header className="sticky top-0 z-30 bg-[#FDFCF8]/90 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-stone-800 to-stone-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-stone-200">
              <Icons.Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight">InnerCosmos</span>
          </div>
          <div className="flex gap-4">
             {/* Hidden Admin Trigger */}
             <button onClick={() => setView('admin_login')} className="p-2 text-stone-300 hover:text-stone-800 transition-colors"><Icons.Settings className="w-5 h-5"/></button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-800">探索你的内在宇宙</h1>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">每一个回答，都是通往真实自我的坐标。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizList.filter(q => q.status === 'published').map(quiz => (
            <QuizGridCard key={quiz.id} quiz={quiz} onClick={() => initiateAuth(quiz.id)} />
          ))}
        </div>
        
        {quizList.filter(q => q.status === 'published').length === 0 && (
           <div className="text-center py-20 text-stone-400">
             <Icons.Ghost className="w-12 h-12 mx-auto mb-4 opacity-20"/>
             <p>暂无公开测试，请进入后台发布内容</p>
           </div>
        )}
      </main>
    </div>
  );
};

export default function App() {
  return <QuizApp />;
}