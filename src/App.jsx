
// R2D2 — LAYER 4: Calendar · Self-Care · Recovery · Discipline · Goals · Export
// Complete standalone — supersedes Layer 3.

import { useState, useEffect, useMemo, useCallback, useRef } from "react";

// ─── STYLES ───────────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=DM+Mono:wght@400;500&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html,body{height:100%}
    body{
      background:#060709;color:#e2e4ec;font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;
      background-image:radial-gradient(ellipse 80% 50% at 50% -20%,rgba(245,158,11,0.07) 0%,transparent 60%),radial-gradient(ellipse 60% 40% at 80% 80%,rgba(0,212,255,0.04) 0%,transparent 50%);
    }
    ::-webkit-scrollbar{width:3px;height:3px}::-webkit-scrollbar-track{background:transparent}
    ::-webkit-scrollbar-thumb{background:rgba(245,158,11,0.3);border-radius:3px}::-webkit-scrollbar-thumb:hover{background:rgba(245,158,11,0.6)}
    input,select,textarea,button{font-family:inherit}
    .cell-done  {background:rgba(0,255,136,0.18)!important;color:#00ff88!important;border-color:rgba(0,255,136,0.55)!important;box-shadow:inset 0 0 10px rgba(0,255,136,0.1),0 0 6px rgba(0,255,136,0.2)!important}
    .cell-missed{background:rgba(255,59,92,0.15)!important;color:#ff6b85!important;border-color:rgba(255,59,92,0.5)!important}
    .cell-skipped{background:rgba(100,104,130,0.15)!important;color:#8a8ea8!important;border-color:rgba(100,104,130,0.4)!important}
    .cell-empty{background:rgba(255,255,255,0.06)!important;color:rgba(255,255,255,0.25)!important;border-color:rgba(255,255,255,0.15)!important;cursor:pointer!important}
    .cell-done:hover{background:rgba(0,255,136,0.28)!important;transform:scale(1.12)!important}
    .cell-missed:hover{background:rgba(255,59,92,0.25)!important;transform:scale(1.12)!important}
    .cell-empty:hover{background:rgba(255,255,255,0.12)!important;border-color:rgba(245,158,11,0.5)!important;transform:scale(1.12)!important}
    @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes slideIn{from{transform:translateX(-100%)}to{transform:translateX(0)}}
    @keyframes scaleIn{from{opacity:0;transform:scale(0.94)}to{opacity:1;transform:scale(1)}}
    @keyframes drawLine{from{stroke-dashoffset:1000}to{stroke-dashoffset:0}}
    @keyframes calPop{from{opacity:0;transform:scale(0.95) translateY(6px)}to{opacity:1;transform:none}}
    @keyframes shimmer{0%{opacity:0.5}50%{opacity:1}100%{opacity:0.5}}
    .fade-up{animation:fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both}
    .fade-in{animation:fadeIn 0.3s ease both}
    .scale-in{animation:scaleIn 0.2s cubic-bezier(0.16,1,0.3,1) both}
    .cal-pop{animation:calPop 0.25s cubic-bezier(0.16,1,0.3,1) both}
    .s1{animation-delay:.06s}.s2{animation-delay:.12s}.s3{animation-delay:.18s}.s4{animation-delay:.24s}.s5{animation-delay:.3s}
    .nav-item{transition:all .18s ease!important}
    .nav-item:hover{background:rgba(255,255,255,0.05)!important;padding-left:18px!important}
    .card-hover{transition:all .22s ease}
    .card-hover:hover{transform:translateY(-2px);border-color:rgba(255,255,255,0.11)!important;box-shadow:0 12px 40px rgba(0,0,0,0.45),0 0 0 1px rgba(255,255,255,0.04)!important}
    .mod-card{transition:all .2s ease}.mod-card:hover{transform:translateY(-1px);box-shadow:0 8px 28px rgba(0,0,0,0.4)!important}
    .row-hover{transition:background .12s ease}.row-hover:hover{background:rgba(255,255,255,0.03)!important}
    .ex-row:hover{background:rgba(255,255,255,0.025)!important}
    .set-row:hover{background:rgba(255,255,255,0.02)!important}
    .insight-card{transition:all .22s ease}.insight-card:hover{transform:translateY(-3px);box-shadow:0 20px 60px rgba(0,0,0,0.5)!important}
    .qa-btn{transition:all .18s ease!important}.qa-btn:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,0.3)!important}
    .tab-btn,.cal-day{transition:all .15s ease}
    .cal-day:hover{border-color:rgba(245,158,11,0.5)!important;z-index:2;transform:scale(1.02)}
    input:focus,select:focus,textarea:focus{border-color:rgba(245,158,11,0.6)!important;outline:none;box-shadow:0 0 0 3px rgba(245,158,11,0.08)!important}
    .goal-bar{transition:width .9s cubic-bezier(0.4,0,0.2,1)}
    .heat-cell{transition:all .12s ease}.heat-cell:hover{transform:scale(1.4);z-index:10;position:relative}
    .draw-line{stroke-dasharray:1000;animation:drawLine 1.4s cubic-bezier(0.4,0,0.2,1) forwards}
    .grad-text{background:linear-gradient(135deg,#f59e0b 0%,#fb923c 50%,#fbbf24 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
    .glass{background:rgba(12,13,16,0.85)!important;backdrop-filter:blur(24px)!important;-webkit-backdrop-filter:blur(24px)!important}
    @media print{aside,button,.qa-btn,.tab-btn{display:none!important}body{background:white!important;color:black!important}main{padding:0!important}*{box-shadow:none!important;border-color:#ccc!important}}
  `}</style>
);
// ─── TOKENS ───────────────────────────────────────────────────────────────────
const T={
  bg:'#090c11',
  surface:'rgba(255,255,255,0.04)',
  surfaceHi:'rgba(255,255,255,0.07)',
  card:'rgba(255,255,255,0.05)',
  cardHi:'rgba(255,255,255,0.09)',
  border:'rgba(255,255,255,0.1)',
  borderHi:'rgba(255,255,255,0.18)',
  borderGlow:'rgba(245,158,11,0.45)',
  amber:'#f59e0b',  amberBright:'#fbbf24',  amberDim:'rgba(245,158,11,0.15)',
  cyan:'#06b6d4',   cyanDim:'rgba(6,182,212,0.14)',
  green:'#22c55e',  greenDim:'rgba(34,197,94,0.14)',
  red:'#ef4444',    redDim:'rgba(239,68,68,0.14)',
  purple:'#a78bfa', purpleDim:'rgba(167,139,250,0.14)',
  orange:'#f97316', orangeDim:'rgba(249,115,22,0.14)',
  blue:'#3b82f6',   blueDim:'rgba(59,130,246,0.14)',
  lime:'#84cc16',   limeDim:'rgba(132,204,22,0.14)',
  pink:'#ec4899',   pinkDim:'rgba(236,72,153,0.14)',
  indigo:'#6366f1', indigoDim:'rgba(99,102,241,0.14)',
  teal:'#14b8a6',   tealDim:'rgba(20,184,166,0.14)',
  text:'#f1f5f9',
  textSub:'rgba(241,245,249,0.65)',
  textDim:'rgba(241,245,249,0.38)',
  mono:"'DM Mono',monospace",
  sans:"'DM Sans',sans-serif",
  shadowSm:'0 2px 8px rgba(0,0,0,0.5)',
  shadowMd:'0 4px 20px rgba(0,0,0,0.6)',
  shadowLg:'0 12px 48px rgba(0,0,0,0.7)',
  shadowXl:'0 24px 80px rgba(0,0,0,0.8)',
};
// ─── MODULES ──────────────────────────────────────────────────────────────────
const MODS=[
  {id:'habits',    label:'Habits',    sym:'⬡',color:'#00ff88',desc:'Daily habit checklist'},
  {id:'academics', label:'Academics', sym:'⬢',color:'#00d4ff',desc:'Subject study grid'},
  {id:'workout',   label:'Workout',   sym:'◆',color:'#f59e0b',desc:'Training logs & volume'},
  {id:'body',      label:'Body',      sym:'○',color:'#9d71ff',desc:'Weight & measurements'},
  {id:'goals',     label:'Goals',     sym:'◎',color:'#fb923c',desc:'SMART goals & milestones'},
  {id:'selfCare',  label:'Self-Care', sym:'◇',color:'#f472b6',desc:'Skincare & grooming'},
  {id:'recovery',  label:'Recovery',  sym:'◑',color:'#818cf8',desc:'Sleep & soreness'},
  {id:'discipline',label:'Discipline',sym:'◉',color:'#ef4444',desc:'Screen time & focus'},
  {id:'analytics', label:'Analytics', sym:'∿',color:'#0ea5e9',desc:'Insights & patterns'},
  {id:'nutrition',  label:'Nutrition',  sym:'◐',color:'#84cc16',desc:'Macro tracking'},
  {id:'aiCoach',    label:'AI Coach',   sym:'⚡',color:'#a78bfa',desc:'Claude AI assistant'},
  {id:'mood',       label:'Mood',       sym:'◕',color:'#a78bfa',desc:'Daily mood tracking'},
  {id:'pomodoro',   label:'Pomodoro',   sym:'◎',color:'#f59e0b',desc:'Focus timer sessions'},
  {id:'supplements',label:'Supplements',sym:'⚗',color:'#34d399',desc:'Supplement tracker'},
  {id:'schedule',   label:'Schedule',   sym:'▦',color:'#00d4ff',desc:'Timetable & exams'},
];

const NAV=[
  {id:'dashboard', label:'Dashboard',   sym:'⌂', always:true},
  {id:'habits',    label:'Habits',       sym:'⬡', mod:'habits'},
  {id:'academics', label:'Academics',    sym:'⬢', mod:'academics'},
  {id:'workout',   label:'Workout',      sym:'◆', mod:'workout'},
  {id:'body',      label:'Body',         sym:'○', mod:'body'},
  {id:'nutrition', label:'Fuel',         sym:'◐', mod:'nutrition'},
  {id:'goals',     label:'Goals',        sym:'◎', mod:'goals'},
  {id:'discipline',label:'Discipline',   sym:'◉', mod:'discipline'},
  {id:'recovery',  label:'Recovery',     sym:'◑', mod:'recovery'},
  {id:'selfCare',  label:'Self-Care',    sym:'◇', mod:'selfCare'},
  {id:'mood',      label:'Mood',         sym:'◕', mod:'mood'},
  {id:'pomodoro',  label:'Pomodoro',     sym:'◉', mod:'pomodoro'},
  {id:'schedule',  label:'Schedule',     sym:'▦', mod:'schedule'},
  {id:'analytics', label:'Analytics',    sym:'∿', mod:'analytics'},
  {id:'aiCoach',   label:'AI Coach',     sym:'⚡', mod:'aiCoach'},
  {id:'settings',  label:'Settings',     sym:'⚙', always:true},
];

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const DAYS7     = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const CYCLE     = ['done','missed','skipped',null];
const ICONS     = {done:'✓',missed:'✕',skipped:'↻',null:''};
const SUB_HABITS= ['Studied','Revision','Assignment','Project'];
const MEASURE_FIELDS=[
  {key:'height',label:'Height (cm)'},{key:'chest',label:'Chest'},{key:'waist',label:'Waist'},{key:'hips',label:'Hips'},
  {key:'neck',label:'Neck'},{key:'thigh',label:'Thigh'},{key:'biceps',label:'Biceps'},{key:'calf',label:'Calf'},
];
const WORKOUT_TEMPLATES=[
  {name:'Push Day',  exercises:['Bench Press','Incline DB Press','Overhead Press','Tricep Pushdown','Lateral Raise']},
  {name:'Pull Day',  exercises:['Deadlift','Barbell Row','Lat Pulldown','Face Pull','Bicep Curl']},
  {name:'Leg Day',   exercises:['Squat','Romanian Deadlift','Leg Press','Leg Curl','Calf Raise']},
  {name:'Upper Body',exercises:['Bench Press','Barbell Row','Overhead Press','Lat Pulldown','Bicep Curl']},
  {name:'Full Body', exercises:['Squat','Bench Press','Barbell Row','Overhead Press','Romanian Deadlift']},
];

// Self-care rows
const SKINCARE_ROWS=[
  {id:'sc_fw',   title:'Face Wash',       icon:'💧',group:'AM/PM'},
  {id:'sc_moist',title:'Moisturizer',     icon:'✨',group:'AM/PM'},
  {id:'sc_sun',  title:'Sunscreen SPF',   icon:'☀️',group:'AM'},
  {id:'sc_night',title:'Night Routine',   icon:'🌙',group:'PM'},
  {id:'sc_hair', title:'Hair Care',       icon:'💈',group:'Weekly'},
  {id:'sc_beard',title:'Beard Care',      icon:'✂️',group:'Daily'},
  {id:'sc_lips', title:'Lip Balm',        icon:'💋',group:'Daily'},
];

// Recovery rows
const RECOVERY_ROWS=[
  {id:'rv_sleep', title:'8h Sleep',   icon:'💤',type:'check'},
  {id:'rv_water', title:'2L Water',   icon:'💧',type:'check'},
  {id:'rv_stretch',title:'Stretch',   icon:'🧘',type:'check'},
  {id:'rv_noalc', title:'No Alcohol', icon:'🚫',type:'check'},
];

// Discipline rows
const DISCIPLINE_ROWS=[
  {id:'di_noporn',  title:'No Fap',         icon:'🔴',color:'#ef4444'},
  {id:'di_screen',  title:'<2h Screen',      icon:'📵',color:'#f59e0b'},
  {id:'di_nosnack', title:'No Junk Food',    icon:'🥗',color:'#84cc16'},
  {id:'di_nolate',  title:'Sleep By 11PM',   icon:'🌙',color:'#818cf8'},
  {id:'di_cold',    title:'Cold Shower',     icon:'🥶',color:'#00d4ff'},
  {id:'di_nophone', title:'No Phone AM',     icon:'📱',color:'#fb923c'},
];

// ─── UTILS ───────────────────────────────────────────────────────────────────
const dateKey=(d=new Date())=>d.toISOString().split('T')[0];
const nowKey=()=>dateKey();
const uid=()=>'id_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);

function lastNDays(n){
  return Array.from({length:n},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(n-1-i));return dateKey(d);});
}
const last7=()=>lastNDays(7);
const last28=()=>lastNDays(28);

function dayLabel(dk){
  const d=new Date(dk+'T00:00:00');return DAYS7[d.getDay()===0?6:d.getDay()-1];
}
function dayOfWeekIdx(dk){const d=new Date(dk+'T00:00:00');return d.getDay()===0?6:d.getDay()-1;}

function dayScore(cells,ids,dk){
  if(!cells[dk])return null;
  let s=0,n=0;
  ids.forEach(id=>{const v=cells[dk][id];if(v!==undefined){n++;if(v==='done')s+=1;else if(v==='skipped')s+=0.5;}});
  return n?Math.round((s/n)*100):null;
}
function habitPct(cells,hid,days){
  let d=0,t=0;days.forEach(dk=>{const s=cells[dk]?.[hid];if(s!==undefined){t++;if(s==='done')d++;}});return t?Math.round(d/t*100):0;
}
function streak(cells,hid){
  let s=0;const d=new Date();
  while(true){if(cells[dateKey(d)]?.[hid]!=='done')break;s++;d.setDate(d.getDate()-1);}return s;
}
function movAvg(arr,w=3){
  return arr.map((_,i)=>{const sl=arr.slice(Math.max(0,i-w+1),i+1).filter(x=>x!=null);return sl.length?sl.reduce((a,b)=>a+b)/sl.length:null;});
}

// calendar helpers
function monthDays(year,month){
  const days=[];
  const first=new Date(year,month,1);
  const last=new Date(year,month+1,0);
  // pad start (Mon=0)
  let dow=first.getDay()===0?6:first.getDay()-1;
  for(let i=0;i<dow;i++)days.push(null);
  for(let d=1;d<=last.getDate();d++)days.push(new Date(year,month,d));
  return days;
}
function fmtDate(d){return d.toISOString().split('T')[0];}
function monthName(m){return['January','February','March','April','May','June','July','August','September','October','November','December'][m];}

// ─── DEFAULT DATA ─────────────────────────────────────────────────────────────
function buildDefaults(){
  return {
    user:{name:'',units:'kg',greeting:''},
    modules:{habits:true,academics:true,workout:true,body:true,goals:true,nutrition:true,selfCare:true,recovery:true,discipline:true,analytics:true,aiCoach:true,mood:true,pomodoro:true,supplements:true,schedule:true},
    habits:[],cells:{},
    acSubjects:[],
    acCols:[
      {id:'c_mon',label:'Mon',type:'day',order:0},{id:'c_tue',label:'Tue',type:'day',order:1},
      {id:'c_wed',label:'Wed',type:'day',order:2},{id:'c_thu',label:'Thu',type:'day',order:3},
      {id:'c_fri',label:'Fri',type:'day',order:4},{id:'c_sat',label:'Sat',type:'day',order:5},
      {id:'c_sun',label:'Sun',type:'day',order:6},
    ],
    acCells:{},scCells:{},recCells:{},disCells:{},
    weightEntries:[],measurements:[],workoutSessions:[],goals:[],
    nuCells:{},moodLog:{},pomSessions:[],customRoutines:[],
    supplements:SUPPS_DEFAULT,suppCells:{},foodLog:{},
    lectures:[],exams:[],photos:[],
  };
}
function loadData(){
  try{const s=localStorage.getItem('r2d2_v1');if(s)return JSON.parse(s);}catch(_){}
  return buildDefaults();
}

// ─── ANALYTICS ENGINE (carried from L3) ───────────────────────────────────────
function runAnalytics(data){
  const {habits,cells}=data;
  const enabled=habits.filter(h=>h.enabled),ids=enabled.map(h=>h.id);
  const days28=last28(),days7=last7(),today=nowKey();
  const dailyScores=days28.map(d=>dayScore(cells,ids,d));
  const habitStats=enabled.map(h=>{
    const pct7=habitPct(cells,h.id,days7),pct28=habitPct(cells,h.id,days28),str=streak(cells,h.id);
    const weeks=[0,1,2,3].map(wi=>habitPct(cells,h.id,days28.slice(wi*7,(wi+1)*7)));
    return{...h,pct7,pct28,streak:str,inconsistency:Math.max(...weeks)-Math.min(...weeks),weeks};
  });
  const sorted28=[...habitStats].sort((a,b)=>b.pct28-a.pct28);
  const worst3=sorted28.slice(-3).reverse(),best3=sorted28.slice(0,3);
  const dowScores=Array.from({length:7},(_,di)=>{const ds=days28.filter(d=>dayOfWeekIdx(d)===di),sc=ds.map(d=>dayScore(cells,ids,d)).filter(x=>x!=null);return sc.length?Math.round(sc.reduce((a,b)=>a+b)/sc.length):null;});
  const bestDow=dowScores.indexOf(Math.max(...dowScores.filter(x=>x!=null)));
  const worstDow=dowScores.indexOf(Math.min(...dowScores.filter(x=>x!=null)));
  const cats={};MODS.forEach(m=>{cats[m.id]={score:0,count:0,color:m.color,label:m.label};});
  habitStats.forEach(h=>{if(cats[h.category]){cats[h.category].score+=h.pct28;cats[h.category].count++;}});
  const radarData=MODS.filter(m=>cats[m.id].count>0).map(m=>({label:m.label,color:m.color,value:Math.round(cats[m.id].score/cats[m.id].count)}));
  const weeklyAvgs=[0,1,2,3].map(wi=>{const ds=days28.slice(wi*7,(wi+1)*7),sc=ds.map(d=>dayScore(cells,ids,d)).filter(x=>x!=null);return sc.length?Math.round(sc.reduce((a,b)=>a+b)/sc.length):null;});
  const heatmap=days28.map(d=>({date:d,score:dayScore(cells,ids,d),label:dayLabel(d)}));
  const catAvg=id=>cats[id].count?Math.round(cats[id].score/cats[id].count):0;
  const identities=[
    {label:'Athlete',    desc:'Trains consistently',   score:Math.round(catAvg('workout')*.6+catAvg('recovery')*.4), color:T.amber},
    {label:'Scholar',    desc:'Studies daily',          score:catAvg('academics'),                                     color:T.cyan},
    {label:'Disciplined',desc:'Controls impulses',      score:catAvg('discipline'),                                    color:T.red},
    {label:'Self-Care',  desc:'Maintains routines',     score:Math.round(catAvg('selfCare')*.6+catAvg('habits')*.4),  color:T.pink},
    {label:'Optimized',  desc:'Tracks & improves',      score:Math.round(dailyScores.filter(x=>x!=null).reduce((a,b)=>a+b,0)/(dailyScores.filter(x=>x!=null).length||1)),color:T.green},
  ];
  const topIdentity=[...identities].sort((a,b)=>b.score-a.score)[0];
  const valid=dailyScores.filter(x=>x!=null);
  const consistencyPct=valid.length?Math.round(valid.filter(x=>x>=50).length/valid.length*100):0;

  const patterns=[];
  const gym=habits.find(h=>h.category==='workout');
  const nophone=habits.find(h=>h.category==='discipline');
  if(gym){const gd=Array.from({length:7},(_,di)=>{const ds=days28.filter(d=>dayOfWeekIdx(d)===di);const ms=ds.filter(d=>cells[d]?.[gym.id]==='missed').length;return ds.length?ms/ds.length:0;});const wgd=gd.indexOf(Math.max(...gd));if(gd[wgd]>0.4)patterns.push({type:'warning',icon:'📅',color:T.red,title:`Skip gym most on ${DAYS7[wgd]}s`,body:`${Math.round(gd[wgd]*100)}% miss rate — plan lighter session`,confidence:Math.round(gd[wgd]*100)});}
  if(bestDow>=0&&dowScores[bestDow]!=null)patterns.push({type:'positive',icon:'⚡',color:T.green,title:`${DAYS7[bestDow]}s are your best days`,body:`Average ${dowScores[bestDow]}% — your peak window`,confidence:dowScores[bestDow]});
  const longStr=habitStats.filter(h=>h.streak>=3).sort((a,b)=>b.streak-a.streak)[0];
  if(longStr&&cells[today]?.[longStr.id]!=='done')patterns.push({type:'warning',icon:'🔥',color:T.amber,title:`${longStr.streak}-day streak at risk`,body:`"${longStr.title}" not logged today`,confidence:85});
  if(worst3[0]&&worst3[0].pct28<40)patterns.push({type:'insight',icon:'⚠',color:T.orange,title:`"${worst3[0].title}" — critical weak spot`,body:`${worst3[0].pct28}% in 28d — focus here`,confidence:90});
  const trend=weeklyAvgs.filter(x=>x!=null);if(trend.length>=3&&trend[trend.length-1]-trend[0]<-8)patterns.push({type:'warning',icon:'📉',color:T.red,title:`Downward trend: −${Math.abs(Math.round(trend[trend.length-1]-trend[0]))}pts`,body:'Consistency dropping — identify root cause',confidence:75});

  return{habitStats,worst3,best3,dowScores,bestDow,worstDow,radarData,weeklyAvgs,dailyScores,heatmap,patterns,identities,topIdentity,consistencyPct,catAvg,mostIncon:[...habitStats].sort((a,b)=>b.inconsistency-a.inconsistency).slice(0,3)};
}

// ─── SHARED UI ─────────────────────────────────────────────────────────────────




// ─── RING ─────────────────────────────────────────────────────────────────────
function Ring({pct,r=32,stroke=3,color=T.amber}){
  const c=2*Math.PI*r,fill=c*(pct/100),gap=c-fill;
  return(<svg width={r*2+stroke*2} height={r*2+stroke*2} style={{transform:'rotate(-90deg)',overflow:'visible'}}>
    <circle cx={r+stroke} cy={r+stroke} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke}/>
    <circle cx={r+stroke} cy={r+stroke} r={r} fill="none" stroke={color} strokeWidth={stroke}
      strokeDasharray={`${fill} ${gap}`} strokeLinecap="round"
      style={{filter:`drop-shadow(0 0 ${stroke*3}px ${color}80)`,transition:'stroke-dasharray .6s cubic-bezier(0.4,0,0.2,1)'}}/>
  </svg>);
}

// ─── BADGE ────────────────────────────────────────────────────────────────────
function Badge({label,color=T.amber}){
  return(<span style={{display:'inline-flex',alignItems:'center',gap:4,background:`${color}14`,border:`1px solid ${color}35`,borderRadius:6,padding:'2px 8px',fontFamily:T.mono,fontSize:9,color,letterSpacing:'0.06em',fontWeight:500,whiteSpace:'nowrap'}}>{label}</span>);
}

// ─── BTN ──────────────────────────────────────────────────────────────────────
function Btn({onClick,children,color=T.amber,variant='outline',style:sx={},disabled=false}){
  const base={borderRadius:8,padding:'7px 14px',fontFamily:T.sans,fontSize:12.5,fontWeight:600,cursor:disabled?'default':'pointer',transition:'all .18s ease',border:'1px solid',letterSpacing:'-0.01em',opacity:disabled?0.45:1};
  const styles=variant==='solid'
    ?{...base,background:`linear-gradient(135deg,${color},${color}cc)`,borderColor:color,color:'#000',boxShadow:`0 4px 14px ${color}40`}
    :{...base,background:`${color}10`,borderColor:`${color}35`,color};
  return(<button onClick={onClick} disabled={disabled} style={{...styles,...sx}}
    onMouseOver={e=>{if(!disabled){e.currentTarget.style.transform='translateY(-1px)';e.currentTarget.style.boxShadow=`0 6px 20px ${color}30`;}}}
    onMouseOut={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow=variant==='solid'?`0 4px 14px ${color}40`:'';}}>
    {children}
  </button>);
}

// ─── INPUT ────────────────────────────────────────────────────────────────────
function Input({value,onChange,placeholder,type='text',autoFocus,onKeyDown,style:sx={},min,max,step}){
  return(<input value={value} onChange={onChange} placeholder={placeholder} type={type} autoFocus={autoFocus} onKeyDown={onKeyDown} min={min} max={max} step={step}
    style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:8,padding:'8px 12px',color:T.text,fontFamily:T.sans,fontSize:13,width:'100%',transition:'all .18s ease',...sx}}/>);
}

// ─── STAT PILL ────────────────────────────────────────────────────────────────
function StatPill({label,value,color=T.amber,icon}){
  return(<div className="card-hover" style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'14px 18px',display:'flex',flexDirection:'column',gap:6,flex:1,minWidth:110,boxShadow:T.shadowSm}}>
    <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',display:'flex',alignItems:'center',gap:5}}>{icon&&<span>{icon}</span>}{label}</div>
    <div style={{fontFamily:T.mono,fontSize:22,fontWeight:700,color,lineHeight:1,letterSpacing:'-0.02em',textShadow:`0 0 20px ${color}40`}}>{value}</div>
  </div>);
}

// ─── SECTION HEAD ─────────────────────────────────────────────────────────────
function SectionHead({icon,title,sub,color=T.amber,right,children}){
  return(<div style={{marginBottom:24}}>
    <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:16}}>
      <div>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:4}}>
          {icon&&<span style={{fontSize:16,color,filter:`drop-shadow(0 0 6px ${color}80)`}}>{icon}</span>}
          <h2 style={{fontFamily:T.sans,fontWeight:700,fontSize:26,color:T.text,letterSpacing:'-0.03em',lineHeight:1}}>{title}</h2>
        </div>
        {sub&&<p style={{fontFamily:T.sans,fontSize:13,color:T.textSub,lineHeight:1.5,marginLeft:icon?26:0}}>{sub}</p>}
        {children&&<div style={{marginLeft:icon?26:0,marginTop:4}}>{children}</div>}
      </div>
      {right&&<div style={{flexShrink:0}}>{right}</div>}
    </div>
    <div style={{height:1,background:`linear-gradient(90deg,${color}40,${color}10,transparent)`,marginTop:14,borderRadius:1}}/>
  </div>);
}

// ─── CELL ─────────────────────────────────────────────────────────────────────
function Cell({state,onClick,size=34}){
  const cls=`cell-${state||'empty'}`;
  return(<button className={cls} onClick={onClick}
    style={{width:size,height:size,borderRadius:size<=30?6:8,border:'1px solid',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',fontFamily:T.mono,fontSize:size<=28?10:12,fontWeight:600,flexShrink:0,transition:'all .12s ease'}}>
    {ICONS[state]}
  </button>);
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
function Sidebar({page,setPage,modules,mobile,open,onClose,onLogout}){
  if(mobile&&!open)return null;
  return(<>
    {mobile&&<div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.7)',zIndex:40,backdropFilter:'blur(8px)'}}/>}
    <aside className="glass" style={{position:'fixed',left:0,top:0,bottom:0,width:232,borderRight:`1px solid ${T.border}`,display:'flex',flexDirection:'column',zIndex:50,overflowY:'auto',animation:mobile?'slideIn 0.22s cubic-bezier(0.16,1,0.3,1)':undefined,boxShadow:'4px 0 48px rgba(0,0,0,0.5)'}}>
      {/* Logo */}
      <div style={{padding:'22px 22px 16px',borderBottom:`1px solid ${T.border}`,flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <div style={{width:32,height:32,borderRadius:8,background:'linear-gradient(135deg,#f59e0b,#fb923c)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,flexShrink:0,boxShadow:'0 4px 12px rgba(245,158,11,0.4)'}}>⚡</div>
          <div>
            <div style={{fontFamily:T.sans,fontWeight:700,fontSize:14,color:T.text,letterSpacing:'-0.02em',lineHeight:1}}>R2D2</div>
            <div style={{fontFamily:T.mono,fontSize:9,color:T.amber,marginTop:2,letterSpacing:'0.1em',opacity:0.8}}>R2D2</div>
          </div>
        </div>
      </div>
      {/* Nav */}
      <nav style={{flex:1,padding:'10px 10px',display:'flex',flexDirection:'column',gap:1,overflowY:'auto'}}>
        {NAV.map((item,idx)=>{
          const enabled=item.always||(item.mod&&modules[item.mod]);
          const active=page===item.id;
          const modDef=MODS.find(m=>m.id===item.mod);
          const accentColor=modDef?.color||T.amber;
          return(<button key={item.id} onClick={()=>{if(enabled){setPage(item.id);onClose();}}} className="nav-item"
            style={{
              display:'flex',alignItems:'center',gap:10,
              padding:'9px 12px',borderRadius:10,border:'none',
              width:'100%',textAlign:'left',
              cursor:enabled?'pointer':'default',
              background:active?`linear-gradient(135deg,${accentColor}18,${accentColor}08)`:'transparent',
              color:active?accentColor:enabled?T.text:T.textDim,
              fontFamily:T.sans,fontSize:12.5,fontWeight:active?600:400,
              transition:'all .18s ease',
              borderLeft:active?`2px solid ${accentColor}`:'2px solid transparent',
              opacity:enabled?1:0.35,
            }}>
            <span style={{fontSize:13,color:active?accentColor:enabled?modDef?.color||T.textSub:T.textDim,flexShrink:0,filter:active?`drop-shadow(0 0 4px ${accentColor}90)`:undefined}}>{item.sym}</span>
            <span style={{flex:1,letterSpacing:'-0.01em'}}>{item.label}</span>
            {active&&<div style={{width:5,height:5,borderRadius:'50%',background:accentColor,flexShrink:0,boxShadow:`0 0 6px ${accentColor}`}}/>}
            {!enabled&&<span style={{fontFamily:T.mono,fontSize:10,color:T.textDim,letterSpacing:'0.06em'}}>OFF</span>}
          </button>);
        })}
      </nav>
      {/* Footer */}
      <div style={{padding:'14px 20px',borderTop:`1px solid ${T.border}`,flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <div style={{width:30,height:30,borderRadius:'50%',background:'linear-gradient(135deg,rgba(245,158,11,0.3),rgba(251,146,60,0.2))',border:`1px solid ${T.border}`,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:T.sans,fontWeight:700,fontSize:12,color:T.amber,flexShrink:0}}>{(modules.userName||'?')[0]?.toUpperCase()}</div>
          <div style={{flex:1}}>
            <div style={{fontFamily:T.sans,fontWeight:600,fontSize:12.5,color:T.text,lineHeight:1.2}}>{modules.userName||'Operator'}</div>
            <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,marginTop:1}}>Katowice · Poland</div>
          </div>
        </div>
        <button onClick={onLogout} style={{background:'transparent',border:`1px solid ${T.border}`,borderRadius:6,padding:'3px 8px',cursor:'pointer',fontFamily:T.mono,fontSize:9,color:T.textDim,transition:'all .15s',marginTop:6}} onMouseOver={e=>{e.currentTarget.style.borderColor=T.red;e.currentTarget.style.color=T.red;}} onMouseOut={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.color=T.textDim;}}>⏻ Sign Out</button>
      </div>
    </aside>
  </>);
}
// ─── MODAL ────────────────────────────────────────────────────────────────────
function Modal({title,color=T.amber,onClose,children,wide=false}){
  return(<div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.88)',zIndex:200,display:'flex',alignItems:'center',justifyContent:'center',backdropFilter:'blur(16px)',WebkitBackdropFilter:'blur(16px)',padding:16}}>
    <div className="scale-in glass" style={{border:`1px solid ${T.border}`,borderTop:`1px solid ${color}50`,borderRadius:16,padding:28,width:'100%',maxWidth:wide?720:440,maxHeight:'92vh',overflowY:'auto',boxShadow:`0 32px 80px rgba(0,0,0,0.7),0 0 0 1px rgba(255,255,255,0.04),inset 0 1px 0 rgba(255,255,255,0.06)`}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:22}}>
        <div style={{fontFamily:T.sans,fontWeight:700,fontSize:18,color:T.text,letterSpacing:'-0.02em'}}>{title}</div>
        <button onClick={onClose} style={{background:'rgba(255,255,255,0.06)',border:`1px solid ${T.border}`,color:T.textSub,cursor:'pointer',fontSize:14,lineHeight:1,padding:'5px 8px',borderRadius:7,transition:'all .15s'}} onMouseOver={e=>{e.currentTarget.style.background='rgba(255,59,92,0.15)';e.currentTarget.style.color=T.red;}} onMouseOut={e=>{e.currentTarget.style.background='rgba(255,255,255,0.06)';e.currentTarget.style.color=T.textSub;}}>✕</button>
      </div>
      {children}
    </div>
  </div>);
}

// ─── SPARKLINE ────────────────────────────────────────────────────────────────
function Spark({data,color=T.amber,w=80,h=28}){
  const v=data.filter(x=>x!=null);if(v.length<2)return<span style={{fontFamily:T.mono,fontSize:10,color:T.textDim}}>—</span>;
  const mn=Math.min(...v),mx=Math.max(...v),rng=mx-mn||1,n=data.length;
  const x=i=>i/(n-1)*w,y=val=>h-((val-mn)/rng)*(h-4)-2;
  let d='';data.forEach((val,i)=>{if(val==null)return;d+=`${d===''||data[i-1]==null?'M':'L'}${x(i).toFixed(1)},${y(val).toFixed(1)}`;});
  return(<svg width={w} height={h} style={{flexShrink:0}}><path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx={x(n-1)} cy={y(data[n-1]??v[v.length-1])} r="2.5" fill={color}/></svg>);
}

// ─── RADAR CHART ─────────────────────────────────────────────────────────────
function RadarChart({data,size=240}){
  if(!data||data.length<3)return null;
  const cx=size/2,cy=size/2,R=size*0.36,LR=size*0.46,n=data.length;
  const angle=i=>(i/n)*2*Math.PI-Math.PI/2;
  const pt=(i,r)=>({x:cx+r*Math.cos(angle(i)),y:cy+r*Math.sin(angle(i))});
  const poly=data.map((d,i)=>pt(i,R*(d.value/100)));
  const polyStr=poly.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  return(<svg width={size} height={size} style={{overflow:'visible'}}>
    {[25,50,75,100].map(r=>{const ps=Array.from({length:n},(_,i)=>pt(i,R*(r/100)));return<polygon key={r} points={ps.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} fill="none" stroke={T.border} strokeWidth="1" opacity="0.5"/>;  })}
    {data.map((_,i)=>{const e=pt(i,R);return<line key={i} x1={cx} y1={cy} x2={e.x.toFixed(1)} y2={e.y.toFixed(1)} stroke={T.border} strokeWidth="1"/>;  })}
    <polygon points={polyStr} fill={`${T.cyan}10`} stroke={T.cyan} strokeWidth="2" strokeLinejoin="round"/>
    {poly.map((p,i)=>(<g key={i}><circle cx={p.x} cy={p.y} r="4" fill={data[i].color}/><circle cx={p.x} cy={p.y} r="8" fill={data[i].color} opacity="0.15"/></g>))}
    {data.map((d,i)=>{const lp=pt(i,LR);const ta=lp.x<cx-4?'end':lp.x>cx+4?'start':'middle';return(<g key={i}>
      <text x={lp.x.toFixed(1)} y={(lp.y-5).toFixed(1)} textAnchor={ta} fontFamily="Syne,sans-serif" fontWeight="700" fontSize="10" fill={d.color}>{d.label}</text>
      <text x={lp.x.toFixed(1)} y={(lp.y+6).toFixed(1)} textAnchor={ta} fontFamily="JetBrains Mono,monospace" fontSize="9" fill={T.textSub}>{d.value}%</text>
    </g>);})}
  </svg>);
}

// ─── MINI GRID (for Self-Care / Recovery / Discipline) ────────────────────────
function MiniGrid({rows,cellsMap,days,title,color,onToggle,onClick,extraCols}){
  const _toggle=onClick||onToggle;
  const days7=days||last7();
  const today=nowKey();
  function rowPct(rid){let d=0,t=0;days7.forEach(dk=>{const s=cellsMap[dk]?.[rid];if(s!==undefined&&s!==null){t++;if(s==='done')d++;}});return t?Math.round(d/t*100):0;}
  return(<div style={{overflowX:'auto',borderRadius:12,border:`1px solid ${T.border}`}}>
    <table style={{borderCollapse:'separate',borderSpacing:0,minWidth:520,width:'100%'}}>
      <thead><tr style={{background:T.surface}}>
        <th style={{padding:'10px 16px',textAlign:'left',fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.12em',borderBottom:`1px solid ${T.border}`,width:170,position:'sticky',left:0,background:'rgba(255,255,255,0.04)',zIndex:2}}>{title}</th>
        {days7.map(d=>{const isT=d===today;return(<th key={d} style={{padding:'8px 3px',textAlign:'center',fontFamily:T.mono,fontSize:10,color:isT?T.amber:T.textSub,borderBottom:`1px solid ${T.border}`,minWidth:42,background:isT?T.amberGlow:undefined}}>{dayLabel(d)}<br/><span style={{fontSize:9,color:isT?T.amber:T.textDim}}>{d.slice(5)}</span></th>);})}
        <th style={{padding:'8px 10px',textAlign:'center',fontFamily:T.mono,fontSize:10,color:T.textSub,borderBottom:`1px solid ${T.border}`,minWidth:46}}>7D%</th>
      </tr></thead>
      <tbody>{rows.map(row=>{
        const pct=rowPct(row.id);const pctC=pct>=75?T.green:pct>=50?color:T.red;
        return(<tr key={row.id} className="row-hover" style={{borderBottom:`1px solid ${T.border}`,transition:'background .1s'}}>
          <td style={{padding:'6px 16px',fontFamily:T.sans,fontSize:12,color:T.text,position:'sticky',left:0,background:'rgba(255,255,255,0.04)',zIndex:1,borderBottom:`1px solid ${T.border}`}}>
            <div style={{display:'flex',alignItems:'center',gap:7}}>
              <span style={{fontSize:13}}>{row.icon}</span>
              <span style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{row.title}</span>
            </div>
          </td>
          {days7.map(d=>(<td key={d} style={{padding:'4px 3px',textAlign:'center',background:d===today?'rgba(245,158,11,0.06)':undefined}}>
            <Cell state={cellsMap[d]?.[row.id]??null} onClick={()=>_toggle(d,row.id)} size={28}/>
          </td>))}
          <td style={{padding:'4px 10px',textAlign:'center'}}><span style={{fontFamily:T.mono,fontWeight:700,fontSize:12,color:pctC}}>{pct}%</span></td>
        </tr>);
      })}</tbody>
    </table>
  </div>);
}

// ══════════════════════════════════════════════════════════════════════════════
// ─── SELF-CARE PAGE ───────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
function SelfCarePage({data,onUpdate}){
  const {scCells}=data;
  const customRoutines=data.customRoutines||[];
  const allRows=[...SKINCARE_ROWS,...customRoutines];
  const [addName,setAddName]=useState('');
  const [addIcon,setAddIcon]=useState('💊');
  const [showAdd,setShowAdd]=useState(false);
  const days=last7();
  const toggle=(dk,rid)=>{
    const cur=scCells[dk]?.[rid]??null;
    const next=cur==='done'?null:'done';
    onUpdate({scCells:{...scCells,[dk]:{...(scCells[dk]||{}),[rid]:next}}});
  };
  const weekPct=()=>{let d=0,t=0;allRows.forEach(r=>days.forEach(dk=>{const s=scCells[dk]?.[r.id];if(s!==undefined&&s!==null){t++;if(s==='done')d++;}}));return t?Math.round(d/t*100):0;};
  const addCustom=()=>{if(!addName.trim())return;const r={id:uid(),title:addName.trim(),icon:addIcon,group:'Custom'};onUpdate({customRoutines:[...customRoutines,r]});setAddName('');setShowAdd(false);};
  const removeCustom=id=>onUpdate({customRoutines:customRoutines.filter(r=>r.id!==id)});
  const groups=['AM','PM','AM/PM','Daily','Weekly'];
  return(<div className="fade-up" style={{padding:'32px 28px 64px',maxWidth:880}}>
    <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:22,flexWrap:'wrap',gap:12}}>
      <div>
        <div style={{fontFamily:T.mono,fontSize:9,color:T.pink,letterSpacing:'0.12em',marginBottom:5}}>MODULE · SELF-CARE</div>
        <h2 style={{fontFamily:T.sans,fontWeight:800,fontSize:28,color:T.text,letterSpacing:'-0.02em'}}>Skincare & Grooming</h2>
        <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginTop:4}}>{SKINCARE_ROWS.length} routines · 7-day · <span style={{color:T.pink}}>{weekPct()}% this week</span></div>
      </div>
      <div style={{display:'flex',gap:10,alignItems:'center'}}>
        <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.pink}30`,borderRadius:12,padding:'10px 16px',textAlign:'center'}}>
          <div style={{fontFamily:T.mono,fontSize:10,color:T.pink,letterSpacing:'0.1em',marginBottom:3}}>WEEK SCORE</div>
          <div style={{fontFamily:T.mono,fontWeight:700,fontSize:24,color:T.pink}}>{weekPct()}<span style={{fontSize:12}}>%</span></div>
        </div>
      </div>
    </div>
    <MiniGrid rows={allRows} cellsMap={scCells} days={days} title="ROUTINE" color={T.pink} onClick={toggle}/>
    <div style={{marginTop:16,marginBottom:16}}>
      {showAdd?(<div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.pink}40`,borderRadius:10,padding:12,display:'flex',gap:8,flexWrap:'wrap',alignItems:'center'}}>
        <input value={addIcon} onChange={e=>setAddIcon(e.target.value)} style={{width:44,background:'rgba(255,255,255,0.06)',border:`1px solid ${T.border}`,borderRadius:7,padding:'7px 8px',color:T.text,fontFamily:T.sans,fontSize:16,textAlign:'center',outline:'none'}} placeholder="💊"/>
        <Input value={addName} onChange={e=>setAddName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addCustom()} placeholder="Custom routine name..." autoFocus style={{flex:1}}/>
        <Btn onClick={addCustom} color={T.pink} variant="solid">Add</Btn><Btn onClick={()=>setShowAdd(false)} color={T.textSub}>✕</Btn>
      </div>):(<Btn onClick={()=>setShowAdd(true)} color={T.pink}>+ Custom Item</Btn>)}
    </div>
    <div style={{marginTop:4}}>
      <SectionHead>ROUTINE BREAKDOWN</SectionHead>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(130px,1fr))',gap:8}}>
        {allRows.map(row=>{
          let done=0,tot=0;days.forEach(dk=>{const s=scCells[dk]?.[row.id];if(s!==undefined&&s!==null){tot++;if(s==='done')done++;}});
          const pct=tot?Math.round(done/tot*100):0;const c=pct>=75?T.green:pct>=50?T.pink:T.red;
          return(<div key={row.id} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:10,padding:'11px 13px',textAlign:'center'}}>
            <div style={{fontSize:20,marginBottom:5}}>{row.icon}</div>
            <div style={{fontFamily:T.sans,fontSize:11,fontWeight:600,color:T.text,marginBottom:6,lineHeight:1.3}}>{row.title}</div>
            <div style={{fontFamily:T.mono,fontWeight:700,fontSize:18,color:c}}>{pct}<span style={{fontSize:10}}>%</span></div>
            <div style={{height:2,background:T.border,borderRadius:1,marginTop:6,overflow:'hidden'}}><div style={{width:`${pct}%`,height:'100%',background:c,borderRadius:1}}/></div>
            <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim,marginTop:4}}>{row.group}</div>
          </div>);
        })}
      </div>
    </div>
  </div>);
}

// ══════════════════════════════════════════════════════════════════════════════
// ─── RECOVERY PAGE ────────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
function RecoveryPage({data,onUpdate}){
  const {recCells}=data;
  const days=last7(),today=nowKey();
  const [showLog,setShowLog]=useState(false);
  const [sleepH,setSleepH]=useState('');
  const [soreness,setSoreness]=useState('');
  const [energy,setEnergy]=useState('');

  const toggleCheck=(dk,rid)=>{
    const cur=recCells[dk]?.[rid]??null;
    const next=cur==='done'?null:'done';
    onUpdate({recCells:{...recCells,[dk]:{...(recCells[dk]||{}),[rid]:next}}});
  };

  const saveLog=()=>{
    const upd={...(recCells[today]||{})};
    if(sleepH)upd['sleep_hours']=+sleepH;
    if(soreness)upd['soreness']=+soreness;
    if(energy)upd['energy']=+energy;
    onUpdate({recCells:{...recCells,[today]:upd}});
    setSleepH('');setSoreness('');setEnergy('');setShowLog(false);
  };

  const avg7Sleep=()=>{const vs=days.map(d=>recCells[d]?.['sleep_hours']).filter(x=>x!=null);return vs.length?(vs.reduce((a,b)=>a+b)/vs.length).toFixed(1):'—';};
  const avgSoreness=()=>{const vs=days.map(d=>recCells[d]?.['soreness']).filter(x=>x!=null);return vs.length?(vs.reduce((a,b)=>a+b)/vs.length).toFixed(1):'—';};

  const sleepData=days.map(d=>recCells[d]?.['sleep_hours']??null);
  const sorenessData=days.map(d=>recCells[d]?.['soreness']??null);
  const energyData=days.map(d=>recCells[d]?.['energy']??null);

  return(<div className="fade-up" style={{padding:'32px 28px 64px',maxWidth:880}}>
    <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:22,flexWrap:'wrap',gap:12}}>
      <div>
        <div style={{fontFamily:T.mono,fontSize:9,color:T.indigo,letterSpacing:'0.12em',marginBottom:5}}>MODULE · RECOVERY</div>
        <h2 style={{fontFamily:T.sans,fontWeight:800,fontSize:28,color:T.text,letterSpacing:'-0.02em'}}>Recovery Log</h2>
        <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginTop:4}}>
          7d avg sleep: <span style={{color:T.indigo}}>{avg7Sleep()}h</span> · soreness: <span style={{color:T.orange}}>{avgSoreness()}/5</span>
        </div>
      </div>
      <Btn onClick={()=>setShowLog(v=>!v)} color={T.indigo}>+ Log Today</Btn>
    </div>

    {/* Log form */}
    {showLog&&(<div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.indigo}30`,borderRadius:12,padding:18,marginBottom:20,animation:'scaleIn .15s ease'}}>
      <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.12em',marginBottom:14}}>TODAY'S RECOVERY LOG</div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(140px,1fr))',gap:12,marginBottom:14}}>
        <div><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>SLEEP HOURS</div><Input value={sleepH} onChange={e=>setSleepH(e.target.value)} type="number" step="0.5" min="0" max="12" placeholder="7.5" autoFocus style={{fontFamily:T.mono,fontSize:18}}/></div>
        <div><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>SORENESS (1–5)</div>
          <div style={{display:'flex',gap:4}}>{[1,2,3,4,5].map(n=>(<button key={n} onClick={()=>setSoreness(String(n))} style={{flex:1,padding:'9px 0',borderRadius:6,border:`1px solid ${soreness==n?T.orange:T.border}`,background:soreness==n?T.orangeDim:'transparent',color:soreness==n?T.orange:T.textSub,fontFamily:T.mono,fontWeight:700,fontSize:13,cursor:'pointer'}}>{n}</button>))}</div>
        </div>
        <div><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>ENERGY (1–5)</div>
          <div style={{display:'flex',gap:4}}>{[1,2,3,4,5].map(n=>(<button key={n} onClick={()=>setEnergy(String(n))} style={{flex:1,padding:'9px 0',borderRadius:6,border:`1px solid ${energy==n?T.green:T.border}`,background:energy==n?T.greenDim:'transparent',color:energy==n?T.green:T.textSub,fontFamily:T.mono,fontWeight:700,fontSize:13,cursor:'pointer'}}>{n}</button>))}</div>
        </div>
      </div>
      <div style={{display:'flex',gap:8}}><Btn onClick={saveLog} variant="solid" color={T.indigo}>Save</Btn><Btn onClick={()=>setShowLog(false)} color={T.textSub}>Cancel</Btn></div>
    </div>)}

    {/* Stats row */}
    <div style={{display:'flex',gap:10,marginBottom:20,flexWrap:'wrap'}}>
      <StatPill label="AVG SLEEP 7D" value={`${avg7Sleep()}h`} color={+avg7Sleep()>=7?T.green:+avg7Sleep()>=6?T.amber:T.red}/>
      <StatPill label="AVG SORENESS" value={`${avgSoreness()}/5`} color={+avgSoreness()<=2?T.green:+avgSoreness()<=3.5?T.amber:T.red}/>
      <StatPill label="TODAY SLEEP" value={recCells[today]?.['sleep_hours']?`${recCells[today]['sleep_hours']}h`:'—'} color={T.indigo}/>
    </div>

    {/* Sleep bar chart */}
    <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'16px 18px',marginBottom:16}}>
      <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginBottom:14}}>SLEEP HOURS · 7-DAY</div>
      <div style={{display:'flex',alignItems:'flex-end',gap:5,height:72}}>
        {days.map((d,i)=>{
          const h=sleepData[i],isT=d===today;
          const col=h==null?T.border:h>=7.5?T.green:h>=6?T.indigo:T.red;
          const barH=h==null?3:Math.max(4,(h/10)*64);
          return(<div key={d} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'flex-end',gap:4,height:'100%'}}>
            {h&&<div style={{fontFamily:T.mono,fontSize:10,color:col,fontWeight:700}}>{h}h</div>}
            <div style={{width:'100%',height:`${barH}px`,background:col,borderRadius:3,opacity:h?1:.2,boxShadow:isT&&h?`0 0 6px ${col}50`:undefined}}/>
            <div style={{fontFamily:T.mono,fontSize:9,color:isT?T.amber:T.textDim}}>{dayLabel(d)}</div>
          </div>);
        })}
      </div>
      {/* 8h target line */}
      <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim,marginTop:8}}>Target: 8h · Green = ≥7.5h · Yellow = ≥6h · Red = &lt;6h</div>
    </div>

    {/* Soreness + energy */}
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:20}}>
      {[[sorenessData,T.orange,'MUSCLE SORENESS'],[energyData,T.green,'ENERGY LEVEL']].map(([d,col,lbl])=>(
        <div key={lbl} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'14px 16px'}}>
          <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginBottom:12}}>{lbl} (1–5)</div>
          <div style={{display:'flex',alignItems:'flex-end',gap:4,height:48}}>
            {days.map((dk,i)=>{const v=d[i],isT=dk===today;const barH=v?Math.max(4,v/5*42):3;return(<div key={dk} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'flex-end',gap:3}}>
              {v&&<div style={{fontFamily:T.mono,fontSize:9,color:col,fontWeight:700}}>{v}</div>}
              <div style={{width:'100%',height:`${barH}px`,background:v?col:T.border,borderRadius:2,opacity:v?1:.2,boxShadow:isT&&v?`0 0 5px ${col}50`:undefined}}/>
              <div style={{fontFamily:T.mono,fontSize:9,color:isT?T.amber:T.textDim}}>{dayLabel(dk)}</div>
            </div>);})}
          </div>
        </div>
      ))}
    </div>

    {/* Recovery checklist */}
    <SectionHead>RECOVERY CHECKLIST</SectionHead>
    <MiniGrid rows={RECOVERY_ROWS} cellsMap={recCells} days={days} title="HABIT" color={T.indigo} onClick={toggleCheck}/>
  </div>);
}

// ══════════════════════════════════════════════════════════════════════════════
// ─── DISCIPLINE PAGE ──────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
function DisciplinePage({data,onUpdate}){
  const {disCells}=data;
  const days=last7(),today=nowKey();

  const toggle=(dk,rid)=>{
    const cur=disCells[dk]?.[rid]??null;
    const next=cur==='done'?null:'done';
    onUpdate({disCells:{...disCells,[dk]:{...(disCells[dk]||{}),[rid]:next}}});
  };

  // Per-row pct and streak
  function rowPct(rid){let d=0,t=0;days.forEach(dk=>{const s=disCells[dk]?.[rid];if(s!==undefined&&s!==null){t++;if(s==='done')d++;}});return t?Math.round(d/t*100):0;}
  function rowStreak(rid){let s=0;const d=new Date();while(true){if(disCells[dateKey(d)]?.[rid]!=='done')break;s++;d.setDate(d.getDate()-1);}return s;}

  // No-fap specific: count clean days in 28d
  const dis28=lastNDays(28);
  const nofapClean=dis28.filter(dk=>disCells[dk]?.['di_noporn']==='done').length;
  const nofapStreak=rowStreak('di_noporn');

  const weekScore=()=>{let d=0,t=0;DISCIPLINE_ROWS.forEach(r=>days.forEach(dk=>{const s=disCells[dk]?.[r.id];if(s!==undefined&&s!==null){t++;if(s==='done')d++;}}));return t?Math.round(d/t*100):0;};

  return(<div className="fade-up" style={{padding:'32px 28px 64px',maxWidth:880}}>
    <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:22,flexWrap:'wrap',gap:12}}>
      <div>
        <div style={{fontFamily:T.mono,fontSize:9,color:T.red,letterSpacing:'0.12em',marginBottom:5}}>MODULE · DISCIPLINE</div>
        <h2 style={{fontFamily:T.sans,fontWeight:800,fontSize:28,color:T.text,letterSpacing:'-0.02em'}}>Discipline Grid</h2>
        <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginTop:4}}>{DISCIPLINE_ROWS.length} controls · 7-day · <span style={{color:T.red}}>{weekScore()}% this week</span></div>
      </div>
    </div>

    {/* No-fap hero */}
    <div style={{background:`linear-gradient(135deg,${T.red}10 0%,${T.card} 70%)`,border:`1px solid ${T.red}30`,borderRadius:14,padding:'20px 22px',marginBottom:20,display:'flex',gap:20,alignItems:'center',flexWrap:'wrap'}}>
      <div style={{width:68,height:68,borderRadius:'50%',border:`2px solid ${nofapStreak>=7?T.green:T.red}`,display:'flex',alignItems:'center',justifyContent:'center',background:`${nofapStreak>=7?T.green:T.red}15`,flexShrink:0,boxShadow:`0 0 20px ${nofapStreak>=7?T.green:T.red}30`}}>
        <span style={{fontFamily:T.mono,fontWeight:700,fontSize:22,color:nofapStreak>=7?T.green:T.red}}>{nofapStreak}</span>
      </div>
      <div style={{flex:1}}>
        <div style={{fontFamily:T.mono,fontSize:9,color:nofapStreak>=7?T.green:T.red,letterSpacing:'0.12em',marginBottom:4}}>NO FAP · CURRENT STREAK</div>
        <div style={{fontFamily:T.sans,fontWeight:800,fontSize:22,color:T.text}}>{nofapStreak} <span style={{fontSize:14,fontWeight:400,color:T.textSub}}>days clean</span></div>
        <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginTop:4}}>{nofapClean}/28 clean days this month</div>
        <div style={{height:3,background:T.border,borderRadius:2,marginTop:10,overflow:'hidden',maxWidth:300}}>
          <div style={{width:`${Math.min(100,nofapClean/28*100)}%`,height:'100%',background:nofapClean>=20?T.green:nofapClean>=14?T.amber:T.red,borderRadius:2,transition:'width .6s ease'}}/>
        </div>
      </div>
      <div style={{textAlign:'right',flexShrink:0}}>
        {nofapStreak>=30&&<Badge label="30 DAYS 🏆" color={T.green}/>}
        {nofapStreak>=14&&nofapStreak<30&&<Badge label="2 WEEKS ⚡" color={T.amber}/>}
        {nofapStreak>=7&&nofapStreak<14&&<Badge label="1 WEEK 🔥" color={T.orange}/>}
        {nofapStreak<7&&<div style={{fontFamily:T.mono,fontSize:9,color:T.textDim}}>Keep going</div>}
      </div>
    </div>

    {/* Discipline grid */}
    <div style={{overflowX:'auto',borderRadius:12,border:`1px solid ${T.border}`,marginBottom:20}}>
      <table style={{borderCollapse:'separate',borderSpacing:0,minWidth:520,width:'100%'}}>
        <thead><tr style={{background:T.surface}}>
          <th style={{padding:'10px 16px',textAlign:'left',fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.12em',borderBottom:`1px solid ${T.border}`,width:175,position:'sticky',left:0,background:'rgba(255,255,255,0.04)',zIndex:2}}>CONTROL</th>
          {days.map(d=>{const isT=d===today;return(<th key={d} style={{padding:'8px 3px',textAlign:'center',fontFamily:T.mono,fontSize:10,color:isT?T.amber:T.textSub,borderBottom:`1px solid ${T.border}`,minWidth:42,background:isT?T.amberGlow:undefined}}>{dayLabel(d)}<br/><span style={{fontSize:9,color:isT?T.amber:T.textDim}}>{d.slice(5)}</span></th>);})}
          <th style={{padding:'8px 10px',textAlign:'center',fontFamily:T.mono,fontSize:10,color:T.textSub,borderBottom:`1px solid ${T.border}`,minWidth:46}}>7D%</th>
          <th style={{padding:'8px 10px',textAlign:'center',fontFamily:T.mono,fontSize:10,color:T.textSub,borderBottom:`1px solid ${T.border}`,minWidth:40}}>STR</th>
        </tr></thead>
        <tbody>{DISCIPLINE_ROWS.map(row=>{
          const pct=rowPct(row.id),str=rowStreak(row.id);
          const pctC=pct>=75?T.green:pct>=50?row.color:T.red;
          const strC=str>=7?T.green:str>=3?T.amber:T.textSub;
          return(<tr key={row.id} className="row-hover" style={{borderBottom:`1px solid ${T.border}`,transition:'background .1s'}}>
            <td style={{padding:'6px 16px',fontFamily:T.sans,fontSize:12,color:T.text,position:'sticky',left:0,background:'rgba(255,255,255,0.04)',zIndex:1,borderBottom:`1px solid ${T.border}`}}>
              <div style={{display:'flex',alignItems:'center',gap:7}}>
                <div style={{width:3,height:16,background:row.color,borderRadius:2,flexShrink:0}}/>
                <span style={{fontSize:12}}>{row.icon}</span>
                <span style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{row.title}</span>
              </div>
            </td>
            {days.map(d=>(<td key={d} style={{padding:'4px 3px',textAlign:'center',background:d===today?'rgba(245,158,11,0.06)':undefined}}>
              <Cell state={disCells[d]?.[row.id]??null} onClick={()=>toggle(d,row.id)} size={28}/>
            </td>))}
            <td style={{padding:'4px 10px',textAlign:'center'}}><span style={{fontFamily:T.mono,fontWeight:700,fontSize:12,color:pctC}}>{pct}%</span></td>
            <td style={{padding:'4px 10px',textAlign:'center'}}><span style={{fontFamily:T.mono,fontWeight:700,fontSize:12,color:strC}}>{str}d</span></td>
          </tr>);
        })}</tbody>
      </table>
    </div>

    {/* Summary cards */}
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(120px,1fr))',gap:8}}>
      {DISCIPLINE_ROWS.map(row=>{const pct=rowPct(row.id),str=rowStreak(row.id);const c=pct>=75?T.green:pct>=50?row.color:T.red;return(
        <div key={row.id} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${c}20`,borderRadius:10,padding:'11px 13px',textAlign:'center',borderLeft:`3px solid ${c}`}}>
          <div style={{fontSize:18,marginBottom:4}}>{row.icon}</div>
          <div style={{fontFamily:T.sans,fontSize:11,fontWeight:600,color:T.text,marginBottom:5,lineHeight:1.2}}>{row.title}</div>
          <div style={{fontFamily:T.mono,fontWeight:700,fontSize:18,color:c}}>{pct}<span style={{fontSize:10}}>%</span></div>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,marginTop:3}}>{str}d streak</div>
        </div>
      );})}
    </div>
  </div>);
}

// ══════════════════════════════════════════════════════════════════════════════
// ─── GOALS PAGE ───────────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
function GoalsPage({data,onUpdate}){
  const {goals}=data;
  const [showAdd,setShowAdd]=useState(false);
  const [editId,setEditId]=useState(null);
  const [saved,setSaved]=useState(false);
  const [formErr,setFormErr]=useState('');
  const [form,setForm]=useState({title:'',category:'habits',target:'',current:'',unit:'',deadline:'',note:'',color:T.amber});

  const resetForm=()=>setForm({title:'',category:'habits',target:'',current:'',unit:'',deadline:'',note:'',color:T.amber});

  const saveGoal=()=>{
    if(!form.title.trim()){setFormErr('Goal title is required');return;}
    if(!form.target||isNaN(+form.target)){setFormErr('Target value is required (number)');return;}
    setFormErr('');
    const goal={id:editId||uid(),title:form.title.trim(),category:form.category,target:+form.target,current:+form.current||0,unit:form.unit,deadline:form.deadline,note:form.note,color:form.color,milestones:[],completedMilestones:[]};
    if(editId){onUpdate({goals:goals.map(g=>g.id===editId?{...g,...goal,milestones:g.milestones,completedMilestones:g.completedMilestones}:g)});}
    else{onUpdate({goals:[...goals,goal]});}
    setSaved(true);setTimeout(()=>setSaved(false),2000);
    setShowAdd(false);setEditId(null);resetForm();
  };

  const updateProgress=(id,val)=>{
    const g=goals.find(x=>x.id===id);if(!g)return;
    const cur=Math.min(g.target,Math.max(0,val));
    // auto-complete milestones
    const comp=g.milestones.filter(m=>{const mv=parseFloat(m);return !isNaN(mv)&&cur>=mv;});
    onUpdate({goals:goals.map(x=>x.id===id?{...x,current:cur,completedMilestones:comp}:x)});
  };

  const deleteGoal=id=>onUpdate({goals:goals.filter(g=>g.id!==id)});

  const COLORS=[T.amber,T.green,T.cyan,T.purple,T.red,T.orange,T.pink,T.indigo,T.blue,T.lime];

  return(<div className="fade-up" style={{padding:'32px 28px 64px',maxWidth:820}}>
    {saved&&<div style={{position:'fixed',bottom:24,right:24,background:'rgba(0,255,136,0.15)',border:'1px solid rgba(0,255,136,0.4)',borderRadius:10,padding:'12px 20px',fontFamily:T.sans,fontSize:13,color:T.green,zIndex:100,animation:'fadeUp .3s ease'}}>✓ Goal saved!</div>}
    <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:24,flexWrap:'wrap',gap:12}}>
      <div>
        <div style={{fontFamily:T.mono,fontSize:9,color:T.orange,letterSpacing:'0.12em',marginBottom:5}}>MODULE · GOALS</div>
        <h2 style={{fontFamily:T.sans,fontWeight:800,fontSize:28,color:T.text,letterSpacing:'-0.02em'}}>Goals & Milestones</h2>
        <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginTop:4}}>{goals.length} active goals · SMART tracking</div>
      </div>
      <Btn onClick={()=>{setShowAdd(true);setEditId(null);resetForm();}} color={T.orange}>+ New Goal</Btn>
    </div>

    {/* Add/Edit form */}
    {showAdd&&(<div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.orange}30`,borderRadius:12,padding:20,marginBottom:24,animation:'scaleIn .15s ease'}}>
      <div style={{fontFamily:T.mono,fontSize:9,color:T.orange,letterSpacing:'0.12em',marginBottom:16}}>{editId?'EDIT GOAL':'NEW GOAL'}</div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:12}}>
        <div style={{gridColumn:'1/-1'}}><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>GOAL TITLE</div><Input value={form.title} onChange={e=>setForm(p=>({...p,title:e.target.value}))} placeholder="e.g. Bench 100kg, 7-day clean streak..." autoFocus/></div>
        <div><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>CATEGORY</div>
          <select value={form.category} onChange={e=>setForm(p=>({...p,category:e.target.value}))} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:7,padding:'9px 12px',fontFamily:T.sans,fontSize:13,color:T.text,width:'100%',outline:'none',cursor:'pointer'}}>
            {MODS.map(m=><option key={m.id} value={m.id}>{m.label}</option>)}
          </select></div>
        <div><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>UNIT</div><Input value={form.unit} onChange={e=>setForm(p=>({...p,unit:e.target.value}))} placeholder="kg, %, days, reps..."/></div>
        <div><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>TARGET</div><Input value={form.target} onChange={e=>setForm(p=>({...p,target:e.target.value}))} type="number" placeholder="100"/></div>
        <div><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>CURRENT</div><Input value={form.current} onChange={e=>setForm(p=>({...p,current:e.target.value}))} type="number" placeholder="0"/></div>
        <div><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>DEADLINE</div><Input value={form.deadline} onChange={e=>setForm(p=>({...p,deadline:e.target.value}))} type="date"/></div>
        <div style={{gridColumn:'1/-1'}}><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>COLOR</div>
          <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>{COLORS.map(c=>(<button key={c} onClick={()=>setForm(p=>({...p,color:c}))} style={{width:26,height:26,borderRadius:'50%',background:c,border:`2px solid ${form.color===c?'white':'transparent'}`,cursor:'pointer',transition:'border .15s',boxShadow:form.color===c?`0 0 8px ${c}`:undefined}}/>))}</div>
        </div>
        <div style={{gridColumn:'1/-1'}}><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>NOTE</div><Input value={form.note} onChange={e=>setForm(p=>({...p,note:e.target.value}))} placeholder="Context, strategy, why this matters..."/></div>
      </div>
      {formErr&&<div style={{background:'rgba(248,113,113,0.12)',border:'1px solid rgba(248,113,113,0.4)',borderRadius:8,padding:'8px 12px',fontFamily:T.sans,fontSize:12,color:T.red,marginBottom:10}}>{formErr}</div>}
      <div style={{display:'flex',gap:8}}><Btn onClick={saveGoal} variant="solid" color={form.color}>Save Goal</Btn><Btn onClick={()=>{setShowAdd(false);setEditId(null);resetForm();setFormErr('');}} color={T.textSub}>Cancel</Btn></div>
    </div>)}

    {goals.length===0&&(<div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'44px',textAlign:'center'}}>
      <div style={{fontSize:36,marginBottom:12,opacity:.2}}>◎</div>
      <div style={{fontFamily:T.sans,fontWeight:700,fontSize:16,color:T.textSub,marginBottom:6}}>No goals yet</div>
      <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim}}>Add your first SMART goal to start tracking</div>
    </div>)}

    <div style={{display:'flex',flexDirection:'column',gap:14}}>
      {goals.map(g=>{
        const pct=g.target?Math.round(g.current/g.target*100):0;
        const done=pct>=100;
        const remaining=g.target-g.current;
        const daysLeft=g.deadline?Math.ceil((new Date(g.deadline)-new Date())/(1000*86400)):null;
        const catMod=MODS.find(m=>m.id===g.category);
        return(<div key={g.id} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${done?g.color+'40':T.border}`,borderRadius:13,padding:'20px 22px',position:'relative',overflow:'hidden'}}>
          {/* Background accent */}
          <div style={{position:'absolute',top:0,left:0,width:4,height:'100%',background:g.color,borderRadius:'13px 0 0 13px'}}/>

          <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:16,marginBottom:14}}>
            <div style={{flex:1}}>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:4,flexWrap:'wrap'}}>
                <span style={{fontFamily:T.sans,fontWeight:700,fontSize:16,color:T.text}}>{g.title}</span>
                {done&&<Badge label="✓ COMPLETE" color={T.green}/>}
                {catMod&&<Badge label={catMod.label} color={catMod.color}/>}
              </div>
              {g.note&&<div style={{fontFamily:T.sans,fontSize:12,color:T.textSub,marginBottom:6}}>{g.note}</div>}
              <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
                {daysLeft!==null&&<span style={{fontFamily:T.mono,fontSize:10,color:daysLeft<14?T.red:daysLeft<30?T.amber:T.textSub}}>{daysLeft>0?`${daysLeft}d left`:'Overdue'}</span>}
                <span style={{fontFamily:T.mono,fontSize:10,color:T.textSub}}>{g.current}{g.unit&&` ${g.unit}`} / {g.target}{g.unit&&` ${g.unit}`}</span>
                <span style={{fontFamily:T.mono,fontSize:10,color:T.textSub}}>{remaining>0?`${remaining}${g.unit?' '+g.unit:''} to go`:''}</span>
              </div>
            </div>
            <div style={{textAlign:'right',flexShrink:0}}>
              <div style={{fontFamily:T.mono,fontWeight:700,fontSize:28,color:g.color,lineHeight:1}}>{pct}<span style={{fontSize:13}}>%</span></div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{height:8,background:T.border,borderRadius:4,marginBottom:12,overflow:'hidden'}}>
            <div className="goal-bar" style={{width:`${Math.min(100,pct)}%`,height:'100%',background:done?T.green:g.color,borderRadius:4,boxShadow:`0 0 8px ${g.color}40`}}/>
          </div>

          {/* Milestones */}
          {g.milestones.length>0&&(<div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:12}}>
            {g.milestones.map(m=>{const comp=g.completedMilestones?.includes(m);return(
              <div key={m} style={{background:comp?`${g.color}20`:T.surface,border:`1px solid ${comp?g.color+'50':T.border}`,borderRadius:6,padding:'4px 10px',display:'flex',alignItems:'center',gap:4}}>
                {comp&&<span style={{color:g.color,fontSize:10}}>✓</span>}
                <span style={{fontFamily:T.mono,fontSize:10,color:comp?g.color:T.textDim}}>{m}</span>
              </div>
            );})}
          </div>)}

          {/* Update progress + actions */}
          <div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
            <div style={{display:'flex',alignItems:'center',gap:6}}>
              <button onClick={()=>updateProgress(g.id,g.current-1)} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,color:T.textSub,borderRadius:5,padding:'4px 10px',fontFamily:T.mono,fontSize:14,cursor:'pointer'}}>−</button>
              <input value={g.current} onChange={e=>updateProgress(g.id,+e.target.value)} type="number"
                style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:6,padding:'5px 8px',fontFamily:T.mono,fontSize:13,color:T.text,width:70,textAlign:'center'}}/>
              <button onClick={()=>updateProgress(g.id,g.current+1)} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,color:T.textSub,borderRadius:5,padding:'4px 10px',fontFamily:T.mono,fontSize:14,cursor:'pointer'}}>+</button>
              <span style={{fontFamily:T.mono,fontSize:10,color:T.textDim}}>{g.unit}</span>
            </div>
            <div style={{marginLeft:'auto',display:'flex',gap:6}}>
              <button onClick={()=>{setForm({title:g.title,category:g.category,target:String(g.target),current:String(g.current),unit:g.unit,deadline:g.deadline||'',note:g.note||'',color:g.color});setEditId(g.id);setShowAdd(true);}} style={{background:'transparent',border:`1px solid ${T.border}`,color:T.textSub,borderRadius:6,padding:'5px 10px',fontFamily:T.sans,fontSize:11,cursor:'pointer'}}>Edit</button>
              <button onClick={()=>deleteGoal(g.id)} style={{background:T.redDim,border:`1px solid ${T.red}30`,color:T.red,borderRadius:6,padding:'5px 10px',fontFamily:T.sans,fontSize:11,cursor:'pointer'}}>Delete</button>
            </div>
          </div>
        </div>);
      })}
    </div>
  </div>);
}

// ══════════════════════════════════════════════════════════════════════════════
// ─── CALENDAR PAGE ────────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
function CalendarPage({data,setPage}){
  const today=new Date();
  const [yr,setYr]=useState(today.getFullYear());
  const [mo,setMo]=useState(today.getMonth());
  const [selDay,setSelDay]=useState(null);

  const {habits,cells,scCells,recCells,disCells,workoutSessions,weightEntries}=data;
  const enabled=habits.filter(h=>h.enabled),ids=enabled.map(h=>h.id);

  const days=monthDays(yr,mo);
  const today_key=fmtDate(today);

  function getDayData(dk){
    const score=dayScore(cells,ids,dk);
    const hasWorkout=workoutSessions.some(w=>w.date===dk);
    const weight=weightEntries.find(w=>w.date===dk);
    const sleepH=recCells[dk]?.['sleep_hours'];
    const disDone=DISCIPLINE_ROWS.filter(r=>disCells[dk]?.[r.id]==='done').length;
    const scDone=SKINCARE_ROWS.filter(r=>scCells[dk]?.[r.id]==='done').length;
    return{score,hasWorkout,weight,sleepH,disDone,scDone};
  }

  const ScoreColor=(s)=>s>=80?T.green:s>=55?T.amber:s>=30?T.orange:T.red;

  // Day detail panel
  const selDK=selDay?fmtDate(selDay):null;
  const selData=selDK?getDayData(selDK):null;
  const selHabits=selDK?enabled.map(h=>({...h,state:cells[selDK]?.[h.id]??null})):[];
  const selWorkout=selDK?workoutSessions.find(w=>w.date===selDK):null;

  const prev=()=>{if(mo===0){setMo(11);setYr(y=>y-1);}else setMo(m=>m-1);setSelDay(null);};
  const next=()=>{if(mo===11){setMo(0);setYr(y=>y+1);}else setMo(m=>m+1);setSelDay(null);};

  return(<div className="fade-up" style={{padding:'32px 28px 64px',maxWidth:900}}>
    <div style={{marginBottom:22}}>
      <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.12em',marginBottom:5}}>CALENDAR · OVERVIEW</div>
      <h2 style={{fontFamily:T.sans,fontWeight:800,fontSize:28,color:T.text,letterSpacing:'-0.02em'}}>Monthly View</h2>
    </div>

    <div style={{display:'grid',gridTemplateColumns:selDay?'1fr 300px':'1fr',gap:16,alignItems:'start'}}>
      {/* Calendar grid */}
      <div>
        {/* Nav */}
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
          <button onClick={prev} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,color:T.text,borderRadius:7,padding:'7px 14px',fontFamily:T.sans,fontSize:13,cursor:'pointer'}}>‹ Prev</button>
          <div style={{fontFamily:T.sans,fontWeight:800,fontSize:18,color:T.text}}>{monthName(mo)} {yr}</div>
          <button onClick={next} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,color:T.text,borderRadius:7,padding:'7px 14px',fontFamily:T.sans,fontSize:13,cursor:'pointer'}}>Next ›</button>
        </div>

        {/* Day headers */}
        <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:4,marginBottom:4}}>
          {DAYS7.map(d=>(<div key={d} style={{textAlign:'center',fontFamily:T.mono,fontSize:9,color:T.textDim,padding:'4px 0',letterSpacing:'0.1em'}}>{d}</div>))}
        </div>

        {/* Day cells */}
        <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:4}}>
          {days.map((d,i)=>{
            if(!d)return<div key={i}/>;
            const dk=fmtDate(d);
            const isToday=dk===today_key;
            const isFuture=d>today;
            const isSel=selDay&&fmtDate(selDay)===dk;
            const {score,hasWorkout,weight,sleepH,disDone}=getDayData(dk);
            const sCol=score!=null?ScoreColor(score):null;
            return(<button key={dk} className="cal-day" onClick={()=>setSelDay(isSel?null:d)}
              style={{background:isSel?T.amberDim:T.card,border:`1px solid ${isSel?T.amber:isToday?T.amber+'60':T.border}`,borderRadius:10,padding:'8px 6px',cursor:'pointer',textAlign:'center',minHeight:72,position:'relative',display:'flex',flexDirection:'column',alignItems:'center',gap:3}}>
              {/* Date number */}
              <div style={{fontFamily:T.mono,fontSize:11,fontWeight:isToday?700:500,color:isToday?T.amber:isFuture?T.textDim:T.textSub}}>{d.getDate()}</div>
              {/* Score ring / indicator */}
              {score!=null&&(<div style={{width:28,height:28,borderRadius:'50%',border:`2px solid ${sCol}`,display:'flex',alignItems:'center',justifyContent:'center',background:`${sCol}12`}}>
                <span style={{fontFamily:T.mono,fontSize:10,fontWeight:700,color:sCol}}>{score}</span>
              </div>)}
              {isFuture&&!isToday&&<div style={{width:28,height:28,borderRadius:'50%',border:`1px dashed ${T.border}`,opacity:.3}}/>}
              {score==null&&!isFuture&&<div style={{width:28,height:28,borderRadius:'50%',border:`1px solid ${T.border}`,opacity:.4}}/>}
              {/* Dots */}
              <div style={{display:'flex',gap:2,flexWrap:'wrap',justifyContent:'center'}}>
                {hasWorkout&&<div style={{width:4,height:4,borderRadius:'50%',background:T.amber}}/>}
                {weight&&<div style={{width:4,height:4,borderRadius:'50%',background:T.purple}}/>}
                {sleepH&&<div style={{width:4,height:4,borderRadius:'50%',background:T.indigo}}/>}
                {disDone>0&&<div style={{width:4,height:4,borderRadius:'50%',background:T.red}}/>}
              </div>
            </button>);
          })}
        </div>

        {/* Legend */}
        <div style={{display:'flex',gap:12,marginTop:14,flexWrap:'wrap'}}>
          {[[T.amber,'Workout'],[T.purple,'Weight'],[T.indigo,'Sleep'],[T.red,'Discipline']].map(([c,l])=>(
            <div key={l} style={{display:'flex',alignItems:'center',gap:4,fontFamily:T.mono,fontSize:9,color:T.textDim}}>
              <div style={{width:6,height:6,borderRadius:'50%',background:c}}/>{l}
            </div>
          ))}
          <div style={{marginLeft:'auto',fontFamily:T.mono,fontSize:9,color:T.textDim}}>Number = daily score %</div>
        </div>
      </div>

      {/* Day detail panel */}
      {selDay&&selData&&(
        <div className="cal-pop" style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:13,padding:'18px 18px',position:'sticky',top:20}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
            <div>
              <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em'}}>{selDK}</div>
              <div style={{fontFamily:T.sans,fontWeight:800,fontSize:16,color:T.text,marginTop:2}}>
                {selDay.toLocaleDateString('en-US',{weekday:'long'})}
              </div>
            </div>
            <button onClick={()=>setSelDay(null)} style={{background:'transparent',border:'none',color:T.textDim,cursor:'pointer',fontSize:16}}>✕</button>
          </div>

          {/* Score */}
          {selData.score!=null&&(<div style={{background:`${ScoreColor(selData.score)}12`,border:`1px solid ${ScoreColor(selData.score)}30`,borderRadius:10,padding:'10px 14px',marginBottom:12,display:'flex',alignItems:'center',gap:12}}>
            <div style={{position:'relative',flexShrink:0}}><Ring pct={selData.score||0} r={20} stroke={3} color={selData.score>=80?T.green:selData.score>=55?T.amber:T.red}/>
              <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center'}}>
                <span style={{fontFamily:T.mono,fontWeight:700,fontSize:11,color:ScoreColor(selData.score)}}>{selData.score}</span>
              </div>
            </div>
            <div style={{fontFamily:T.sans,fontWeight:700,fontSize:14,color:T.text}}>Daily Score</div>
          </div>)}

          {/* Stats */}
          <div style={{display:'flex',flexDirection:'column',gap:6,marginBottom:14}}>
            {selData.weight&&(<div style={{display:'flex',justifyContent:'space-between',fontFamily:T.mono,fontSize:11}}>
              <span style={{color:T.textSub}}>Weight</span><span style={{color:T.purple,fontWeight:700}}>{selData.weight.value}{data.user.units}</span>
            </div>)}
            {selData.sleepH&&(<div style={{display:'flex',justifyContent:'space-between',fontFamily:T.mono,fontSize:11}}>
              <span style={{color:T.textSub}}>Sleep</span><span style={{color:T.indigo,fontWeight:700}}>{selData.sleepH}h</span>
            </div>)}
            {selData.hasWorkout&&(<div style={{display:'flex',justifyContent:'space-between',fontFamily:T.mono,fontSize:11}}>
              <span style={{color:T.textSub}}>Workout</span><span style={{color:T.amber,fontWeight:700}}>{selWorkout?.name||'✓'}</span>
            </div>)}
          </div>

          {/* Habit states */}
          <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginBottom:10}}>HABITS</div>
          <div style={{display:'flex',flexDirection:'column',gap:4,maxHeight:200,overflowY:'auto'}}>
            {selHabits.map(h=>{
              const col=h.state==='done'?T.green:h.state==='missed'?T.red:h.state==='skipped'?T.textSub:T.textDim;
              const catC=MODS.find(m=>m.id===h.category)?.color||T.textSub;
              return(<div key={h.id} style={{display:'flex',alignItems:'center',gap:7,padding:'4px 0'}}>
                <div style={{width:2,height:14,background:catC,borderRadius:1,flexShrink:0,opacity:.6}}/>
                <span style={{fontFamily:T.sans,fontSize:11,color:T.text,flex:1,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{h.title}</span>
                <span style={{fontFamily:T.mono,fontSize:10,fontWeight:700,color:col}}>{ICONS[h.state]||'—'}</span>
              </div>);
            })}
          </div>

          {/* Discipline */}
          {DISCIPLINE_ROWS.some(r=>disCells[selDK]?.[r.id]!=null)&&(
            <>
              <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginTop:12,marginBottom:8}}>DISCIPLINE</div>
              <div style={{display:'flex',flexWrap:'wrap',gap:4}}>
                {DISCIPLINE_ROWS.map(r=>{const s=disCells[selDK]?.[r.id];if(!s)return null;const c=s==='done'?T.green:T.red;return<Badge key={r.id} label={`${r.icon} ${s==='done'?'✓':'✕'}`} color={c}/>;  })}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  </div>);
}

// ─── TOP-LEVEL CHART HELPERS (must NOT be nested inside other components) ────
function TLine({data:d,labels,color=T.blue,h=100}){
  const vv=d.filter(x=>x!=null);
  if(vv.length<2)return<div style={{height:h,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:T.mono,fontSize:10,color:T.textDim}}>BUILDING DATA...</div>;
  const W=480,H=h,P={l:30,r:10,t:6,b:22},iW=W-P.l-P.r,iH=H-P.t-P.b;
  const mn=Math.max(0,Math.min(...vv)-10),mx=Math.min(100,Math.max(...vv)+10),rng=mx-mn||1,n=d.length;
  const x=i=>P.l+(i/(n-1))*iW, yp=v=>H-P.b-((v-mn)/rng)*iH;
  const sm=movAvg(d,2);let pth='',smpth='';
  d.forEach((v,i)=>{if(v==null)return;pth+=`${pth===''||d[i-1]==null?'M':'L'}${x(i).toFixed(1)},${yp(v).toFixed(1)}`;});
  sm.forEach((v,i)=>{if(v==null)return;smpth+=`${smpth===''||sm[i-1]==null?'M':'L'}${x(i).toFixed(1)},${yp(v).toFixed(1)}`;});
  const gid=`tg${color.replace('#','')}`;
  return(<svg viewBox={`0 0 ${W} ${H}`} style={{width:'100%',height:'auto',display:'block'}}>
    <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.18"/><stop offset="100%" stopColor={color} stopOpacity="0"/></linearGradient></defs>
    {[0,25,50,75,100].filter(v=>v>=mn-5&&v<=mx+5).map(v=>(<g key={v}><line x1={P.l} y1={yp(v)} x2={W-P.r} y2={yp(v)} stroke={T.border} strokeWidth="1" opacity=".5"/><text x={P.l-4} y={yp(v)+4} textAnchor="end" fontFamily="JetBrains Mono,monospace" fontSize="8" fill={T.textDim}>{v}</text></g>))}
    {pth&&<path d={pth+`L${x(d.length-1)},${H-P.b}L${x(d.findIndex(v=>v!=null))},${H-P.b}Z`} fill={`url(#${gid})`}/>}
    {pth&&<path d={pth} fill="none" stroke={color} strokeWidth="1.5" strokeOpacity=".3" strokeDasharray="4,3"/>}
    {smpth&&<path d={smpth} className="draw-line" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>}
    {d.map((v,i)=>v!=null&&<circle key={i} cx={x(i).toFixed(1)} cy={yp(v).toFixed(1)} r="3" fill={color} opacity=".8"/>)}
    {labels&&labels.map((l,i)=>(i%2===0||i===labels.length-1)&&<text key={i} x={x(i).toFixed(1)} y={H-4} textAnchor="middle" fontFamily="JetBrains Mono,monospace" fontSize="8" fill={T.textDim}>{l}</text>)}
  </svg>);
}

function AnalHeatmap({heatmap}){
  const sc=s=>{if(s==null)return T.border;if(s>=80)return'#00ff88';if(s>=60)return'#22c55e';if(s>=40)return'#f59e0b';if(s>=20)return'#fb923c';return'#ff3b5c';};
  const op=s=>s==null?.3:.3+(s/100)*.7;
  return(<div style={{display:'flex',gap:3,flexWrap:'wrap'}}>
    {heatmap.map((d,i)=>(<div key={i} className="heat-cell" title={`${d.date}: ${d.score!=null?d.score+'%':'no data'}`}
      style={{width:16,height:16,borderRadius:3,background:sc(d.score),opacity:op(d.score),border:`1px solid ${sc(d.score)}40`,flexShrink:0}}/>))}
  </div>);
}

function BodyWChart({entries,units}){
  const sW=[...entries].sort((a,b)=>a.date.localeCompare(b.date));
  if(sW.length<2)return<div style={{height:110,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:T.mono,fontSize:10,color:T.textDim}}>Log at least 2 entries to see chart</div>;
  const vals=sW.map(e=>e.value),sm=movAvg(vals,3),mn2=Math.min(...vals)-.4,mx2=Math.max(...vals)+.4,rng=mx2-mn2;
  const W=500,H=110,P={l:34,r:10,t:6,b:22},iW=W-P.l-P.r,iH=H-P.t-P.b,n=sW.length;
  const xp=i=>P.l+(i/(n-1))*iW, yp=v=>H-P.b-((v-mn2)/rng)*iH;
  const rawD=sW.map((e,i)=>`${i===0?'M':'L'}${xp(i).toFixed(1)},${yp(e.value).toFixed(1)}`).join('');
  const smD=sm.map((v,i)=>v!=null?`${i===0||sm[i-1]==null?'M':'L'}${xp(i).toFixed(1)},${yp(v).toFixed(1)}`:'').join('');
  return(<svg viewBox={`0 0 ${W} ${H}`} style={{width:'100%',height:'auto',display:'block'}}>
    <defs><linearGradient id="wg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={T.purple} stopOpacity=".15"/><stop offset="100%" stopColor={T.purple} stopOpacity="0"/></linearGradient></defs>
    {[mn2,mn2+rng/2,mx2].map((v,i)=>(<g key={i}><line x1={P.l} y1={yp(v)} x2={W-P.r} y2={yp(v)} stroke={T.border} strokeWidth="1" opacity=".4"/><text x={P.l-4} y={yp(v)+4} textAnchor="end" fontFamily="JetBrains Mono,monospace" fontSize="8" fill={T.textDim}>{v.toFixed(1)}</text></g>))}
    <path d={rawD+`L${xp(n-1)},${H-P.b}L${xp(0)},${H-P.b}Z`} fill="url(#wg2)"/>
    <path d={rawD} fill="none" stroke={T.purple} strokeWidth="1" strokeOpacity=".3" strokeDasharray="3,3"/>
    <path d={smD} className="draw-line" fill="none" stroke={T.purple} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    {sW.map((e,i)=><circle key={i} cx={xp(i)} cy={yp(e.value)} r="2.5" fill={T.purple} opacity=".7"/>)}
    <circle cx={xp(n-1)} cy={yp(vals[n-1])} r="5" fill="none" stroke={T.purple} strokeWidth="1.5"/>
  </svg>);
}

// ─── ANALYTICS PAGE ───────────────────────────────────────────────────────────
function AnalyticsPage({data}){
  const an=useMemo(()=>runAnalytics(data),[data]);
  const [tab,setTab]=useState('overview');
  const {habits,cells}=data;
  const enabled=habits.filter(h=>h.enabled),ids=enabled.map(h=>h.id);
  const days28=last28();
  const today=nowKey();

  const tabs=[{id:'overview',label:'Overview',sym:'⊞'},{id:'patterns',label:'Patterns',sym:'∿'},{id:'habits',label:'Habits',sym:'⬡'},{id:'identity',label:'Identity',sym:'◎'}];
  const ScoreColor=s=>s>=80?T.green:s>=55?T.amber:T.red;

  return(<div className="fade-up" style={{padding:'28px 28px 60px',maxWidth:1000}}>
    <div style={{marginBottom:22}}>
      <div style={{fontFamily:T.mono,fontSize:9,color:T.blue,letterSpacing:'0.12em',marginBottom:5}}>MODULE · ANALYTICS</div>
      <h2 style={{fontFamily:T.sans,fontWeight:800,fontSize:28,color:T.text,letterSpacing:'-0.02em'}}>Insights Engine</h2>
      <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginTop:4}}>28d · {an.habitStats.length} habits · {an.patterns.length} patterns{an.topIdentity&&<> · <span style={{color:an.topIdentity.color}}>{an.topIdentity.label}</span></>}</div>
    </div>
    <div style={{display:'flex',gap:4,marginBottom:22,borderBottom:`1px solid ${T.border}`,flexWrap:'wrap'}}>
      {tabs.map(t=>(<button key={t.id} onClick={()=>setTab(t.id)} className="tab-btn" style={{background:tab===t.id?T.blueDim:'transparent',border:'none',borderBottom:tab===t.id?`2px solid ${T.blue}`:'2px solid transparent',color:tab===t.id?T.blue:T.textSub,padding:'9px 16px',fontFamily:T.sans,fontSize:12,fontWeight:tab===t.id?700:500,cursor:'pointer',display:'flex',alignItems:'center',gap:6}}>
        <span>{t.sym}</span>{t.label}
      </button>))}
    </div>

    {tab==='overview'&&(<div>
      <div style={{display:'flex',gap:10,marginBottom:18,flexWrap:'wrap'}}>
        <StatPill label="28D AVG" value={`${Math.round(an.dailyScores.filter(x=>x!=null).reduce((a,b)=>a+b,0)/(an.dailyScores.filter(x=>x!=null).length||1))}%`} color={T.blue}/>
        <StatPill label="CONSISTENCY" value={`${an.consistencyPct}%`} color={an.consistencyPct>=70?T.green:T.amber} sub="days ≥50%"/>
        <StatPill label="BEST STREAK" value={`${Math.max(...an.habitStats.map(h=>h.streak),0)}d`} color={T.amber}/>
        <StatPill label="WEAK SPOTS" value={an.worst3.filter(h=>h.pct28<50).length} color={T.red}/>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr auto',gap:12,marginBottom:14}}>
        <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'16px 18px'}}>
          <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginBottom:12}}>4-WEEK TREND</div>
          <TLine data={an.weeklyAvgs} labels={['4w ago','3w ago','2w ago','Last wk']} color={T.blue} h={100}/>
        </div>
        <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'16px 18px'}}>
          <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginBottom:8}}>RADAR</div>
          <RadarChart data={an.radarData} size={210}/>
        </div>
      </div>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'16px 18px',marginBottom:12}}>
        <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginBottom:12}}>28-DAY HEATMAP</div>
        <AnalHeatmap heatmap={an.heatmap}/>
      </div>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'16px 18px'}}>
        <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginBottom:12,display:'flex',justifyContent:'space-between'}}>
          <span>DAY OF WEEK (28d avg)</span><div style={{display:'flex',gap:8}}><Badge label={`PEAK: ${DAYS7[an.bestDow]}`} color={T.green}/><Badge label={`WEAK: ${DAYS7[an.worstDow]}`} color={T.red}/></div>
        </div>
        <div style={{display:'flex',gap:5,alignItems:'flex-end',height:64}}>
          {an.dowScores.map((s,i)=>{const iB=i===an.bestDow,iW=i===an.worstDow;const col=iB?T.green:iW?T.red:T.textSub;const bH=s?Math.max(4,s*.58):3;return(<div key={i} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'flex-end',gap:3}}>
            {s!=null&&<div style={{fontFamily:T.mono,fontSize:10,color:col,fontWeight:iB||iW?700:400}}>{s}%</div>}
            <div style={{width:'100%',height:`${bH}px`,background:col,borderRadius:2,opacity:s?.8:.2,boxShadow:iB?`0 0 6px ${col}50`:undefined}}/>
            <div style={{fontFamily:T.mono,fontSize:10,color:col,fontWeight:iB||iW?700:400}}>{DAYS7[i]}</div>
          </div>);})}
        </div>
      </div>
    </div>)}

    {tab==='patterns'&&(<div>
      <SectionHead right={<span style={{fontFamily:T.mono,fontSize:9,color:T.textDim}}>28-day window</span>}>DETECTED PATTERNS ({an.patterns.length})</SectionHead>
      {an.patterns.length===0&&<div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:40,textAlign:'center',fontFamily:T.mono,fontSize:11,color:T.textDim}}>Log for 7+ days to unlock pattern detection</div>}
      <div style={{display:'flex',flexDirection:'column',gap:10}}>
        {an.patterns.map((p,i)=>(<div key={i} className="insight-card" style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${p.color}25`,borderRadius:12,padding:'16px 18px',borderLeft:`3px solid ${p.color}`}}>
          <div style={{display:'flex',alignItems:'flex-start',gap:12}}>
            <span style={{fontSize:20}}>{p.icon}</span>
            <div style={{flex:1}}>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:5,flexWrap:'wrap'}}>
                <span style={{fontFamily:T.sans,fontWeight:700,fontSize:14,color:T.text}}>{p.title}</span>
                <Badge label={p.type.toUpperCase()} color={p.color}/>
              </div>
              <div style={{fontFamily:T.sans,fontSize:12,color:T.textSub,lineHeight:1.6,marginBottom:8}}>{p.body}</div>
              <div style={{display:'flex',alignItems:'center',gap:8}}>
                <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim}}>CONFIDENCE</div>
                <div style={{flex:1,maxWidth:140,height:2,background:T.border,borderRadius:1,overflow:'hidden'}}><div style={{width:`${p.confidence}%`,height:'100%',background:p.color}}/></div>
                <span style={{fontFamily:T.mono,fontSize:9,color:p.color,fontWeight:700}}>{p.confidence}%</span>
              </div>
            </div>
          </div>
        </div>))}
      </div>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'16px 18px',marginTop:16}}>
        <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginBottom:14}}>WEEK-BY-WEEK</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8}}>
          {[0,1,2,3].map(wi=>{const ds=days28.slice(wi*7,(wi+1)*7);const sc=ds.map(d=>dayScore(cells,ids,d)).filter(x=>x!=null);const avg=sc.length?Math.round(sc.reduce((a,b)=>a+b)/sc.length):null;const col=avg==null?T.textDim:avg>=75?T.green:avg>=55?T.amber:T.red;const lbl=['4 Weeks Ago','3 Weeks Ago','2 Weeks Ago','Last Week'][wi];return(<div key={wi} style={{background:'rgba(255,255,255,0.04)',borderRadius:10,padding:12,border:`1px solid ${avg!=null?col+'20':T.border}`,textAlign:'center'}}>
            <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim,letterSpacing:'0.08em',marginBottom:6}}>{lbl.toUpperCase()}</div>
            <div style={{fontFamily:T.mono,fontWeight:700,fontSize:22,color:col}}>{avg!=null?`${avg}%`:'—'}</div>
            <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim,marginTop:4}}>{sc.length}/7 days</div>
          </div>);})}
        </div>
      </div>
    </div>)}

    {tab==='habits'&&(<div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:16}}>
        {[{data:an.best3,color:T.green,label:'⬆ TOP (28D)'},{data:an.worst3,color:T.red,label:'⬇ WEAK (28D)'}].map(({data:hd,color,label})=>(<div key={label} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${color}25`,borderRadius:12,padding:'14px 16px',borderLeft:`3px solid ${color}`}}>
          <div style={{fontFamily:T.mono,fontSize:10,color,letterSpacing:'0.12em',marginBottom:12}}>{label}</div>
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            {hd.map((h,i)=>(<div key={h.id} style={{display:'flex',alignItems:'center',gap:8}}>
              <span style={{fontFamily:T.mono,fontSize:9,color:T.textDim,width:12}}>{i+1}</span>
              <div style={{flex:1}}><div style={{fontFamily:T.sans,fontSize:12,color:T.text,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',marginBottom:3}}>{h.title}</div>
                <div style={{height:2,background:T.border,borderRadius:1,overflow:'hidden'}}><div style={{width:`${h.pct28}%`,height:'100%',background:color}}/></div></div>
              <span style={{fontFamily:T.mono,fontWeight:700,fontSize:13,color,flexShrink:0}}>{h.pct28}%</span>
            </div>))}
          </div>
        </div>))}
      </div>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,overflow:'hidden'}}>
        <div style={{padding:'12px 16px',borderBottom:`1px solid ${T.border}`,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em'}}>ALL HABITS — 28D</div><Badge label={`${an.habitStats.length}`} color={T.blue}/>
        </div>
        <div style={{overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'separate',borderSpacing:0}}>
            <thead><tr style={{background:T.surface}}>{['Habit','7D%','28D%','Streak','Category'].map((h,i)=>(<th key={h} style={{padding:'9px 12px',textAlign:i===0?'left':'center',fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.1em',borderBottom:`1px solid ${T.border}`,whiteSpace:'nowrap'}}>{h}</th>))}</tr></thead>
            <tbody>{[...an.habitStats].sort((a,b)=>b.pct28-a.pct28).map(h=>{
              const c7=h.pct7>=70?T.green:h.pct7>=45?T.amber:T.red;const c28=h.pct28>=70?T.green:h.pct28>=45?T.amber:T.red;const cs=h.streak>=7?T.green:h.streak>=3?T.amber:T.textSub;const cm=MODS.find(m=>m.id===h.category);
              return(<tr key={h.id} className="row-hover" style={{borderBottom:`1px solid ${T.border}`,transition:'background .1s'}}>
                <td style={{padding:'9px 12px',fontFamily:T.sans,fontSize:12,color:T.text}}><div style={{display:'flex',alignItems:'center',gap:6}}>{cm&&<div style={{width:3,height:14,background:cm.color,borderRadius:1,opacity:.7}}/>}{h.title}</div></td>
                <td style={{padding:'9px 12px',textAlign:'center',fontFamily:T.mono,fontWeight:700,fontSize:12,color:c7}}>{h.pct7}%</td>
                <td style={{padding:'9px 12px',textAlign:'center',fontFamily:T.mono,fontWeight:700,fontSize:12,color:c28}}>{h.pct28}%</td>
                <td style={{padding:'9px 12px',textAlign:'center',fontFamily:T.mono,fontWeight:700,fontSize:12,color:cs}}>{h.streak}d</td>
                <td style={{padding:'9px 12px',textAlign:'center'}}>{cm&&<Badge label={cm.label} color={cm.color}/>}</td>
              </tr>);
            })}</tbody>
          </table>
        </div>
      </div>
    </div>)}

    {tab==='identity'&&(<div>
      {an.topIdentity&&(<div style={{background:`linear-gradient(135deg,${an.topIdentity.color}12 0%,${T.card} 60%)`,border:`1px solid ${an.topIdentity.color}35`,borderRadius:14,padding:'26px 28px',marginBottom:20,display:'flex',alignItems:'center',gap:24,flexWrap:'wrap'}}>
        <div style={{width:80,height:80,borderRadius:'50%',border:`2px solid ${an.topIdentity.color}`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,background:`${an.topIdentity.color}15`,boxShadow:`0 0 24px ${an.topIdentity.color}30`}}>
          <span style={{fontFamily:T.mono,fontWeight:700,fontSize:28,color:an.topIdentity.color}}>{an.topIdentity.score}</span>
        </div>
        <div><div style={{fontFamily:T.mono,fontSize:9,color:an.topIdentity.color,letterSpacing:'0.14em',marginBottom:5}}>PRIMARY IDENTITY</div>
          <div style={{fontFamily:T.sans,fontWeight:800,fontSize:28,color:T.text,letterSpacing:'-0.02em'}}>{an.topIdentity.label}</div>
          <div style={{fontFamily:T.sans,fontSize:14,color:T.textSub,marginTop:6}}>{an.topIdentity.desc} — based on 28 days of real behavior</div>
        </div>
      </div>)}
      <div style={{display:'flex',flexDirection:'column',gap:10}}>
        {[...an.identities].sort((a,b)=>b.score-a.score).map((id,i)=>(<div key={id.label} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${i===0?id.color+'35':T.border}`,borderRadius:12,padding:'14px 16px',display:'flex',alignItems:'center',gap:14}}>
          <div style={{width:44,height:44,borderRadius:'50%',background:`${id.color}15`,border:`1.5px solid ${id.color}${i===0?'':50}`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
            <span style={{fontFamily:T.mono,fontWeight:700,fontSize:14,color:id.color}}>{id.score}</span>
          </div>
          <div style={{flex:1}}>
            <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:5}}><span style={{fontFamily:T.sans,fontWeight:700,fontSize:14,color:T.text}}>{id.label}</span>{i===0&&<Badge label="DOMINANT" color={id.color}/>}</div>
            <div style={{fontFamily:T.sans,fontSize:12,color:T.textSub,marginBottom:7}}>{id.desc}</div>
            <div style={{height:3,background:T.border,borderRadius:2,overflow:'hidden',maxWidth:260}}><div style={{width:`${id.score}%`,height:'100%',background:id.color,transition:'width .8s ease'}}/></div>
          </div>
          <div style={{fontFamily:T.mono,fontWeight:700,fontSize:20,color:id.color,flexShrink:0}}>{id.score}<span style={{fontSize:11}}>%</span></div>
        </div>))}
      </div>
    </div>)}
  </div>);
}

// ─── HABITS PAGE ──────────────────────────────────────────────────────────────
function HabitsPage({data,onUpdate}){
  const {habits,cells}=data;const[showAdd,setShowAdd]=useState(false);const[newName,setNewName]=useState('');const[newCat,setNewCat]=useState('habits');
  const today=nowKey(),days7=last7(),enabled=habits.filter(h=>h.enabled);
  const toggle=(hid,dk)=>{const cur=cells[dk]?.[hid]??null;const next=cur==='done'?null:'done';onUpdate({cells:{...cells,[dk]:{...(cells[dk]||{}),[hid]:next}}});};
  const addRow=()=>{if(!newName.trim())return;onUpdate({habits:[...habits,{id:uid(),title:newName.trim(),category:newCat,enabled:true,order:habits.length}]});setNewName('');setNewCat('habits');setShowAdd(false);};
  const removeRow=id=>onUpdate({habits:habits.filter(h=>h.id!==id)});
  const markAll=state=>{const upd={...(cells[today]||{})};enabled.forEach(h=>{upd[h.id]=state;});onUpdate({cells:{...cells,[today]:upd}});};
  const wkPct=hid=>{let s=0,n=0;days7.forEach(d=>{const v=cells[d]?.[hid];if(v!==undefined){n++;if(v==='done')s+=1;else if(v==='skipped')s+=0.5;}});return n?Math.round(s/n*100):0;};
  return(<div className="fade-up" style={{padding:'32px 28px 64px',maxWidth:920}}>
    <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:20,flexWrap:'wrap',gap:12}}>
      <div><div style={{fontFamily:T.mono,fontSize:9,color:T.green,letterSpacing:'0.12em',marginBottom:5}}>MODULE · HABITS</div><h2 style={{fontFamily:T.sans,fontWeight:800,fontSize:28,color:T.text,letterSpacing:'-0.02em'}}>Habit Grid</h2><div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginTop:4}}>{enabled.length} habits · 7-day · tap to cycle</div></div>
      <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
        <Btn onClick={()=>markAll('done')} color={T.green}>✓ All Done</Btn>
        <Btn onClick={()=>setShowAdd(v=>!v)} color={T.amber}>+ Add Row</Btn>
      </div>
    </div>
    {showAdd&&(<div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.amber}30`,borderRadius:12,padding:14,marginBottom:14,display:'flex',gap:8,flexWrap:'wrap',animation:'scaleIn .15s ease'}}>
      <Input value={newName} onChange={e=>setNewName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addRow()} placeholder="New habit name..." autoFocus style={{flex:'1 1 180px'}}/>
      <select value={newCat} onChange={e=>setNewCat(e.target.value)} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:7,padding:'9px 10px',fontFamily:T.sans,fontSize:13,color:T.text,outline:'none',cursor:'pointer'}}>
        {MODS.map(m=><option key={m.id} value={m.id}>{m.label}</option>)}
      </select>
      <Btn onClick={addRow} variant="solid">Add</Btn><Btn onClick={()=>setShowAdd(false)} color={T.textSub}>✕</Btn>
    </div>)}
    <div style={{overflowX:'auto',borderRadius:12,border:`1px solid ${T.border}`}}>
      <table style={{borderCollapse:'separate',borderSpacing:0,minWidth:540,width:'100%'}}>
        <thead><tr style={{background:T.surface}}>
          <th style={{padding:'10px 16px',textAlign:'left',fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.12em',borderBottom:`1px solid ${T.border}`,width:185,position:'sticky',left:0,background:'rgba(255,255,255,0.04)',zIndex:2}}>HABIT</th>
          {days7.map(d=>{const isT=d===today;return(<th key={d} style={{padding:'8px 3px',textAlign:'center',fontFamily:T.mono,fontSize:10,color:isT?T.amber:T.textSub,borderBottom:`1px solid ${T.border}`,minWidth:44,background:isT?T.amberGlow:undefined}}>{dayLabel(d)}<br/><span style={{fontSize:9,color:isT?T.amber:T.textDim}}>{d.slice(5)}</span></th>);})}
          <th style={{padding:'8px 10px',textAlign:'center',fontFamily:T.mono,fontSize:10,color:T.textSub,borderBottom:`1px solid ${T.border}`,minWidth:48}}>7D%</th><th style={{width:28,borderBottom:`1px solid ${T.border}`}}/>
        </tr></thead>
        <tbody>{enabled.map(h=>{const wk=wkPct(h.id),wkC=wk>=80?T.green:wk>=50?T.amber:T.red,catC=MODS.find(m=>m.id===h.category)?.color||T.textSub;return(
          <tr key={h.id} className="row-hover" style={{borderBottom:`1px solid ${T.border}`,transition:'background .1s'}}>
            <td style={{padding:'6px 16px',fontFamily:T.sans,fontSize:13,color:T.text,position:'sticky',left:0,background:'rgba(255,255,255,0.04)',zIndex:1,borderBottom:`1px solid ${T.border}`}}><div style={{display:'flex',alignItems:'center',gap:7}}><div style={{width:3,height:17,background:catC,borderRadius:2,flexShrink:0,opacity:.7}}/><span style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{h.title}</span></div></td>
            {days7.map(d=>(<td key={d} style={{padding:'4px 3px',textAlign:'center',background:d===today?'rgba(245,158,11,0.06)':undefined}}><Cell state={cells[d]?.[h.id]??null} onClick={()=>toggle(h.id,d)}/></td>))}
            <td style={{padding:'4px 10px',textAlign:'center'}}><span style={{fontFamily:T.mono,fontWeight:700,fontSize:12,color:wkC}}>{wk}%</span></td>
            <td style={{padding:'4px 4px',textAlign:'center'}}><button onClick={()=>removeRow(h.id)} style={{background:'transparent',border:'none',color:T.textDim,cursor:'pointer',fontSize:11,padding:'2px 4px',transition:'color .15s'}} onMouseOver={e=>e.currentTarget.style.color=T.red} onMouseOut={e=>e.currentTarget.style.color=T.textDim}>✕</button></td>
          </tr>
        );})}
        </tbody>
      </table>
    </div>
    <div style={{display:'flex',gap:12,marginTop:12,flexWrap:'wrap'}}>{[['done',T.green,'✓ Done'],['missed',T.red,'✕ Missed'],['skipped',T.textSub,'↻ Skipped']].map(([s,c,l])=>(<div key={s} style={{display:'flex',alignItems:'center',gap:5,fontFamily:T.mono,fontSize:10,color:c}}><div className={`cell-${s}`} style={{width:13,height:13,border:'1px solid',borderRadius:3,display:'flex',alignItems:'center',justifyContent:'center',fontSize:9,fontWeight:700}}>{ICONS[s]}</div>{l}</div>))}</div>
  </div>);
}

// ─── ACADEMICS PAGE ───────────────────────────────────────────────────────────
function AcademicsPage({data,onUpdate}){
  const {acSubjects,acCols,acCells}=data;const[showS,setShowS]=useState(false);const[showC,setShowC]=useState(false);const[ns,setNs]=useState('');const[nc,setNc]=useState('');const[sh,setSh]=useState('Studied');const[quick,setQuick]=useState(false);
  const sorted=useMemo(()=>[...acSubjects].filter(s=>s.enabled).sort((a,b)=>a.order-b.order),[acSubjects]);
  const cols=useMemo(()=>[...acCols].sort((a,b)=>a.order-b.order),[acCols]);
  const ck=(sid,cid,s)=>`${sid}__${cid}__${s}`;
  const toggle=(sid,cid)=>{const k=ck(sid,cid,sh);const cur=acCells[k]??null;const next=CYCLE[(CYCLE.indexOf(cur)+1)%CYCLE.length];onUpdate({acCells:{...acCells,[k]:next}});};
  const addS=()=>{if(!ns.trim())return;onUpdate({acSubjects:[...acSubjects,{id:uid(),title:ns.trim(),enabled:true,order:acSubjects.length}]});setNs('');setShowS(false);};
  const addC=()=>{if(!nc.trim())return;onUpdate({acCols:[...acCols,{id:uid(),label:nc.trim(),type:'custom',order:acCols.length}]});setNc('');setShowC(false);};
  const pct=sid=>{let d=0,t=0;cols.forEach(c=>{const v=acCells[ck(sid,c.id,sh)];if(v!=null){t++;if(v==='done')d++;}});return t?Math.round(d/t*100):0;};
  const overall=useMemo(()=>{let d=0,t=0;sorted.forEach(s=>cols.forEach(c=>{const v=acCells[ck(s.id,c.id,sh)];if(v!=null){t++;if(v==='done')d++;}}));return t?Math.round(d/t*100):0;},[sorted,cols,acCells,sh]);
  return(<div className="fade-up" style={{padding:'32px 28px 64px',maxWidth:920}}>
    <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:18,flexWrap:'wrap',gap:12}}>
      <div><div style={{fontFamily:T.mono,fontSize:9,color:T.cyan,letterSpacing:'0.12em',marginBottom:5}}>MODULE · ACADEMICS</div><h2 style={{fontFamily:T.sans,fontWeight:800,fontSize:28,color:T.text,letterSpacing:'-0.02em'}}>Study Grid</h2><div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginTop:4}}>{sorted.length} subjects · <span style={{color:T.cyan}}>{overall}% {sh}</span></div></div>
      <div style={{display:'flex',gap:8,flexWrap:'wrap'}}><Btn onClick={()=>setQuick(v=>!v)} color={T.cyan} variant={quick?'solid':'outline'}>{quick?'Full':'Quick'}</Btn><Btn onClick={()=>setShowS(v=>!v)} color={T.cyan}>+ Subject</Btn><Btn onClick={()=>setShowC(v=>!v)} color={T.cyan} variant='outline' style={{opacity:0.6}}>+ Col</Btn></div>
    </div>
    <div style={{display:'flex',gap:5,marginBottom:14,flexWrap:'wrap'}}>
      {(quick?['Studied']:SUB_HABITS).map(s=>(<button key={s} className="tab-btn" onClick={()=>setSh(s)} style={{background:sh===s?T.cyanDim:'transparent',border:`1px solid ${sh===s?T.cyan:T.border}`,color:sh===s?T.cyan:T.textSub,borderRadius:6,padding:'5px 13px',fontFamily:T.mono,fontSize:11,cursor:'pointer'}}>{s}</button>))}
      <div style={{marginLeft:'auto'}}><Badge label={`${overall}%`} color={overall>=75?T.green:overall>=50?T.amber:T.red}/></div>
    </div>
    {showS&&(<div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.cyan}30`,borderRadius:12,padding:12,marginBottom:12,display:'flex',gap:8,flexWrap:'wrap',animation:'scaleIn .15s ease'}}>
      <Input value={ns} onChange={e=>setNs(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addS()} placeholder="Subject name..." autoFocus style={{flex:'1 1 180px'}}/><Btn onClick={addS} variant="solid" color={T.cyan}>Add</Btn><Btn onClick={()=>setShowS(false)} color={T.textSub}>✕</Btn>
    </div>)}
    {showC&&(<div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.textSub}30`,borderRadius:12,padding:12,marginBottom:12,display:'flex',gap:8,flexWrap:'wrap',animation:'scaleIn .15s ease'}}>
      <Input value={nc} onChange={e=>setNc(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addC()} placeholder="Column label..." autoFocus style={{flex:'1 1 180px'}}/><Btn onClick={addC} variant="solid" color={T.textSub}>Add</Btn><Btn onClick={()=>setShowC(false)} color={T.textSub}>✕</Btn>
    </div>)}
    <div style={{overflowX:'auto',borderRadius:12,border:`1px solid ${T.border}`}}>
      <table style={{borderCollapse:'separate',borderSpacing:0,minWidth:480,width:'100%'}}>
        <thead><tr style={{background:T.surface}}>
          <th style={{padding:'10px 16px',textAlign:'left',fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.12em',borderBottom:`1px solid ${T.border}`,width:175,position:'sticky',left:0,background:'rgba(255,255,255,0.04)',zIndex:2}}>SUBJECT</th>
          {cols.map(c=>(<th key={c.id} style={{padding:'8px 3px',textAlign:'center',fontFamily:T.mono,fontSize:10,color:T.textSub,borderBottom:`1px solid ${T.border}`,minWidth:42}}>
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:2}}><span>{c.label}</span><button onClick={()=>onUpdate({acCols:acCols.filter(x=>x.id!==c.id)})} style={{background:'transparent',border:'none',color:T.textDim,cursor:'pointer',fontSize:9,padding:'1px',lineHeight:1}} onMouseOver={e=>e.currentTarget.style.color=T.red} onMouseOut={e=>e.currentTarget.style.color=T.textDim}>✕</button></div>
          </th>))}
          <th style={{padding:'8px 10px',textAlign:'center',fontFamily:T.mono,fontSize:10,color:T.textSub,borderBottom:`1px solid ${T.border}`,minWidth:46}}>%</th><th style={{width:28,borderBottom:`1px solid ${T.border}`}}/>
        </tr></thead>
        <tbody>{sorted.map(s=>{const p=pct(s.id),pC=p>=80?T.green:p>=50?T.cyan:T.red;return(
          <tr key={s.id} className="row-hover" style={{borderBottom:`1px solid ${T.border}`,transition:'background .1s'}}>
            <td style={{padding:'6px 16px',fontFamily:T.sans,fontSize:12,color:T.text,position:'sticky',left:0,background:'rgba(255,255,255,0.04)',zIndex:1,borderBottom:`1px solid ${T.border}`}}><div style={{display:'flex',alignItems:'center',gap:6}}><div style={{width:3,height:16,background:T.cyan,borderRadius:2,opacity:.6}}/><span style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{s.title}</span></div></td>
            {cols.map(c=>(<td key={c.id} style={{padding:'4px 3px',textAlign:'center'}}><Cell state={acCells[ck(s.id,c.id,sh)]??null} onClick={()=>toggle(s.id,c.id)} size={28}/></td>))}
            <td style={{padding:'4px 10px',textAlign:'center'}}><span style={{fontFamily:T.mono,fontWeight:700,fontSize:12,color:pC}}>{p}%</span></td>
            <td style={{padding:'4px 4px',textAlign:'center'}}><button onClick={()=>onUpdate({acSubjects:acSubjects.filter(x=>x.id!==s.id)})} style={{background:'transparent',border:'none',color:T.textDim,cursor:'pointer',fontSize:11,padding:'2px 4px',transition:'color .15s'}} onMouseOver={e=>e.currentTarget.style.color=T.red} onMouseOut={e=>e.currentTarget.style.color=T.textDim}>✕</button></td>
          </tr>
        );})}
        </tbody>
      </table>
    </div>
    {sorted.length>0&&(<div style={{marginTop:16}}>
      <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginBottom:10}}>SUMMARY · {sh.toUpperCase()}</div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(148px,1fr))',gap:8}}>
        {sorted.map(s=>{const p=pct(s.id),pC=p>=80?T.green:p>=50?T.cyan:T.red;return(<div key={s.id} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:10,padding:'11px 13px'}}>
          <div style={{fontFamily:T.sans,fontSize:11,fontWeight:600,color:T.text,marginBottom:6,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{s.title}</div>
          <div style={{fontFamily:T.mono,fontWeight:700,fontSize:20,color:pC,lineHeight:1,marginBottom:5}}>{p}<span style={{fontSize:10}}>%</span></div>
          <div style={{height:2,background:T.border,borderRadius:1,overflow:'hidden'}}><div style={{width:`${p}%`,height:'100%',background:pC}}/></div>
          <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim,marginTop:4}}>{cols.filter(c=>acCells[ck(s.id,c.id,sh)]==='done').length}/{cols.length} done</div>
        </div>);})}
      </div>
    </div>)}
  </div>);
}

// ─── WORKOUT PAGE ────────────────────────────────────────────────────────────

// ─── 1RM INLINE (embedded in WorkoutPage) ────────────────────────────────────
function OneRMInline(){
  const [weight,setWeight]=useState('');
  const [reps,setReps]=useState('');
  const w=parseFloat(weight),r=parseInt(reps);
  const epley=w&&r?Math.round(w*(1+r/30)):null;
  const PCTS=[100,95,90,85,80,75,70,65,60,55,50];
  return(
    <div>
      <div style={{fontFamily:T.mono,fontSize:10,color:T.amber,letterSpacing:'0.1em',marginBottom:16}}>⚡ 1RM CALCULATOR</div>
      <div style={{display:'flex',gap:12,marginBottom:16,flexWrap:'wrap'}}>
        <div style={{flex:1,minWidth:120}}>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,marginBottom:6}}>WEIGHT (kg)</div>
          <Input type="number" value={weight} onChange={e=>setWeight(e.target.value)} placeholder="80" style={{width:'100%'}}/>
        </div>
        <div style={{flex:1,minWidth:120}}>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,marginBottom:6}}>REPS PERFORMED</div>
          <Input type="number" value={reps} onChange={e=>setReps(e.target.value)} placeholder="5" style={{width:'100%'}}/>
        </div>
      </div>
      {epley&&(<>
        <div style={{background:T.amberDim,border:`1px solid ${T.amber}40`,borderRadius:12,padding:'14px 20px',marginBottom:14,textAlign:'center'}}>
          <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginBottom:4}}>ESTIMATED 1RM (Epley)</div>
          <div style={{fontFamily:T.mono,fontSize:40,fontWeight:700,color:T.amber,lineHeight:1}}>{epley}<span style={{fontSize:14,marginLeft:4}}>kg</span></div>
        </div>
        <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,marginBottom:8,letterSpacing:'0.08em'}}>TRAINING ZONES</div>
        <div style={{display:'flex',gap:5,flexWrap:'wrap'}}>
          {PCTS.map(p=>(<div key={p} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:7,padding:'7px 10px',textAlign:'center',flex:1,minWidth:50}}>
            <div style={{fontFamily:T.mono,fontSize:13,fontWeight:700,color:T.text}}>{Math.round(epley*p/100)}</div>
            <div style={{fontFamily:T.sans,fontSize:9,color:T.textSub}}>{p}%</div>
          </div>))}
        </div>
        <div style={{fontFamily:T.sans,fontSize:11,color:T.textDim,marginTop:12,textAlign:'center'}}>
          Brzycki: {Math.round(w*(36/(37-r)))}kg · Lander: {Math.round((100*w)/(101.3-2.67123*r))}kg
        </div>
      </>)}
      {!epley&&<div style={{fontFamily:T.sans,fontSize:12,color:T.textDim,textAlign:'center',padding:'20px 0'}}>Enter weight and reps above to calculate your 1RM and all training zones.</div>}
    </div>
  );
}
function WorkoutPage({data,onUpdate}){
  const{workoutSessions,user}=data;const[view,setView]=useState('log');const[sn,setSn]=useState('');const[exercises,setExs]=useState([]);const[note,setNote]=useState('');
  const sorted=useMemo(()=>[...workoutSessions].sort((a,b)=>b.date.localeCompare(a.date)),[workoutSessions]);
  const sv=s=>s.exercises.reduce((t,e)=>t+e.sets.reduce((tt,st)=>tt+(st.reps||0)*(st.weight||0),0),0);
  const prMap=useMemo(()=>{const m={};[...workoutSessions].sort((a,b)=>a.date.localeCompare(b.date)).forEach(s=>s.exercises.forEach(e=>e.sets.forEach(st=>{const v=(st.reps||0)*(st.weight||0);if(!m[e.name]||v>m[e.name])m[e.name]=v;})));return m;},[workoutSessions]);
  const volC=useMemo(()=>last7().map(d=>{const s=workoutSessions.find(w=>w.date===d);return s?Math.round(sv(s)):null;}),[workoutSessions]);
  const maxV=Math.max(...volC.filter(x=>x!=null),1);
  const loadT=t=>{setSn(t.name);setExs(t.exercises.map(n=>({id:uid(),name:n,sets:[{id:uid(),reps:'',weight:'',rpe:'',notes:''}]})));};
  const addEx=()=>setExs(p=>[...p,{id:uid(),name:'',sets:[{id:uid(),reps:'',weight:'',rpe:'',notes:''}]}]);
  const rmEx=eid=>setExs(p=>p.filter(e=>e.id!==eid));
  const updEx=(eid,v)=>setExs(p=>p.map(e=>e.id===eid?{...e,name:v}:e));
  const addSet=eid=>setExs(p=>p.map(e=>e.id===eid?{...e,sets:[...e.sets,{id:uid(),reps:'',weight:'',rpe:'',notes:''}]}:e));
  const rmSet=(eid,sid)=>setExs(p=>p.map(e=>e.id===eid?{...e,sets:e.sets.filter(s=>s.id!==sid)}:e));
  const updSet=(eid,sid,f,v)=>setExs(p=>p.map(e=>e.id===eid?{...e,sets:e.sets.map(s=>s.id===sid?{...s,[f]:v}:s)}:e));
  const save=()=>{if(!sn.trim()||!exercises.length)return;const sess={id:uid(),date:nowKey(),name:sn.trim(),exercises:exercises.map(e=>({...e,sets:e.sets.map(s=>({...s,reps:+s.reps||0,weight:+s.weight||0,rpe:+s.rpe||0}))})),note};onUpdate({workoutSessions:[...workoutSessions,sess]});setSn('');setExs([]);setNote('');setView('history');};
  return(<div className="fade-up" style={{padding:'28px 24px 56px',maxWidth:760}}>
    <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:18,flexWrap:'wrap',gap:12}}>
      <div><div style={{fontFamily:T.mono,fontSize:9,color:T.amber,letterSpacing:'0.14em',marginBottom:5,opacity:0.8}}>MODULE · WORKOUT</div><h2 style={{fontFamily:T.sans,fontWeight:800,fontSize:28,color:T.text,letterSpacing:'-0.02em'}}>Training Log</h2><div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginTop:4}}>{workoutSessions.length} sessions</div></div>
      <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{[{v:'log',l:'+ Log'},{v:'history',l:'History'},{v:'calc',l:'⚡ 1RM'}].map(tab=>(<button key={tab.v} onClick={()=>setView(tab.v)} style={{background:view===tab.v?T.amberDim:'transparent',border:`1px solid ${view===tab.v?T.amber:T.border}`,color:view===tab.v?T.amber:T.textSub,borderRadius:7,padding:'7px 14px',fontFamily:T.sans,fontSize:12,fontWeight:600,cursor:'pointer',transition:'all .15s'}}>{tab.l}</button>))}</div>
    </div>
    <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'12px 16px',marginBottom:16}}>
      <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginBottom:10}}>7-DAY VOLUME</div>
      <div style={{display:'flex',alignItems:'flex-end',gap:4,height:50}}>
        {last7().map((d,i)=>{const v=volC[i],isT=d===nowKey();const bH=v?Math.max(4,(v/maxV)*44):3;return(<div key={d} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'flex-end',gap:3}}>
          {v&&<div style={{fontFamily:T.mono,fontSize:9,color:T.amber}}>{(v/1000).toFixed(1)}k</div>}
          <div style={{width:'100%',height:`${bH}px`,background:v?T.amber:T.border,borderRadius:2,opacity:v?1:.3,boxShadow:isT&&v?`0 0 5px ${T.amber}50`:undefined}}/>
          <div style={{fontFamily:T.mono,fontSize:9,color:isT?T.amber:T.textDim}}>{dayLabel(d)}</div>
        </div>);})}
      </div>
    </div>
    {view==='log'&&(<div>
      <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:14}}>{WORKOUT_TEMPLATES.map(t=>(<button key={t.name} onClick={()=>loadT(t)} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,color:T.textSub,borderRadius:7,padding:'6px 12px',fontFamily:T.sans,fontSize:12,cursor:'pointer',transition:'all .15s'}} onMouseOver={e=>{e.currentTarget.style.borderColor=T.amber;e.currentTarget.style.color=T.amber;}} onMouseOut={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.color=T.textSub;}}>{t.name}</button>))}</div>
      <div style={{marginBottom:12}}><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>SESSION</div><Input value={sn} onChange={e=>setSn(e.target.value)} placeholder="Push Day A..."/></div>
      <div style={{marginBottom:12}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em'}}>EXERCISES</div><Btn onClick={addEx} color={T.amber}>+ Exercise</Btn></div>
        {exercises.length===0&&<div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:24,textAlign:'center',fontFamily:T.mono,fontSize:11,color:T.textDim}}>Pick template or + Exercise</div>}
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {exercises.map(ex=>{const ev=ex.sets.reduce((s,st)=>s+(+st.reps||0)*(+st.weight||0),0),isPR=prMap[ex.name]&&ev>0&&ev>=prMap[ex.name];return(
            <div key={ex.id} className="ex-row" style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'12px 14px',transition:'background .15s'}}>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}>
                <Input value={ex.name} onChange={e=>updEx(ex.id,e.target.value)} placeholder="Exercise name..." style={{flex:1,fontSize:13,fontWeight:600,cursor:'text'}}/>
                {ev>0&&<Badge label={`${Math.round(ev)}kg·r`} color={T.amber}/>}{isPR&&<Badge label="🏆 PR" color={T.green}/>}
                <button onClick={()=>rmEx(ex.id)} style={{background:'transparent',border:'none',color:T.textDim,cursor:'pointer',fontSize:12}} onMouseOver={e=>e.currentTarget.style.color=T.red} onMouseOut={e=>e.currentTarget.style.color=T.textDim}>✕</button>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'22px 1fr 1fr 1fr 1fr 22px',gap:4,marginBottom:4}}>{['#','Reps','Wt','RPE','Note',''].map((h,i)=>(<div key={i} style={{fontFamily:T.mono,fontSize:9,color:T.textDim,textAlign:i===0||i===5?'center':'left'}}>{h}</div>))}</div>
              {ex.sets.map((set,si)=>(<div key={set.id} className="set-row" style={{display:'grid',gridTemplateColumns:'22px 1fr 1fr 1fr 1fr 22px',gap:4,marginBottom:3,borderRadius:4,transition:'background .1s'}}>
                <div style={{display:'flex',alignItems:'center',justifyContent:'center',fontFamily:T.mono,fontSize:10,color:T.textDim}}>{si+1}</div>
                {['reps','weight','rpe','notes'].map(f=>(<input key={f} value={set[f]} onChange={e=>updSet(ex.id,set.id,f,e.target.value)} placeholder={f==='notes'?'—':f==='rpe'?'1-10':'0'} type={f==='notes'?'text':'number'} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:4,padding:'5px 6px',fontFamily:T.mono,fontSize:11,color:T.text,width:'100%'}}/>))}
                <button onClick={()=>rmSet(ex.id,set.id)} style={{background:'transparent',border:'none',color:T.textDim,cursor:'pointer',fontSize:10,display:'flex',alignItems:'center',justifyContent:'center'}} onMouseOver={e=>e.currentTarget.style.color=T.red} onMouseOut={e=>e.currentTarget.style.color=T.textDim}>✕</button>
              </div>))}
              <button onClick={()=>addSet(ex.id)} style={{background:'transparent',border:`1px dashed ${T.border}`,color:T.textDim,borderRadius:5,padding:'4px',fontFamily:T.mono,fontSize:9,cursor:'pointer',marginTop:3,width:'100%',transition:'all .15s'}} onMouseOver={e=>{e.currentTarget.style.borderColor=T.amber;e.currentTarget.style.color=T.amber;}} onMouseOut={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.color=T.textDim;}}>+ set</button>
            </div>
          );})}
        </div>
      </div>
      {exercises.length>0&&(<><div style={{marginBottom:12}}><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>NOTE</div><textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Energy, PRs, notes..." style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:7,padding:'8px 12px',fontFamily:T.sans,fontSize:12,color:T.text,width:'100%',minHeight:56,resize:'vertical'}}/></div>
        <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}><Btn onClick={()=>{setSn('');setExs([]);setNote('');}} color={T.textSub}>Clear</Btn><Btn onClick={save} variant="solid">Save Session</Btn></div>
      </>)}
    </div>)}
    {view==='history'&&(<div>
      <SectionHead right={<Badge label={`${workoutSessions.length}`} color={T.amber}/>}>SESSIONS</SectionHead>
      {sorted.length===0&&<div style={{fontFamily:T.mono,fontSize:11,color:T.textDim,padding:'20px 0',textAlign:'center'}}>No sessions yet</div>}
      <div style={{display:'flex',flexDirection:'column',gap:10}}>
        {sorted.map(sess=>{const vol=sv(sess),top=[...sess.exercises].sort((a,b)=>b.sets.reduce((s,st)=>s+st.reps*st.weight,0)-a.sets.reduce((s,st)=>s+st.reps*st.weight,0))[0];return(
          <div key={sess.id} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'14px 16px'}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:8,gap:10}}>
              <div><div style={{fontFamily:T.sans,fontWeight:700,fontSize:14,color:T.text,marginBottom:2}}>{sess.name}</div><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub}}>{sess.date} · {sess.exercises.length} ex</div></div>
              <div style={{textAlign:'right'}}><div style={{fontFamily:T.mono,fontWeight:700,fontSize:15,color:T.amber}}>{Math.round(vol).toLocaleString()}</div><div style={{fontFamily:T.mono,fontSize:9,color:T.textDim}}>kg·rep</div></div>
            </div>
            <div style={{display:'flex',gap:5,flexWrap:'wrap'}}>{sess.exercises.map(ex=>{const ev=ex.sets.reduce((s,st)=>s+st.reps*st.weight,0);return<Badge key={ex.id} label={ex.name+(ev>0?' '+Math.round(ev):'')} color={top&&ex.name===top.name&&ev>0?T.amber:T.textSub}/>;})}</div>
            {sess.note&&<div style={{fontFamily:T.sans,fontSize:11,color:T.textSub,fontStyle:'italic',marginTop:7,paddingTop:6,borderTop:`1px solid ${T.border}`}}>{sess.note}</div>}
          </div>
        );})}
      </div>
    </div>)}
    {view==='calc'&&(
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.amber}30`,borderRadius:14,padding:24}}>
        <OneRMInline/>
      </div>
    )}
  </div>);
}

// ─── BODY PAGE ────────────────────────────────────────────────────────────────
function BodyPage({data,onUpdate}){
  const{weightEntries,measurements,user}=data;const[tab,setTab]=useState('weight');const[showW,setShowW]=useState(false);const[showM,setShowM]=useState(false);const[wv,setWv]=useState('');const[wn,setWn]=useState('');const[mf,setMf]=useState(Object.fromEntries(MEASURE_FIELDS.map(f=>[f.key,''])));const[mn,setMn]=useState('');
  const sW=useMemo(()=>[...weightEntries].sort((a,b)=>a.date.localeCompare(b.date)),[weightEntries]);
  const sM=useMemo(()=>[...measurements].sort((a,b)=>b.date.localeCompare(a.date)),[measurements]);
  const lat=sW[sW.length-1],prev=sW[sW.length-2],delta=lat&&prev?Math.round((lat.value-prev.value)*10)/10:null;
  const addW=()=>{if(!wv)return;onUpdate({weightEntries:[...weightEntries,{id:uid(),date:nowKey(),value:+wv,note:wn,timestamp:Date.now()}]});setWv('');setWn('');setShowW(false);};
  const addM=()=>{const e={id:uid(),date:nowKey(),note:mn,...Object.fromEntries(MEASURE_FIELDS.map(f=>[f.key,mf[f.key]?+mf[f.key]:null]))};onUpdate({measurements:[...measurements,e]});setMf(Object.fromEntries(MEASURE_FIELDS.map(f=>[f.key,''])));setMn('');setShowM(false);};

  return(<div className="fade-up" style={{padding:'28px 24px 56px',maxWidth:740}}>
    <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:18,flexWrap:'wrap',gap:12}}>
      <div><div style={{fontFamily:T.mono,fontSize:9,color:T.purple,letterSpacing:'0.12em',marginBottom:5}}>MODULE · BODY</div><h2 style={{fontFamily:T.sans,fontWeight:800,fontSize:28,color:T.text,letterSpacing:'-0.02em'}}>Body Tracker</h2>
        {lat&&<div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginTop:4}}>Current: <span style={{color:T.purple,fontWeight:700}}>{lat.value}{user.units}</span>{delta!=null&&<span style={{marginLeft:8,color:delta<0?T.green:delta>0?T.red:T.textSub}}>{delta>0?'+':''}{delta}</span>}</div>}
      </div>
      <div style={{display:'flex',gap:8}}>{['weight','measurements'].map(v=>(<button key={v} onClick={()=>setTab(v)} style={{background:tab===v?T.purpleDim:'transparent',border:`1px solid ${tab===v?T.purple:T.border}`,color:tab===v?T.purple:T.textSub,borderRadius:7,padding:'6px 14px',fontFamily:T.sans,fontSize:12,fontWeight:600,cursor:'pointer',transition:'all .15s'}}>{v.charAt(0).toUpperCase()+v.slice(1)}</button>))}</div>
    </div>
    {tab==='weight'&&(<div>
      <div style={{display:'flex',gap:10,marginBottom:16,flexWrap:'wrap'}}>
        <StatPill label="CURRENT" value={lat?`${lat.value}${user.units}`:'—'} color={T.purple}/>
        <StatPill label="CHANGE" value={delta!=null?(delta>0?'+':'')+delta+user.units:'—'} color={delta&&delta<0?T.green:delta&&delta>0?T.red:T.textSub}/>
        <StatPill label="ENTRIES" value={weightEntries.length} color={T.textSub}/>
      </div>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'16px 16px',marginBottom:16}}><div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginBottom:12}}>WEIGHT TREND</div><BodyWChart entries={weightEntries} units={user.units}/></div>
      <div style={{marginBottom:16}}><Btn onClick={()=>setShowW(v=>!v)} color={T.purple}>+ Log Weight</Btn>
        {showW&&(<div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.purple}30`,borderRadius:12,padding:14,marginTop:10,animation:'scaleIn .15s ease'}}>
          <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
            <div style={{flex:'0 0 120px'}}><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>WEIGHT ({user.units})</div><Input value={wv} onChange={e=>setWv(e.target.value)} type="number" placeholder="68.5" autoFocus style={{fontFamily:T.mono,fontSize:18}}/></div>
            <div style={{flex:'1 1 160px'}}><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>NOTE</div><Input value={wn} onChange={e=>setWn(e.target.value)} placeholder="Morning, fasted..."/></div>
          </div>
          <div style={{display:'flex',gap:8,marginTop:10}}><Btn onClick={addW} variant="solid" color={T.purple}>Log</Btn><Btn onClick={()=>setShowW(false)} color={T.textSub}>Cancel</Btn></div>
        </div>)}
      </div>
      <SectionHead right={<Badge label={`${weightEntries.length}`} color={T.purple}/>}>ENTRIES</SectionHead>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,overflow:'hidden'}}>
        {[...weightEntries].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,8).map((e,i,arr)=>(<div key={e.id} className="row-hover" style={{display:'flex',alignItems:'center',gap:12,padding:'9px 16px',borderBottom:i<arr.length-1?`1px solid ${T.border}`:undefined,transition:'background .1s'}}>
          <span style={{fontFamily:T.mono,fontSize:10,color:T.textDim,minWidth:68}}>{e.date}</span>
          <span style={{fontFamily:T.mono,fontWeight:700,fontSize:16,color:T.purple,flex:1}}>{e.value}<span style={{fontSize:11}}> {user.units}</span></span>
          {e.note&&<span style={{fontFamily:T.sans,fontSize:11,color:T.textSub,fontStyle:'italic'}}>{e.note}</span>}
        </div>))}
      </div>
    </div>)}
    {tab==='measurements'&&(<div>
      {sM[0]&&(<div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'14px 16px',marginBottom:16}}>
        <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.12em',marginBottom:10}}>LATEST · {sM[0].date}</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(86px,1fr))',gap:7}}>
          {MEASURE_FIELDS.map(f=>{const v=sM[0][f.key],pv=sM[1]?.[f.key],d=v&&pv?Math.round((v-pv)*10)/10:null;return v?(<div key={f.key} style={{background:'rgba(255,255,255,0.04)',borderRadius:7,padding:'8px 10px',textAlign:'center',border:`1px solid ${T.border}`}}>
            <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,letterSpacing:'0.1em',marginBottom:3}}>{f.label.toUpperCase()}</div>
            <div style={{fontFamily:T.mono,fontWeight:700,fontSize:15,color:T.purple}}>{v}<span style={{fontSize:10}}>cm</span></div>
            {d!=null&&<div style={{fontFamily:T.mono,fontSize:10,color:d<0?T.green:d>0?T.red:T.textDim,marginTop:2}}>{d>0?'+':''}{d}</div>}
          </div>):null;})}
        </div>
      </div>)}
      <Btn onClick={()=>setShowM(v=>!v)} color={T.purple}>+ Log Measurements</Btn>
      {showM&&(<div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.purple}30`,borderRadius:12,padding:14,marginTop:10,animation:'scaleIn .15s ease'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(100px,1fr))',gap:8,marginBottom:10}}>
          {MEASURE_FIELDS.map(f=>(<div key={f.key}><div style={{fontFamily:T.mono,fontSize:10,color:T.textDim,letterSpacing:'0.1em',marginBottom:4}}>{f.label.toUpperCase()}</div><Input value={mf[f.key]} onChange={e=>setMf(p=>({...p,[f.key]:e.target.value}))} type="number" placeholder="cm" style={{fontFamily:T.mono}}/></div>))}
        </div>
        <div style={{marginBottom:10}}><Input value={mn} onChange={e=>setMn(e.target.value)} placeholder="Note..."/></div>
        <div style={{display:'flex',gap:8}}><Btn onClick={addM} variant="solid" color={T.purple}>Save</Btn><Btn onClick={()=>setShowM(false)} color={T.textSub}>Cancel</Btn></div>
      </div>)}
    </div>)}
  </div>);
}

// ─── SETTINGS PAGE ────────────────────────────────────────────────────────────
function SettingsPage({data,onUpdate}){
  const{modules,user}=data;const[name,setName]=useState(user.name);
  const toggle=id=>onUpdate({modules:{...modules,[id]:!modules[id]}});

  const exportCSV=()=>{
    const lines=['date,habit,state'];
    Object.entries(data.cells).sort().forEach(([dk,row])=>{
      Object.entries(row).forEach(([hid,st])=>{
        const h=data.habits.find(x=>x.id===hid);
        lines.push(`${dk},"${h?.title||hid}",${st||'empty'}`);
      });
    });
    lines.push('');lines.push('date,weight,note');
    data.weightEntries.sort((a,b)=>a.date.localeCompare(b.date)).forEach(e=>lines.push(`${e.date},${e.value},"${e.note||''}"`));
    lines.push('');lines.push('date,session,volume_kg_rep');
    data.workoutSessions.sort((a,b)=>a.date.localeCompare(b.date)).forEach(s=>{const v=s.exercises.reduce((t,e)=>t+e.sets.reduce((tt,st)=>tt+st.reps*st.weight,0),0);lines.push(`${s.date},"${s.name}",${Math.round(v)}`);});
    const b=new Blob([lines.join('\n')],{type:'text/csv'});const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download='r2d2_export.csv';a.click();
  };

  return(<div className="fade-up" style={{padding:'28px 24px 56px',maxWidth:680}}>
    <div style={{marginBottom:24}}><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.12em',marginBottom:5}}>CONFIGURATION</div><h2 style={{fontFamily:T.sans,fontWeight:800,fontSize:28,color:T.text,letterSpacing:'-0.02em'}}>Settings</h2></div>
    <section style={{marginBottom:26}}>
      <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.12em',marginBottom:12,paddingBottom:8,borderBottom:`1px solid ${T.border}`,display:'flex',justifyContent:'space-between'}}><span>MODULES</span><span style={{color:T.textDim}}>{Object.values(modules).filter(Boolean).length}/{MODS.length}</span></div>
      <div style={{display:'flex',flexDirection:'column',gap:7}}>
        {MODS.map(m=>{const on=modules[m.id];return(<div key={m.id} onClick={()=>toggle(m.id)} className="mod-card" style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${on?m.color+'35':T.border}`,borderRadius:10,padding:'11px 14px',display:'flex',alignItems:'center',gap:12,cursor:'pointer',transition:'all .18s ease'}}>
          <span style={{fontSize:15,color:on?m.color:T.textDim,transition:'color .2s'}}>{m.sym}</span>
          <div style={{flex:1}}><div style={{fontFamily:T.sans,fontWeight:600,fontSize:13,color:on?T.text:T.textSub}}>{m.label}</div><div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,marginTop:1}}>{m.desc}</div></div>
          <div style={{width:38,height:20,background:on?m.color:T.border,borderRadius:12,position:'relative',transition:'background .2s',flexShrink:0,boxShadow:on?`0 0 7px ${m.color}40`:undefined}}>
            <div style={{width:14,height:14,background:'white',borderRadius:'50%',position:'absolute',top:3,left:on?21:3,transition:'left .2s ease',boxShadow:'0 1px 2px rgba(0,0,0,0.5)'}}/>
          </div>
        </div>);})}
      </div>
    </section>
    <section style={{marginBottom:26}}>
      <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.12em',marginBottom:12,paddingBottom:8,borderBottom:`1px solid ${T.border}`}}>PREFERENCES</div>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:14,display:'flex',flexDirection:'column',gap:12}}>
        <div><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>DISPLAY NAME</div><div style={{display:'flex',gap:8}}><Input value={name} onChange={e=>setName(e.target.value)} style={{flex:1}}/><Btn onClick={()=>onUpdate({user:{...user,name}})} variant="solid">Save</Btn></div></div>
        <div><div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>WEIGHT UNITS</div><div style={{display:'flex',gap:8}}>{['kg','lb'].map(u=>(<button key={u} onClick={()=>onUpdate({user:{...user,units:u}})} style={{background:user.units===u?T.amber:'transparent',border:`1px solid ${user.units===u?T.amber:T.border}`,color:user.units===u?T.bg:T.textSub,borderRadius:7,padding:'6px 20px',fontFamily:T.mono,fontSize:12,fontWeight:700,cursor:'pointer',transition:'all .15s'}}>{u}</button>))}</div></div>
      </div>
    </section>
    <section>
      <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.12em',marginBottom:12,paddingBottom:8,borderBottom:`1px solid ${T.border}`}}>EXPORT & DATA</div>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:14,display:'flex',gap:8,flexWrap:'wrap'}}>
        <button onClick={exportCSV} style={{background:T.greenDim,border:`1px solid ${T.green}40`,color:T.green,borderRadius:7,padding:'8px 16px',fontFamily:T.sans,fontSize:13,fontWeight:600,cursor:'pointer'}}>↓ Full CSV Export</button>
        <button onClick={()=>{const b=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download='r2d2_l4_backup.json';a.click();}} style={{background:'transparent',border:`1px solid ${T.border}`,color:T.textSub,borderRadius:7,padding:'8px 14px',fontFamily:T.sans,fontSize:13,cursor:'pointer'}}>↓ Backup JSON</button>
        <button onClick={()=>{if(confirm('Reset ALL data? This cannot be undone.')){localStorage.removeItem('r2d2_v1');window.location.reload();}}} style={{background:T.redDim,border:`1px solid ${T.red}40`,color:T.red,borderRadius:7,padding:'8px 14px',fontFamily:T.sans,fontSize:13,cursor:'pointer'}}>Reset Data</button>
      </div>
      <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,marginTop:10,lineHeight:1.6}}>
        CSV export includes: habits (date/habit/state), weight log, workout sessions with volume totals.
      </div>
    </section>
    <section style={{marginBottom:26}}>
      <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.12em',marginBottom:12,paddingBottom:8,borderBottom:`1px solid ${T.border}`}}>THEME & DISPLAY</div>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:14,display:'flex',flexDirection:'column',gap:10}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div><div style={{fontFamily:T.sans,fontWeight:600,fontSize:13,color:T.text}}>Light Mode</div><div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,marginTop:1}}>Inverts the dark terminal aesthetic</div></div>
          <button onClick={()=>{const cur=localStorage.getItem('lt_theme')==='light';localStorage.setItem('lt_theme',cur?'dark':'light');document.body.style.filter=cur?'':'invert(1) hue-rotate(180deg)';}} style={{background:'transparent',border:`1px solid ${T.border}`,borderRadius:8,padding:'6px 14px',cursor:'pointer',fontFamily:T.mono,fontSize:11,color:T.textSub}}>Toggle ☀/🌙</button>
        </div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div><div style={{fontFamily:T.sans,fontWeight:600,fontSize:13,color:T.text}}>Print Report</div><div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,marginTop:1}}>Print current page as PDF</div></div>
          <button onClick={()=>window.print()} style={{background:'transparent',border:`1px solid ${T.border}`,borderRadius:8,padding:'6px 14px',cursor:'pointer',fontFamily:T.mono,fontSize:11,color:T.textSub}}>🖨 Print / PDF</button>
        </div>
      </div>
    </section>
    <section style={{marginBottom:26}}>
      <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.12em',marginBottom:12,paddingBottom:8,borderBottom:`1px solid ${T.border}`}}>IMPORT & NOTIFICATIONS</div>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:14,display:'flex',flexDirection:'column',gap:12}}>
        <div>
          <div style={{fontFamily:T.sans,fontWeight:600,fontSize:13,color:T.text,marginBottom:4}}>Import JSON Backup</div>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,marginBottom:8}}>Restore from a previously exported r2d2 backup JSON</div>
          <input type="file" accept=".json" onChange={e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{try{const d=JSON.parse(ev.target.result);if(d.habits&&d.cells){onUpdate(d);alert('Backup restored!');}}catch{alert('Invalid JSON file');}};r.readAsText(f);}} style={{fontFamily:T.mono,fontSize:11,color:T.textSub}}/>
        </div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',paddingTop:8,borderTop:`1px solid ${T.border}`}}>
          <div><div style={{fontFamily:T.sans,fontWeight:600,fontSize:13,color:T.text}}>Browser Notifications</div><div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,marginTop:1}}>Enable to allow habit reminders</div></div>
          <button onClick={()=>{if('Notification' in window){Notification.requestPermission().then(p=>alert(p==='granted'?'Notifications enabled! ✓':'Permission denied.'));}else{alert('Notifications not supported in this browser.');}}} style={{background:'transparent',border:`1px solid ${T.border}`,borderRadius:8,padding:'6px 14px',cursor:'pointer',fontFamily:T.mono,fontSize:11,color:T.textSub}}>🔔 Enable</button>
        </div>
      </div>
    </section>
  </div>);
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({data,onAction,setPage}){
  const{habits,cells,modules,weightEntries,workoutSessions,acSubjects,acCols,acCells,goals,scCells,disCells}=data;
  const today=nowKey(),days7=last7(),active=habits.filter(h=>h.enabled),ids=active.map(h=>h.id);
  const todayScore=useMemo(()=>dayScore(cells,ids,today)??0,[cells,ids,today]);
  const weekScores=useMemo(()=>days7.map(d=>dayScore(cells,ids,d)),[cells,ids,days7]);
  const avgScore=useMemo(()=>{const v=weekScores.filter(x=>x!=null);return v.length?Math.round(v.reduce((a,b)=>a+b)/v.length):0;},[weekScores]);
  const topStreaks=useMemo(()=>active.map(h=>({...h,streak:streak(cells,h.id)})).sort((a,b)=>b.streak-a.streak).slice(0,3),[active,cells]);
  const an=useMemo(()=>runAnalytics(data),[data]);
  const topPattern=an.patterns[0];
  const scoreColor=todayScore>=80?T.green:todayScore>=55?T.amber:T.red;const scoreShadow=`0 0 24px ${scoreColor}40`;
  const latW=[...weightEntries].sort((a,b)=>b.date.localeCompare(a.date))[0];
  const lastWO=[...workoutSessions].sort((a,b)=>b.date.localeCompare(a.date))[0];
  const lastWOVol=lastWO?lastWO.exercises.reduce((s,e)=>s+e.sets.reduce((ss,st)=>ss+st.reps*st.weight,0),0):0;
  const acWeekPct=useMemo(()=>{if(!acSubjects.length||!acCols.length)return null;let d=0,t=0;acSubjects.forEach(s=>acCols.forEach(c=>{const v=acCells[`${s.id}__${c.id}__Studied`];if(v!=null){t++;if(v==='done')d++;}}));return t?Math.round(d/t*100):0;},[acSubjects,acCols,acCells]);
  // Goals progress
  const activeGoals=goals.filter(g=>g.current<g.target);
  const topGoal=activeGoals[0];
  // Discipline streak (no-fap)
  const nofapStr=Array.from({length:28},(_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return dateKey(d);}).findIndex(dk=>disCells[dk]?.['di_noporn']!=='done');
  const cleanDays=nofapStr===-1?28:nofapStr;
  return(
    <div className="fade-up" style={{padding:'32px 28px 64px',maxWidth:1100}}>

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div style={{marginBottom:36}}>
        <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim,letterSpacing:'0.16em',marginBottom:10,display:'flex',alignItems:'center',gap:8}}>
          <span style={{display:'inline-block',width:5,height:5,borderRadius:'50%',background:T.amber,boxShadow:`0 0 8px ${T.amber}`}}/>
          {new Date().toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'}).toUpperCase()}
        </div>
        <h1 style={{fontFamily:T.sans,fontWeight:700,fontSize:42,color:T.text,lineHeight:1,letterSpacing:'-0.035em',marginBottom:12}}>
          Good {new Date().getHours()<12?'morning':new Date().getHours()<17?'afternoon':'evening'},{' '}
          <span style={{background:'linear-gradient(135deg,#f59e0b 0%,#fb923c 60%,#fbbf24 100%)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>{data.user.name||'operator'}.</span>
        </h1>
        <div style={{display:'flex',gap:10,flexWrap:'wrap',alignItems:'center'}}>
          {[
            {label:active.length+' habits',color:T.textSub},
            latW&&{label:latW.value+data.user.units,color:T.purple},
            lastWO&&{label:lastWO.name,color:T.amber},
            an.topIdentity&&{label:an.topIdentity.label+' '+an.topIdentity.score+'%',color:an.topIdentity.color,badge:true},
          ].filter(Boolean).map((item,i)=>(
            item.badge
              ? <span key={i} style={{display:'inline-flex',alignItems:'center',gap:4,background:`${item.color}18`,border:`1px solid ${item.color}40`,borderRadius:20,padding:'3px 12px',fontFamily:T.mono,fontSize:10,color:item.color,letterSpacing:'0.06em'}}>{item.label}</span>
              : <span key={i} style={{fontFamily:T.mono,fontSize:11,color:item.color}}>{i>0?'· ':''}{item.label}</span>
          ))}
        </div>
      </div>

      {/* ── Metric Row ──────────────────────────────────────────────────── */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:12,marginBottom:14}}>

        {/* Today Score */}
        <div className="card-hover" style={{background:`linear-gradient(145deg,${scoreColor}12,${scoreColor}05)`,border:`1px solid ${scoreColor}35`,borderRadius:16,padding:'20px 22px',position:'relative',overflow:'hidden',boxShadow:`0 4px 20px ${scoreColor}15`}}>
          <div style={{position:'absolute',top:-20,right:-20,opacity:0.06}}>
            <svg width="100" height="100" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="44" fill="none" stroke={scoreColor} strokeWidth="12"/>
            </svg>
          </div>
          <div style={{fontFamily:T.mono,fontSize:9,color:scoreColor,letterSpacing:'0.14em',marginBottom:10,opacity:0.8}}>TODAY'S SCORE</div>
          <div style={{display:'flex',alignItems:'flex-end',gap:10}}>
            <div style={{position:'relative',flexShrink:0}}>
              <Ring pct={todayScore} r={28} stroke={3} color={scoreColor}/>
              <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center'}}>
                <span style={{fontFamily:T.mono,fontWeight:700,fontSize:13,color:scoreColor}}>{todayScore}</span>
              </div>
            </div>
            <div>
              <div style={{fontFamily:T.mono,fontWeight:700,fontSize:34,color:scoreColor,lineHeight:1,letterSpacing:'-0.03em'}}>{todayScore}<span style={{fontSize:16}}>%</span></div>
              <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginTop:4}}>7d avg <span style={{color:T.amber,fontWeight:600}}>{avgScore}%</span></div>
            </div>
          </div>
        </div>

        {/* Streaks */}
        <div className="card-hover" style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:16,padding:'20px 22px',boxShadow:T.shadowSm}}>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,letterSpacing:'0.14em',marginBottom:12}}>TOP STREAKS 🔥</div>
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            {topStreaks.map((h,i)=>{
              const sc=h.streak>=7?T.green:h.streak>=3?T.amber:T.textSub;
              const w=Math.min(100,h.streak/14*100);
              return(<div key={h.id} style={{display:'flex',alignItems:'center',gap:10}}>
                <span style={{fontFamily:T.mono,fontSize:9,color:T.textDim,width:12,textAlign:'right',flexShrink:0}}>{i+1}</span>
                <div style={{flex:1,overflow:'hidden'}}>
                  <div style={{fontFamily:T.sans,fontSize:12,fontWeight:500,color:T.text,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',marginBottom:3}}>{h.title}</div>
                  <div style={{height:2,background:'rgba(255,255,255,0.05)',borderRadius:1,overflow:'hidden'}}>
                    <div style={{width:`${w}%`,height:'100%',background:`linear-gradient(90deg,${sc},${sc}aa)`,borderRadius:1,transition:'width .6s ease'}}/>
                  </div>
                </div>
                <span style={{fontFamily:T.mono,fontWeight:700,fontSize:14,color:sc,flexShrink:0,minWidth:32,textAlign:'right'}}>{h.streak}<span style={{fontSize:9,opacity:0.7}}>d</span></span>
              </div>);
            })}
          </div>
        </div>

        {/* 7-Day Trend */}
        <div className="card-hover" style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:16,padding:'20px 22px',boxShadow:T.shadowSm}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
            <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,letterSpacing:'0.14em'}}>7-DAY TREND</div>
            <div style={{fontFamily:T.mono,fontSize:10,color:T.amber,fontWeight:600}}>{avgScore}% avg</div>
          </div>
          <div style={{display:'flex',alignItems:'flex-end',gap:3,height:56}}>
            {days7.map((d,i)=>{
              const s=weekScores[i],isT=d===today;
              const col=s==null?T.border:s>=80?T.green:s>=55?T.amber:T.red;
              const bH=s==null?3:Math.max(5,s*.5);
              return(<div key={d} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'flex-end',gap:3,height:'100%'}}>
                {s!=null&&<div style={{fontFamily:T.mono,fontSize:9,color:isT?T.amber:T.textDim,lineHeight:1}}>{s}</div>}
                <div style={{width:'100%',height:`${bH}px`,background:isT?`linear-gradient(180deg,${col},${col}88)`:col,borderRadius:'3px 3px 2px 2px',opacity:s==null?.15:1,boxShadow:isT&&s?`0 0 10px ${col}60`:undefined,transition:'height .4s ease'}}/>
                <div style={{fontFamily:T.mono,fontSize:9,color:isT?T.amber:T.textDim,lineHeight:1}}>{dayLabel(d)}</div>
              </div>);
            })}
          </div>
        </div>

        {/* AI pattern / Insight */}
        {topPattern?(
          <div className="card-hover" style={{background:`linear-gradient(145deg,${topPattern.color}10,${topPattern.color}04)`,border:`1px solid ${topPattern.color}30`,borderRadius:16,padding:'20px 22px',boxShadow:T.shadowSm}}>
            <div style={{display:'flex',alignItems:'center',gap:7,marginBottom:10}}>
              <span style={{fontSize:16}}>{topPattern.icon}</span>
              <div style={{fontFamily:T.mono,fontSize:9,color:topPattern.color,letterSpacing:'0.12em',opacity:0.9}}>{topPattern.type.toUpperCase()}</div>
            </div>
            <div style={{fontFamily:T.sans,fontWeight:600,fontSize:13,color:T.text,marginBottom:6,lineHeight:1.4}}>{topPattern.title}</div>
            <div style={{fontFamily:T.sans,fontSize:11.5,color:T.textSub,lineHeight:1.6}}>{topPattern.body.slice(0,80)}…</div>
          </div>
        ):(
          <div className="card-hover" style={{background:`linear-gradient(145deg,${T.red}10,${T.red}04)`,border:`1px solid ${T.red}25`,borderRadius:16,padding:'20px 22px',boxShadow:T.shadowSm}}>
            <div style={{fontFamily:T.mono,fontSize:9,color:T.red,letterSpacing:'0.14em',marginBottom:10}}>⚠ WEAK SPOT</div>
            <div style={{fontFamily:T.sans,fontWeight:600,fontSize:13,color:T.text,marginBottom:4}}>{an.worst3[0]?.title||'—'}</div>
            <div style={{fontFamily:T.mono,fontSize:11,color:T.textSub}}>{an.worst3[0]?.pct28??'—'}% over 28d</div>
          </div>
        )}
      </div>

      {/* ── Second row: stats mini cards ─────────────────────────────── */}
      <div style={{display:'flex',gap:10,marginBottom:14,flexWrap:'wrap'}}>
        {[
          acWeekPct!=null&&{label:'STUDY',value:acWeekPct+'%',color:T.cyan,icon:'⬢'},
          cleanDays>0&&{label:'NO FAP',value:cleanDays+'d',color:cleanDays>=7?T.green:T.red,icon:'🔒'},
          latW&&{label:'WEIGHT',value:latW.value+data.user.units,color:T.purple,icon:'○'},
          lastWO&&{label:'LAST SESSION',value:lastWO.name,color:T.amber,icon:'◆'},
          an.consistencyPct!=null&&{label:'28D CONSISTENCY',value:an.consistencyPct+'%',color:T.blue,icon:'∿'},
        ].filter(Boolean).map((s,i)=>(
          <div key={i} className="card-hover" style={{background:`linear-gradient(145deg,${s.color}10,${s.color}04)`,border:`1px solid ${s.color}25`,borderRadius:12,padding:'12px 16px',flex:1,minWidth:110}}>
            <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:5}}>
              <span style={{fontSize:11,color:s.color}}>{s.icon}</span>
              <div style={{fontFamily:T.mono,fontSize:10,color:s.color,letterSpacing:'0.12em',opacity:0.8}}>{s.label}</div>
            </div>
            <div style={{fontFamily:T.mono,fontWeight:700,fontSize:18,color:s.color,letterSpacing:'-0.02em',lineHeight:1,textShadow:`0 0 16px ${s.color}50`}}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* ── Goals preview ────────────────────────────────────────────── */}
      {activeGoals.length>0&&(
        <div className="card-hover" style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:16,padding:'20px 22px',marginBottom:14,boxShadow:T.shadowSm}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
            <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,letterSpacing:'0.14em'}}>ACTIVE GOALS — {activeGoals.length}</div>
            <button onClick={()=>setPage('goals')} style={{background:'transparent',border:'none',color:T.orange,cursor:'pointer',fontFamily:T.mono,fontSize:10,letterSpacing:'0.06em',padding:0,transition:'opacity .15s'}} onMouseOver={e=>e.currentTarget.style.opacity='0.7'} onMouseOut={e=>e.currentTarget.style.opacity='1'}>VIEW ALL →</button>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:10}}>
            {activeGoals.slice(0,3).map(g=>{
              const pct=g.target>0?Math.round(g.current/g.target*100):0;
              return(<div key={g.id} style={{background:'rgba(255,255,255,0.025)',borderRadius:10,padding:'12px 14px',borderLeft:`3px solid ${g.color}`,position:'relative',overflow:'hidden'}}>
                <div style={{position:'absolute',inset:0,background:`linear-gradient(135deg,${g.color}06,transparent)`,pointerEvents:'none'}}/>
                <div style={{fontFamily:T.sans,fontSize:12.5,fontWeight:600,color:T.text,marginBottom:8,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{g.title}</div>
                <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:5}}>
                  <div style={{flex:1,height:4,background:'rgba(255,255,255,0.07)',borderRadius:2,overflow:'hidden'}}>
                    <div className="goal-bar" style={{width:`${pct}%`,height:'100%',background:`linear-gradient(90deg,${g.color},${g.color}bb)`,borderRadius:2,boxShadow:`0 0 8px ${g.color}50`}}/>
                  </div>
                  <span style={{fontFamily:T.mono,fontWeight:700,fontSize:12,color:g.color,flexShrink:0}}>{pct}%</span>
                </div>
                <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim}}>{g.current} / {g.target} {g.unit}</div>
              </div>);
            })}
          </div>
        </div>
      )}

      {/* ── Quick Actions ─────────────────────────────────────────────── */}
      <div style={{marginBottom:20}}>
        <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,letterSpacing:'0.14em',marginBottom:10}}>QUICK ACTIONS</div>
        <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
          {[
            {label:'+ Log Workout',act:'workout',   c:T.amber},
            {label:'+ Log Weight', act:'weight',    c:T.purple},
            {label:'+ Add Habit',  act:'addHabit',  c:T.green},
            {label:'✓ Tick Today', act:'tickToday', c:T.cyan},
            {label:'+ Add Subject',act:'addSubject',c:T.orange},
          ].map(b=>(
            <button key={b.act} onClick={()=>onAction(b.act)} className="qa-btn"
              style={{background:`${b.c}0e`,border:`1px solid ${b.c}45`,color:b.c,borderRadius:10,padding:'9px 16px',fontFamily:T.sans,fontSize:12.5,fontWeight:600,cursor:'pointer',transition:'all .18s ease',letterSpacing:'-0.01em'}}>
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Modules grid ─────────────────────────────────────────────── */}
      <div>
        <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,letterSpacing:'0.14em',marginBottom:12}}>MODULES — {Object.values(data.modules).filter(Boolean).length} ACTIVE</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(148px,1fr))',gap:8}}>
          {MODS.filter((m,i,a)=>a.findIndex(x=>x.id===m.id)===i).map(m=>{
            const on=data.modules[m.id];
            return(<div key={m.id} className="mod-card" style={{background:on?`linear-gradient(145deg,${m.color}0f,${m.color}05)`:'rgba(255,255,255,0.02)',border:`1px solid ${on?m.color+'35':T.border}`,borderRadius:12,padding:'12px 14px',opacity:on?1:0.4,cursor:'default',boxShadow:on?`0 2px 12px ${m.color}15`:undefined}}>
              <div style={{display:'flex',alignItems:'center',gap:7,marginBottom:5}}>
                <span style={{fontSize:13,color:on?m.color:T.textDim,filter:on?`drop-shadow(0 0 5px ${m.color}80)`:undefined}}>{m.sym}</span>
                <span style={{fontFamily:T.sans,fontSize:12,fontWeight:600,color:on?T.text:T.textSub,flex:1,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{m.label}</span>
              </div>
              <div style={{fontFamily:T.mono,fontSize:8.5,color:T.textDim,lineHeight:1.5,marginBottom:5}}>{m.desc}</div>
              <div style={{display:'inline-flex',alignItems:'center',gap:4,background:on?`${m.color}18`:'rgba(255,255,255,0.04)',borderRadius:4,padding:'2px 7px'}}>
                <div style={{width:4,height:4,borderRadius:'50%',background:on?m.color:'rgba(255,255,255,0.2)',boxShadow:on?`0 0 5px ${m.color}`:undefined}}/>
                <span style={{fontFamily:T.mono,fontSize:10,color:on?m.color:T.textDim,letterSpacing:'0.06em'}}>{on?'ACTIVE':'OFF'}</span>
              </div>
            </div>);
          })}
        </div>
      </div>
    </div>
  );
}

// ─── MODAL COMPONENTS (must be proper components, not IIFEs) ─────────────────
function AddHabitModal({data,update,onClose}){
  const[n,setN]=useState('');
  const[c,setC]=useState('habits');
  const save=()=>{
    if(!n.trim())return;
    update({habits:[...data.habits,{id:uid(),title:n.trim(),category:c,enabled:true,order:data.habits.length}]});
    onClose();
  };
  return(
    <Modal title="Add Habit" onClose={onClose}>
      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        <div>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>NAME</div>
          <Input value={n} onChange={e=>setN(e.target.value)} onKeyDown={e=>e.key==='Enter'&&save()} placeholder="e.g. Cold Shower, Meditate..." autoFocus/>
        </div>
        <div>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>CATEGORY</div>
          <select value={c} onChange={e=>setC(e.target.value)} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:7,padding:'9px 12px',fontFamily:T.sans,fontSize:13,color:T.text,width:'100%',outline:'none',cursor:'pointer'}}>
            {MODS.map(m=><option key={m.id} value={m.id}>{m.label}</option>)}
          </select>
        </div>
        <Btn onClick={save} variant="solid" style={{marginTop:4}}>Add Habit</Btn>
      </div>
    </Modal>
  );
}

function WeightModal({data,update,onClose}){
  const[v,setV]=useState('');
  const[n,setN]=useState('');
  const save=()=>{
    if(!v)return;
    update({weightEntries:[...data.weightEntries,{id:uid(),date:nowKey(),value:+v,note:n,timestamp:Date.now()}]});
    onClose();
  };
  return(
    <Modal title="Log Weight" color={T.purple} onClose={onClose}>
      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        <div>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>WEIGHT ({data.user.units})</div>
          <Input value={v} onChange={e=>setV(e.target.value)} type="number" placeholder="68.5" autoFocus style={{fontFamily:T.mono,fontSize:22}}/>
        </div>
        <div>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>NOTE (optional)</div>
          <Input value={n} onChange={e=>setN(e.target.value)} placeholder="Morning, fasted, post-workout..."/>
        </div>
        <Btn onClick={save} variant="solid" color={T.purple} style={{marginTop:4}}>Log Weight</Btn>
      </div>
    </Modal>
  );
}

// ─── APP ROOT ────────────────────────────────────────────────────────────────

// ══════════════════════════════════════════════════════════════════════════════
// LAYER 5 — NUTRITION TRACKER + AI COACH
// ══════════════════════════════════════════════════════════════════════════════

// ─── NUTRITION + SUPPLEMENTS (COMBINED FUEL PAGE) ───────────────────────────
const FOOD_DB=[
  // Protein sources
  {n:'Chicken Breast (100g)',cal:165,p:31,c:0,f:3.6,fib:0},
  {n:'Egg (1 whole)',cal:78,p:6,c:0.6,f:5,fib:0},
  {n:'Whey Protein (30g scoop)',cal:120,p:24,c:3,f:2,fib:0},
  {n:'Tuna, canned (100g)',cal:116,p:26,c:0,f:1,fib:0},
  {n:'Cottage Cheese (100g)',cal:98,p:11,c:3.4,f:4.3,fib:0},
  {n:'Greek Yogurt (170g)',cal:100,p:17,c:6,f:0.7,fib:0},
  {n:'Beef, lean (100g)',cal:217,p:26,c:0,f:12,fib:0},
  {n:'Salmon (100g)',cal:208,p:20,c:0,f:13,fib:0},
  {n:'Tofu (100g)',cal:76,p:8,c:2,f:4.2,fib:0.3},
  // Carbs
  {n:'White Rice, cooked (100g)',cal:130,p:2.7,c:28,f:0.3,fib:0.4},
  {n:'Oatmeal, cooked (240ml)',cal:166,p:5.9,c:28,f:3.6,fib:4},
  {n:'Banana (1 medium)',cal:105,p:1.3,c:27,f:0.4,fib:3.1},
  {n:'Sweet Potato (100g)',cal:86,p:1.6,c:20,f:0.1,fib:3},
  {n:'Bread, whole wheat (1 slice)',cal:79,p:3.6,c:13.8,f:1.1,fib:1.9},
  {n:'Pasta, cooked (100g)',cal:158,p:5.8,c:31,f:0.9,fib:1.8},
  {n:'Apple (1 medium)',cal:95,p:0.5,c:25,f:0.3,fib:4.4},
  // Fats
  {n:'Peanut Butter (2 tbsp)',cal:188,p:8,c:6,f:16,fib:1.9},
  {n:'Avocado (half)',cal:120,p:1.5,c:6,f:11,fib:5},
  {n:'Almonds (28g)',cal:164,p:6,c:6,f:14,fib:3.5},
  {n:'Olive Oil (1 tbsp)',cal:119,p:0,c:0,f:13.5,fib:0},
  // Polish / common
  {n:'Pierogi (3 pcs)',cal:180,p:5,c:30,f:4.5,fib:1.2},
  {n:'Bread roll (1)',cal:145,p:4.5,c:28,f:1.5,fib:1.3},
  {n:'Milk, 2% (240ml)',cal:122,p:8.1,c:11.7,f:4.8,fib:0},
  {n:'Coffee, black (240ml)',cal:5,p:0.3,c:0,f:0,fib:0},
  {n:'Protein bar (avg)',cal:220,p:20,c:25,f:6,fib:3},
  {n:'Banana milkshake (400ml)',cal:280,p:9,c:48,f:6,fib:2},
];
const TIMING_LABELS={morning:'🌅 Morning',prework:'💪 Pre-Workout',postwork:'🏁 Post-Workout',night:'🌙 Night'};
const TIMING_ORDER=['morning','prework','postwork','night'];
const SCHED_HOURS=Array.from({length:13},(_,i)=>i+7);
const SCHED_DAYS=['Mon','Tue','Wed','Thu','Fri'];
const SCHED_COLORS=['#f59e0b','#00d4ff','#00ff88','#a78bfa','#fb923c','#f472b6','#34d399','#60a5fa'];
const SUPPS_DEFAULT=[
  {id:'sd_creatine',name:'Creatine',dose:'5g',timing:'morning',color:'#00d4ff'},
  {id:'sd_protein',name:'Whey Protein',dose:'30g',timing:'postwork',color:'#f59e0b'},
  {id:'sd_vitd',name:'Vitamin D3',dose:'2000IU',timing:'morning',color:'#fbbf24'},
  {id:'sd_omega',name:'Omega-3',dose:'1g',timing:'morning',color:'#60a5fa'},
  {id:'sd_magnes',name:'Magnesium',dose:'400mg',timing:'night',color:'#a78bfa'},
  {id:'sd_zinc',name:'Zinc',dose:'10mg',timing:'morning',color:'#34d399'},
];

function NutritionPage({data,onUpdate}){
  const foodLog=data.foodLog||{};
  const supps=data.supplements||SUPPS_DEFAULT;
  const suppCells=data.suppCells||{};
  const [tab,setTab]=useState('food');
  const [selDate,setSelDate]=useState(dateKey());
  const [query,setQuery]=useState('');
  const [showCustom,setShowCustom]=useState(false);
  const [custom,setCustom]=useState({name:'',cal:'',p:'',c:'',f:''});

  const days7=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return dateKey(d);});
  const todayEntries=foodLog[selDate]||[];
  const totals=todayEntries.reduce((acc,e)=>({cal:acc.cal+e.cal,p:acc.p+e.p,c:acc.c+e.c,f:acc.f+e.f}),{cal:0,p:0,c:0,f:0});

  const GOALS_MACROS={cal:2500,p:130,c:250,f:70};

  const addFood=(food,grams=100)=>{
    const scale=grams/100;
    const entry={id:uid(),name:food.n+(grams!==100?` (${grams}g)`:' (100g)'),cal:Math.round(food.cal*scale),p:Math.round(food.p*scale*10)/10,c:Math.round(food.c*scale*10)/10,f:Math.round(food.f*scale*10)/10};
    onUpdate({foodLog:{...foodLog,[selDate]:[...todayEntries,entry]}});
    setQuery('');
  };
  const addCustom=()=>{
    if(!custom.name||!custom.cal)return;
    const entry={id:uid(),name:custom.name,cal:+custom.cal,p:+custom.p||0,c:+custom.c||0,f:+custom.f||0};
    onUpdate({foodLog:{...foodLog,[selDate]:[...todayEntries,entry]}});
    setCustom({name:'',cal:'',p:'',c:'',f:''});setShowCustom(false);
  };
  const removeEntry=(eid)=>onUpdate({foodLog:{...foodLog,[selDate]:todayEntries.filter(e=>e.id!==eid)}});

  const filtered=query.trim()
    ?FOOD_DB.filter(f=>f.n.toLowerCase().includes(query.toLowerCase())).slice(0,6)
    :[];

  const MacroBar=({label,val,goal,color})=>{
    const pct=Math.min(100,Math.round(val/goal*100));
    return(<div>
      <div style={{display:'flex',justifyContent:'space-between',marginBottom:4}}>
        <span style={{fontFamily:T.mono,fontSize:10,color:T.textSub}}>{label}</span>
        <span style={{fontFamily:T.mono,fontSize:10,color}}>{Math.round(val)}<span style={{color:T.textDim}}>/{goal}</span></span>
      </div>
      <div style={{height:6,background:'rgba(255,255,255,0.07)',borderRadius:3,overflow:'hidden'}}>
        <div style={{width:`${pct}%`,height:'100%',background:`linear-gradient(90deg,${color},${color}cc)`,borderRadius:3,boxShadow:`0 0 8px ${color}50`,transition:'width .4s ease'}}/>
      </div>
    </div>);
  };

  const toggleSupp=(sId,dk)=>{
    const k=`${dk}__${sId}`;const cur=suppCells[k]||null;
    const next=cur==='done'?null:'done';
    onUpdate({suppCells:{...suppCells,[k]:next}});
  };
  const addSupp=()=>{
    const name=prompt('Supplement name:');if(!name)return;
    const dose=prompt('Dose (e.g. 5g):','—')||'—';
    const timing=prompt('Timing (morning/prework/postwork/night):','morning')||'morning';
    onUpdate({supplements:[...supps,{id:uid(),name,dose,timing,color:SCHED_COLORS[supps.length%SCHED_COLORS.length]}]});
  };

  return(
    <div style={{padding:'32px 28px 64px',maxWidth:860,margin:'0 auto'}}>
      <SectionHead icon="◐" title="Fuel" color={T.lime} sub="Food diary + macros + supplement tracking"/>
      <div style={{display:'flex',gap:6,marginBottom:20}}>
        {[['food','🍽 Food Diary'],['supps','⚗ Supplements']].map(([t,l])=>(
          <button key={t} onClick={()=>setTab(t)} style={{background:tab===t?`${T.lime}18`:'transparent',border:`1px solid ${tab===t?T.lime:T.border}`,color:tab===t?T.lime:T.textSub,borderRadius:8,padding:'7px 16px',fontFamily:T.sans,fontSize:13,fontWeight:600,cursor:'pointer',transition:'all .15s'}}>{l}</button>
        ))}
      </div>

      {tab==='food'&&(<>
        {/* Date picker */}
        <div style={{display:'flex',gap:5,marginBottom:16,overflowX:'auto',paddingBottom:4}}>
          {days7.map(dk=>{
            const d=new Date(dk+'T12:00:00');const isSel=dk===selDate;const isT=dk===dateKey();
            const entries=foodLog[dk]||[];const cals=entries.reduce((a,e)=>a+e.cal,0);
            return(<button key={dk} onClick={()=>setSelDate(dk)} style={{background:isSel?`${T.lime}18`:'transparent',border:`1px solid ${isSel?T.lime:T.border}`,borderRadius:8,padding:'6px 10px',cursor:'pointer',flexShrink:0,textAlign:'center',minWidth:54}}>
              <div style={{fontFamily:T.mono,fontSize:9,color:isT?T.amber:T.textDim}}>{isT?'TODAY':['S','M','T','W','T','F','S'][d.getDay()]}</div>
              <div style={{fontFamily:T.mono,fontSize:12,fontWeight:700,color:isSel?T.lime:T.text}}>{d.getDate()}</div>
              <div style={{fontFamily:T.mono,fontSize:9,color:cals>0?T.lime:T.textDim}}>{cals>0?cals+'kcal':'—'}</div>
            </button>);
          })}
        </div>

        {/* Macro summary */}
        <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:14,padding:'18px 20px',marginBottom:16}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14}}>
            <div>
              <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim,letterSpacing:'0.12em',marginBottom:3}}>CALORIES TODAY</div>
              <div style={{fontFamily:T.mono,fontWeight:700,fontSize:32,color:totals.cal>GOALS_MACROS.cal?T.red:T.lime,lineHeight:1}}>{Math.round(totals.cal)}<span style={{fontSize:14,color:T.textSub}}>/{GOALS_MACROS.cal} kcal</span></div>
            </div>
            <div style={{display:'flex',gap:16}}>
              {[['P',totals.p,T.amber],['C',totals.c,T.cyan],['F',totals.f,T.purple]].map(([l,v,c])=>(
                <div key={l} style={{textAlign:'center'}}>
                  <div style={{fontFamily:T.mono,fontWeight:700,fontSize:18,color:c}}>{Math.round(v)}</div>
                  <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim}}>{l} (g)</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            <MacroBar label="Protein" val={totals.p} goal={GOALS_MACROS.p} color={T.amber}/>
            <MacroBar label="Carbs"   val={totals.c} goal={GOALS_MACROS.c} color={T.cyan}/>
            <MacroBar label="Fat"     val={totals.f} goal={GOALS_MACROS.f} color={T.purple}/>
          </div>
        </div>

        {/* Search + Add */}
        <div style={{marginBottom:12}}>
          <div style={{position:'relative',marginBottom:8}}>
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search food database... (e.g. chicken, rice, banana)"
              style={{width:'100%',background:'rgba(255,255,255,0.05)',border:`1px solid ${T.border}`,borderRadius:10,padding:'10px 14px',color:T.text,fontFamily:T.sans,fontSize:13,outline:'none',boxSizing:'border-box'}}/>
          </div>
          {filtered.length>0&&(
            <div style={{background:'rgba(10,11,14,0.97)',border:`1px solid ${T.border}`,borderRadius:10,overflow:'hidden',marginBottom:8}}>
              {filtered.map(f=>(
                <div key={f.n} onClick={()=>addFood(f)} className="row-hover" style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 14px',cursor:'pointer',borderBottom:`1px solid ${T.border}`}}>
                  <div>
                    <div style={{fontFamily:T.sans,fontSize:13,color:T.text}}>{f.n}</div>
                    <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim}}>P:{f.p}g · C:{f.c}g · F:{f.f}g</div>
                  </div>
                  <div style={{fontFamily:T.mono,fontWeight:700,fontSize:14,color:T.lime,flexShrink:0,marginLeft:12}}>{f.cal} kcal</div>
                </div>
              ))}
            </div>
          )}
          <div style={{display:'flex',gap:8}}>
            <Btn onClick={()=>setShowCustom(v=>!v)} color={T.textSub} style={{fontSize:12}}>+ Custom food</Btn>
          </div>
          {showCustom&&(
            <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:10,padding:14,marginTop:8}}>
              <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr',gap:8,marginBottom:8}}>
                {[['Name','name','text'],['kcal','cal','number'],['Protein(g)','p','number'],['Carbs(g)','c','number'],['Fat(g)','f','number']].map(([ph,k,t])=>(
                  <input key={k} value={custom[k]} onChange={e=>setCustom(v=>({...v,[k]:e.target.value}))} placeholder={ph} type={t}
                    style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:7,padding:'7px 10px',color:T.text,fontFamily:T.sans,fontSize:12,outline:'none'}}/>
                ))}
              </div>
              <div style={{display:'flex',gap:8}}><Btn onClick={addCustom} color={T.lime} variant="solid" style={{fontSize:12}}>Add</Btn><Btn onClick={()=>setShowCustom(false)} color={T.textSub} style={{fontSize:12}}>✕</Btn></div>
            </div>
          )}
        </div>

        {/* Today's log */}
        <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,overflow:'hidden'}}>
          <div style={{padding:'12px 16px',borderBottom:`1px solid ${T.border}`,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim,letterSpacing:'0.12em'}}>TODAY'S LOG — {todayEntries.length} items</div>
            {todayEntries.length>0&&<button onClick={()=>onUpdate({foodLog:{...foodLog,[selDate]:[]}})} style={{background:'transparent',border:'none',color:T.textDim,cursor:'pointer',fontFamily:T.mono,fontSize:9}} onMouseOver={e=>e.currentTarget.style.color=T.red} onMouseOut={e=>e.currentTarget.style.color=T.textDim}>Clear all</button>}
          </div>
          {todayEntries.length===0?(
            <div style={{padding:'32px',textAlign:'center',fontFamily:T.sans,fontSize:13,color:T.textDim}}>No food logged yet — search above to add entries</div>
          ):(
            <div>
              {todayEntries.map((e,i)=>(
                <div key={e.id} className="row-hover" style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 16px',borderBottom:i<todayEntries.length-1?`1px solid ${T.border}`:'none'}}>
                  <div style={{flex:1}}>
                    <div style={{fontFamily:T.sans,fontSize:13,color:T.text}}>{e.name}</div>
                    <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim}}>P:{e.p}g · C:{e.c}g · F:{e.f}g</div>
                  </div>
                  <div style={{fontFamily:T.mono,fontWeight:700,fontSize:14,color:T.lime,marginRight:12}}>{e.cal} kcal</div>
                  <button onClick={()=>removeEntry(e.id)} style={{background:'transparent',border:'none',color:T.textDim,cursor:'pointer',fontSize:12}} onMouseOver={e2=>e2.currentTarget.style.color=T.red} onMouseOut={e2=>e2.currentTarget.style.color=T.textDim}>✕</button>
                </div>
              ))}
              <div style={{padding:'10px 16px',background:'rgba(132,204,22,0.05)',borderTop:`1px solid ${T.lime}20`,display:'flex',justifyContent:'space-between'}}>
                <span style={{fontFamily:T.mono,fontSize:11,color:T.lime,fontWeight:700}}>TOTAL</span>
                <div style={{display:'flex',gap:20}}>
                  {[['P',Math.round(totals.p)+'g',T.amber],['C',Math.round(totals.c)+'g',T.cyan],['F',Math.round(totals.f)+'g',T.purple],['',Math.round(totals.cal)+' kcal',T.lime]].map(([l,v,c])=>(
                    <span key={l} style={{fontFamily:T.mono,fontSize:11,color:c}}>{l&&l+': '}{v}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </>)}

      {tab==='supps'&&(<>
        <div style={{display:'flex',gap:5,marginBottom:16,overflowX:'auto',paddingBottom:4}}>
          {days7.map(dk=>{
            const d=new Date(dk+'T12:00:00');const isSel=dk===selDate;const isT=dk===dateKey();
            const done=supps.filter(s=>suppCells[`${dk}__${s.id}`]==='done').length;
            return(<button key={dk} onClick={()=>setSelDate(dk)} style={{background:isSel?`${T.teal}18`:'transparent',border:`1px solid ${isSel?T.teal:T.border}`,borderRadius:8,padding:'6px 10px',cursor:'pointer',flexShrink:0,textAlign:'center',minWidth:54}}>
              <div style={{fontFamily:T.mono,fontSize:9,color:isT?T.amber:T.textDim}}>{isT?'TODAY':['S','M','T','W','T','F','S'][d.getDay()]}</div>
              <div style={{fontFamily:T.mono,fontSize:12,fontWeight:700,color:isSel?T.teal:T.text}}>{d.getDate()}</div>
              <div style={{fontFamily:T.mono,fontSize:9,color:done===supps.length&&done>0?T.teal:done>0?T.amber:T.textDim}}>{done}/{supps.length}</div>
            </button>);
          })}
        </div>
        {TIMING_ORDER.map(timing=>{
          const group=supps.filter(s=>s.timing===timing);if(!group.length)return null;
          return(<div key={timing} style={{marginBottom:12}}>
            <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.1em',marginBottom:6}}>{TIMING_LABELS[timing]}</div>
            <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:10,overflow:'hidden'}}>
              {group.map((s,i)=>{
                const done=suppCells[`${selDate}__${s.id}`]==='done';
                return(<div key={s.id} className="row-hover" style={{display:'flex',alignItems:'center',gap:12,padding:'11px 16px',borderBottom:i<group.length-1?`1px solid ${T.border}`:'none',cursor:'pointer'}} onClick={()=>toggleSupp(s.id,selDate)}>
                  <div style={{width:3,height:32,borderRadius:2,background:s.color,flexShrink:0}}/>
                  <div style={{flex:1}}><div style={{fontFamily:T.sans,fontWeight:600,fontSize:13,color:T.text}}>{s.name}</div><div style={{fontFamily:T.mono,fontSize:10,color:T.textDim}}>{s.dose}</div></div>
                  <div style={{width:28,height:28,borderRadius:7,border:`1px solid ${done?s.color+'60':T.border}`,background:done?`${s.color}20`:'transparent',display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,color:done?s.color:T.textDim,transition:'all .15s'}}>{done?'✓':''}</div>
                  <button onClick={e=>{e.stopPropagation();onUpdate({supplements:supps.filter(x=>x.id!==s.id)});}} style={{background:'transparent',border:'none',color:T.textDim,cursor:'pointer',fontSize:11}} onMouseOver={e=>e.currentTarget.style.color=T.red} onMouseOut={e=>e.currentTarget.style.color=T.textDim}>✕</button>
                </div>);
              })}
            </div>
          </div>);
        })}
        <Btn onClick={addSupp} color={T.teal} style={{marginTop:8}}>+ Add Supplement</Btn>
      </>)}
    </div>
  );
}


// ─── AI COACH PAGE ────────────────────────────────────────────────────────────
const QUICK_PROMPTS=[
  {label:'📊 Weekly Review',   prompt:'Give me a detailed weekly review of my habits, highlighting what went well, what needs work, and 3 actionable improvements for next week.'},
  {label:'💪 Fix Worst Habit', prompt:'Identify my single weakest habit based on my data and give me a specific 7-day micro-challenge to fix it.'},
  {label:'🏋️ Workout Plan',    prompt:'Based on my current workout logs and goals, suggest an optimized weekly training split for building muscle.'},
  {label:'🧠 Mental Clarity',  prompt:'Looking at my discipline, sleep and recovery data — what patterns are hurting my mental performance? Give me 3 fixes.'},
  {label:'🎯 Goal Check',      prompt:'Review my current goals. Which one should I prioritize right now? What is the most impactful next action step for each?'},
  {label:'⚡ Streak Strategy', prompt:'Analyze my habit streaks and suggest a "minimum viable day" protocol so I never break my longest streak.'},
];

function buildContext(data){
  const {habits,cells,goals,workoutSessions,weightEntries,modules}=data;
  const today=dateKey();
  const days7=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return dateKey(d);});

  let ctx='# USER CONTEXT\n';
  ctx+=`Name: ${data.user?.name||'User'} | Date: ${today}\n\n`;

  if(habits&&habits.length&&modules.habits){
    ctx+='## Active Habits\n';
    habits.filter(h=>h.enabled).slice(0,12).forEach(h=>{
      const vals=days7.map(d=>(cells[d]||{})[h.id]||null);
      const done=vals.filter(v=>v==='done').length;
      ctx+=`- ${h.title}: ${done}/7 last week (${Math.round(done/7*100)}%)\n`;
    });
    ctx+='\n';
  }

  if(goals&&goals.length&&modules.goals){
    ctx+='## Goals\n';
    goals.slice(0,5).forEach(g=>{
      const pct=g.target>0?Math.round(g.current/g.target*100):0;
      ctx+=`- ${g.title} [${g.category}]: ${g.current}/${g.target} ${g.unit} (${pct}%)`;
      if(g.deadline) ctx+=` | Deadline: ${g.deadline}`;
      ctx+='\n';
    });
    ctx+='\n';
  }

  if(workoutSessions&&workoutSessions.length&&modules.workout){
    const recent=workoutSessions.slice(-3);
    ctx+='## Recent Workouts\n';
    recent.forEach(s=>{
      const vol=s.exercises.reduce((a,e)=>a+e.sets.reduce((b,st)=>b+(st.reps||0)*(st.weight||0),0),0);
      ctx+=`- ${s.date} ${s.name}: ${s.exercises.length} exercises, ${Math.round(vol)} vol\n`;
    });
    ctx+='\n';
  }

  if(weightEntries&&weightEntries.length&&modules.body){
    const recent=weightEntries.slice(-7);
    const first=recent[0]?.value,last=recent[recent.length-1]?.value;
    const delta=first&&last?(last-first).toFixed(1):null;
    ctx+=`## Body — Current weight: ${last||'?'}kg`;
    if(delta) ctx+=` (${delta>0?'+':''}${delta}kg / 7d)`;
    ctx+='\n\n';
  }

  ctx+='## Instructions\nYou are a professional fitness & productivity coach. Be direct, data-driven, specific. No fluff. Use bullet points. Max 350 words per response.';
  return ctx;
}

function AICoachPage({data}){
  const [apiKey,setApiKey]=useState(()=>localStorage.getItem('lt_apikey')||'');
  const [keyInput,setKeyInput]=useState('');
  const [msgs,setMsgs]=useState([{role:'assistant',content:"Hey! I'm your AI Coach powered by Claude. I have full visibility into your habits, goals, workouts, and streaks.\n\nAsk me anything, or use a quick prompt below to get started. 🎯"}]);
  const [input,setInput]=useState('');
  const [loading,setLoading]=useState(false);
  const [showKeyInput,setShowKeyInput]=useState(!localStorage.getItem('lt_apikey'));
  const bottomRef=useRef(null);

  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:'smooth'});},[msgs]);

  const saveKey=()=>{
    if(!keyInput.trim())return;
    localStorage.setItem('lt_apikey',keyInput.trim());
    setApiKey(keyInput.trim());
    setShowKeyInput(false);
    setKeyInput('');
  };

  const send=async(text)=>{
    const msg=text||input.trim();
    if(!msg||loading)return;
    if(!apiKey){setShowKeyInput(true);return;}
    setInput('');
    const userMsg={role:'user',content:msg};
    const newMsgs=[...msgs,userMsg];
    setMsgs(newMsgs);
    setLoading(true);
    try{
      const systemPrompt=buildContext(data);
      const apiMsgs=newMsgs.filter(m=>m.role!=='system').map(m=>({role:m.role,content:m.content}));
      const res=await fetch('https://api.anthropic.com/v1/messages',{
        method:'POST',
        headers:{'Content-Type':'application/json','x-api-key':apiKey,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
        body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:600,system:systemPrompt,messages:apiMsgs}),
      });
      if(!res.ok){
        const err=await res.json().catch(()=>({}));
        throw new Error(err?.error?.message||`HTTP ${res.status}`);
      }
      const d=await res.json();
      const reply=d.content?.filter(b=>b.type==='text').map(b=>b.text).join('')||'No response.';
      setMsgs(prev=>[...prev,{role:'assistant',content:reply}]);
    }catch(e){
      setMsgs(prev=>[...prev,{role:'assistant',content:`⚠️ Error: ${e.message}\n\nCheck your API key or network connection.`,error:true}]);
    }finally{setLoading(false);}
  };

  return(
    <div style={{padding:'28px 24px',maxWidth:820,margin:'0 auto',display:'flex',flexDirection:'column',height:'calc(100vh - 56px)'}}>
      <SectionHead icon="⚡" title="AI Coach" color="#a78bfa" sub="Powered by Claude — your data is automatically included as context"/>

      {/* API Key banner */}
      {showKeyInput?(
        <div style={{background:'rgba(167,139,250,0.08)',border:'1px solid rgba(167,139,250,0.3)',borderRadius:12,padding:18,marginBottom:16}}>
          <div style={{fontFamily:T.sans,fontWeight:700,fontSize:13,color:'#a78bfa',marginBottom:8}}>🔑 Enter your Anthropic API Key</div>
          <div style={{fontFamily:T.sans,fontSize:11,color:T.textSub,marginBottom:12}}>
            Get one at <span style={{color:'#a78bfa'}}>console.anthropic.com</span> — stored locally, never transmitted except to api.anthropic.com
          </div>
          <div style={{display:'flex',gap:8}}>
            <Input value={keyInput} onChange={e=>setKeyInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&saveKey()} placeholder="sk-ant-api03-..." style={{flex:1,fontFamily:T.mono,fontSize:11}}/>
            <Btn onClick={saveKey} color="#a78bfa">Save</Btn>
            {apiKey&&<Btn onClick={()=>setShowKeyInput(false)} color={T.textSub}>Cancel</Btn>}
          </div>
        </div>
      ):(
        <div style={{display:'flex',justifyContent:'flex-end',marginBottom:8}}>
          <button onClick={()=>{setShowKeyInput(true);setKeyInput('');}} style={{background:'transparent',border:'none',color:T.textDim,cursor:'pointer',fontFamily:T.mono,fontSize:9,letterSpacing:'0.08em'}}>
            🔑 CHANGE API KEY
          </button>
        </div>
      )}

      {/* Quick prompts */}
      <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:16}}>
        {QUICK_PROMPTS.map(qp=>(
          <button key={qp.label} onClick={()=>send(qp.prompt)} disabled={loading||!apiKey}
            style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:8,padding:'6px 12px',cursor:loading||!apiKey?'default':'pointer',fontFamily:T.sans,fontSize:11,color:apiKey?T.text:T.textDim,transition:'all .15s',opacity:loading?0.5:1}}>
            {qp.label}
          </button>
        ))}
      </div>

      {/* Chat window */}
      <div style={{flex:1,overflowY:'auto',display:'flex',flexDirection:'column',gap:12,marginBottom:16,paddingRight:4}}>
        {msgs.map((m,i)=>{
          const isUser=m.role==='user';
          return(
            <div key={i} style={{display:'flex',justifyContent:isUser?'flex-end':'flex-start',animation:'fadeUp 0.2s ease'}}>
              {!isUser&&(
                <div style={{width:28,height:28,borderRadius:'50%',background:'rgba(167,139,250,0.15)',border:'1px solid rgba(167,139,250,0.3)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginRight:8,marginTop:2,fontSize:12}}>⚡</div>
              )}
              <div style={{maxWidth:'78%',background:isUser?T.amberDim:T.card,border:`1px solid ${isUser?T.amber+'40':m.error?T.red+'40':T.border}`,borderRadius:isUser?'14px 14px 4px 14px':'14px 14px 14px 4px',padding:'12px 14px'}}>
                <div style={{fontFamily:T.sans,fontSize:12,lineHeight:1.7,color:m.error?T.red:T.text,whiteSpace:'pre-wrap'}}>{m.content}</div>
              </div>
              {isUser&&(
                <div style={{width:28,height:28,borderRadius:'50%',background:T.amberDim,border:`1px solid ${T.amber}40`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginLeft:8,marginTop:2,fontFamily:T.sans,fontSize:10,fontWeight:700,color:T.amber}}>
                  {(data.user?.name||'U')[0].toUpperCase()}
                </div>
              )}
            </div>
          );
        })}
        {loading&&(
          <div style={{display:'flex',gap:8,alignItems:'center',paddingLeft:36}}>
            <div style={{width:28,height:28,borderRadius:'50%',background:'rgba(167,139,250,0.15)',border:'1px solid rgba(167,139,250,0.3)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12}}>⚡</div>
            <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:'14px 14px 14px 4px',padding:'12px 16px',display:'flex',gap:5}}>
              {[0,1,2].map(i=><div key={i} style={{width:6,height:6,borderRadius:'50%',background:'#a78bfa',opacity:0.6,animation:`fadeUp 0.8s ease ${i*0.15}s infinite alternate`}}/>)}
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>

      {/* Input bar */}
      <div style={{display:'flex',gap:8,background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:14,padding:'8px 8px 8px 16px',alignItems:'center',boxShadow:'0 4px 20px rgba(0,0,0,0.3)',backdropFilter:'blur(8px)'}}>
        <input
          value={input}
          onChange={e=>setInput(e.target.value)}
          onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}}}
          placeholder={apiKey?"Ask your AI coach anything...":"Set your API key above to start chatting"}
          disabled={loading||!apiKey}
          style={{flex:1,background:'transparent',border:'none',fontFamily:T.sans,fontSize:13,color:T.text,outline:'none',resize:'none',lineHeight:1.5}}
        />
        <button onClick={()=>send()} disabled={loading||!input.trim()||!apiKey}
          style={{background:input.trim()&&!loading&&apiKey?'rgba(167,139,250,0.15)':'transparent',border:`1px solid ${input.trim()&&!loading&&apiKey?'rgba(167,139,250,0.4)':T.border}`,borderRadius:12,width:36,height:36,display:'flex',alignItems:'center',justifyContent:'center',cursor:loading||!input.trim()||!apiKey?'default':'pointer',fontSize:16,transition:'all .15s',flexShrink:0}}>
          {loading?'⋯':'↑'}
        </button>
      </div>
    </div>
  );
}


// ══════════════════════════════════════════════════════════════════════════════
// R2D2 — MOOD · POMODORO · SUPPLEMENTS · SCHEDULE · 1RM · ONBOARDING · PWA
// ══════════════════════════════════════════════════════════════════════════════

// ─── MOOD CONSTANTS ───────────────────────────────────────────────────────────
const MOOD_OPTS=[
  {v:1,emoji:'😞',label:'Rough',   color:'#ef4444'},
  {v:2,emoji:'😕',label:'Low',     color:'#fb923c'},
  {v:3,emoji:'😐',label:'Okay',    color:'#f59e0b'},
  {v:4,emoji:'😊',label:'Good',    color:'#84cc16'},
  {v:5,emoji:'🤩',label:'Amazing', color:'#00ff88'},
];
// ─── MOOD PAGE ────────────────────────────────────────────────────────────────
function MoodPage({data,onUpdate}){
  const moodLog=data.moodLog||{};
  const today=dateKey();
  const curMood=moodLog[today]?.v||null;
  const [note,setNote]=useState(moodLog[today]?.note||'');
  const days14=Array.from({length:14},(_,i)=>{const d=new Date();d.setDate(d.getDate()-13+i);return dateKey(d);});

  const setMood=(v)=>onUpdate({moodLog:{...moodLog,[today]:{v,note:note||'',ts:Date.now()}}});
  const saveNote=()=>{if(!curMood)return;onUpdate({moodLog:{...moodLog,[today]:{...moodLog[today],note}}});};

  const vals14=days14.map(d=>moodLog[d]?.v).filter(Boolean);
  const avg14=vals14.length?(vals14.reduce((a,b)=>a+b)/vals14.length).toFixed(1):null;
  const avgOpt=avg14?MOOD_OPTS.find(m=>m.v===Math.round(parseFloat(avg14))):null;
  const pctLogged=Math.round(days14.filter(d=>moodLog[d]?.v).length/14*100);

  return(
    <div style={{padding:'32px 28px 64px',maxWidth:780,margin:'0 auto'}}>
      <SectionHead icon="◉" title="Mood Tracker" color="#a78bfa" sub="Log your daily mood — track emotional patterns and correlations"/>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:14,padding:24,marginBottom:20}}>
        <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,letterSpacing:'0.1em',marginBottom:16}}>TODAY — HOW ARE YOU FEELING?</div>
        <div style={{display:'flex',gap:10,justifyContent:'center',flexWrap:'wrap',marginBottom:20}}>
          {MOOD_OPTS.map(m=>{
            const active=curMood===m.v;
            return(<button key={m.v} onClick={()=>setMood(m.v)} style={{background:active?`${m.color}20`:'transparent',border:`2px solid ${active?m.color:T.border}`,borderRadius:12,padding:'14px 18px',cursor:'pointer',display:'flex',flexDirection:'column',alignItems:'center',gap:6,transition:'all .15s',minWidth:76}}>
              <span style={{fontSize:26}}>{m.emoji}</span>
              <span style={{fontFamily:T.sans,fontSize:11,fontWeight:active?700:500,color:active?m.color:T.textSub}}>{m.label}</span>
            </button>);
          })}
        </div>
        {curMood?(
          <input value={note} onChange={e=>setNote(e.target.value)} onBlur={saveNote} placeholder="Optional note about today..." style={{width:'100%',background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:8,padding:'8px 12px',color:T.text,fontFamily:T.sans,fontSize:12,outline:'none',boxSizing:'border-box'}}/>
        ):(
          <div style={{fontFamily:T.sans,fontSize:12,color:T.textDim,textAlign:'center'}}>Pick a mood above to log today</div>
        )}
      </div>
      <div style={{display:'flex',gap:12,marginBottom:20,flexWrap:'wrap'}}>
        <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'14px 18px',minWidth:120,textAlign:'center'}}>
          <div style={{fontSize:26,marginBottom:4}}>{avgOpt?.emoji||'—'}</div>
          <div style={{fontFamily:T.mono,fontSize:18,fontWeight:700,color:avgOpt?.color||T.textDim}}>{avg14||'—'}</div>
          <div style={{fontFamily:T.sans,fontSize:10,color:T.textSub}}>14-Day Avg</div>
        </div>
        <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'14px 18px',minWidth:120,textAlign:'center'}}>
          <div style={{fontFamily:T.mono,fontSize:24,fontWeight:700,color:pctLogged>=70?T.green:T.amber,marginBottom:4}}>{pctLogged}%</div>
          <div style={{fontFamily:T.sans,fontSize:10,color:T.textSub}}>Logged</div>
        </div>
        <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'14px 18px',flex:2,minWidth:200}}>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,marginBottom:8,letterSpacing:'0.08em'}}>14-DAY TREND</div>
          <div style={{display:'flex',gap:3,alignItems:'flex-end',height:40}}>
            {days14.map((dk,i)=>{
              const v=moodLog[dk]?.v;const opt=MOOD_OPTS.find(m=>m.v===v);const isT=i===days14.length-1;
              return(<div key={dk} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'flex-end',gap:2}}>
                <div style={{width:'100%',height:v?`${v/5*36}px`:'4px',background:v?opt.color:T.border,borderRadius:2,opacity:v?1:0.3,boxShadow:isT&&v?`0 0 6px ${opt.color}70`:undefined,transition:'all .2s'}}/>
              </div>);
            })}
          </div>
        </div>
      </div>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:14,padding:'16px 18px'}}>
        <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:12}}>MOOD LOG — LAST 14 DAYS</div>
        <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
          {days14.map(dk=>{
            const entry=moodLog[dk];const opt=entry?MOOD_OPTS.find(m=>m.v===entry.v):null;
            const d=new Date(dk+'T12:00:00');const isT=dk===today;
            return(<div key={dk} style={{background:entry?`${opt.color}15`:T.surface,border:`1px solid ${entry?opt.color+'40':T.border}`,borderRadius:12,padding:'10px 12px',minWidth:68,textAlign:'center',flex:1}}>
              <div style={{fontFamily:T.mono,fontSize:9,color:isT?T.amber:T.textDim,marginBottom:4}}>{isT?'TODAY':['SUN','MON','TUE','WED','THU','FRI','SAT'][d.getDay()]}</div>
              <div style={{fontSize:18}}>{opt?.emoji||'·'}</div>
              <div style={{fontFamily:T.mono,fontSize:9,color:opt?.color||T.textDim,marginTop:2}}>{opt?.label||'—'}</div>
              {entry?.note&&<div style={{fontFamily:T.sans,fontSize:9,color:T.textDim,marginTop:3,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',maxWidth:72}}>{entry.note}</div>}
            </div>);
          })}
        </div>
      </div>
    </div>
  );
}

// ─── POMODORO PAGE ────────────────────────────────────────────────────────────
function PomodoroPage({data,onUpdate}){
  const pomSessions=data.pomSessions||[];
  const [workMin,setWorkMin]=useState(25);
  const [breakMin,setBreakMin]=useState(5);
  const [phase,setPhase]=useState('work');
  const [running,setRunning]=useState(false);
  const [secs,setSecs]=useState(25*60);
  const [sessCount,setSessCount]=useState(0);
  const [label,setLabel]=useState('');
  const intervalRef=useRef(null);
  const totalSecs=phase==='work'?workMin*60:phase==='break'?breakMin*60:15*60;

  useEffect(()=>{setSecs(workMin*60);},[workMin]);
  useEffect(()=>{
    if(running){
      intervalRef.current=setInterval(()=>{
        setSecs(s=>{
          if(s<=1){
            clearInterval(intervalRef.current);setRunning(false);
            try{const ctx=new(window.AudioContext||window.webkitAudioContext)();[0,0.2,0.4].forEach(t=>{const o=ctx.createOscillator(),g=ctx.createGain();o.connect(g);g.connect(ctx.destination);o.frequency.value=phase==='work'?880:660;g.gain.setValueAtTime(0.3,ctx.currentTime+t);g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+t+0.3);o.start(ctx.currentTime+t);o.stop(ctx.currentTime+t+0.3);});}catch(e){}
            if(phase==='work'){
              const nc=sessCount+1;setSessCount(nc);
              onUpdate({pomSessions:[...pomSessions,{id:uid(),date:dateKey(),label:label||'Focus Session',mins:workMin,ts:Date.now()}]});
              if(nc%4===0){setPhase('longbreak');setSecs(15*60);}else{setPhase('break');setSecs(breakMin*60);}
            }else{setPhase('work');setSecs(workMin*60);}
            return 0;
          }
          return s-1;
        });
      },1000);
    }
    return()=>clearInterval(intervalRef.current);
  },[running,phase,workMin,breakMin,sessCount,label,pomSessions]);

  const mm=String(Math.floor(secs/60)).padStart(2,'0'),ss2=String(secs%60).padStart(2,'0');
  const pct=(1-secs/totalSecs)*100;
  const phC=phase==='work'?T.amber:phase==='break'?T.green:T.cyan;
  const todaySess=pomSessions.filter(s=>s.date===dateKey());
  const totalFocusMins=todaySess.reduce((a,s)=>a+s.mins,0);

  return(
    <div style={{padding:'32px 28px 64px',maxWidth:680,margin:'0 auto'}}>
      <SectionHead icon="◎" title="Pomodoro Timer" color={T.amber} sub="Deep work sessions with automatic break scheduling and audio alerts"/>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${phC}30`,borderRadius:20,padding:36,marginBottom:20,display:'flex',flexDirection:'column',alignItems:'center',gap:18}}>
        <div style={{display:'flex',gap:8}}>
          {['work','break','longbreak'].map(p=>(
            <div key={p} style={{fontFamily:T.mono,fontSize:9,color:phase===p?phC:T.textDim,letterSpacing:'0.1em',padding:'3px 10px',borderRadius:20,background:phase===p?`${phC}15`:'transparent',border:`1px solid ${phase===p?phC+'40':T.border}`,transition:'all .2s'}}>
              {p==='work'?'FOCUS':p==='break'?'BREAK':'LONG BREAK'}
            </div>
          ))}
        </div>
        <div style={{position:'relative',width:200,height:200}}>
          <svg width="200" height="200" style={{transform:'rotate(-90deg)'}}>
            <circle cx="100" cy="100" r="88" fill="none" stroke={T.border} strokeWidth="6"/>
            <circle cx="100" cy="100" r="88" fill="none" stroke={phC} strokeWidth="6"
              strokeDasharray={`${2*Math.PI*88}`} strokeDashoffset={`${2*Math.PI*88*(1-pct/100)}`}
              strokeLinecap="round" style={{transition:'stroke-dashoffset 1s linear',filter:`drop-shadow(0 0 8px ${phC}60)`}}/>
          </svg>
          <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
            <div style={{fontFamily:T.mono,fontSize:46,fontWeight:700,color:T.text,letterSpacing:'0.04em',lineHeight:1}}>{mm}:{ss2}</div>
            <div style={{fontFamily:T.sans,fontSize:11,color:phC,marginTop:4}}>{running?'● RUNNING':'⏸ PAUSED'}</div>
          </div>
        </div>
        <div style={{display:'flex',gap:6}}>
          {[0,1,2,3].map(i=>(<div key={i} style={{width:10,height:10,borderRadius:'50%',background:i<sessCount%4?phC:T.border,boxShadow:i<sessCount%4?`0 0 5px ${phC}80`:undefined,transition:'all .3s'}}/>))}
        </div>
        <input value={label} onChange={e=>setLabel(e.target.value)} placeholder="Session label (e.g. Algorithms, Chapter 4...)"
          style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:8,padding:'8px 14px',color:T.text,fontFamily:T.sans,fontSize:12,outline:'none',width:'100%',maxWidth:340,textAlign:'center',boxSizing:'border-box'}}/>
        <div style={{display:'flex',gap:10}}>
          <button onClick={()=>setRunning(r=>!r)} style={{background:`${phC}15`,border:`1px solid ${phC}60`,borderRadius:12,padding:'11px 28px',cursor:'pointer',fontFamily:T.sans,fontWeight:700,fontSize:14,color:phC,transition:'all .15s'}}>{running?'⏸ Pause':'▶ Start'}</button>
          <Btn onClick={()=>{setRunning(false);setSecs(phase==='work'?workMin*60:phase==='break'?breakMin*60:15*60);}} color={T.amber} style={{opacity:0.5,padding:'11px 14px'}}>↺</Btn>
          <Btn onClick={()=>{setRunning(false);if(phase==='work'){setPhase('break');setSecs(breakMin*60);}else{setPhase('work');setSecs(workMin*60);}}} color={T.amber} style={{opacity:0.5,padding:'11px 14px'}}>⏭</Btn>
        </div>
      </div>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'14px 18px',marginBottom:16,display:'flex',gap:16,flexWrap:'wrap'}}>
        <div style={{flex:1}}>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,marginBottom:6}}>FOCUS (min)</div>
          <div style={{display:'flex',gap:4,flexWrap:'wrap'}}>
            {[15,20,25,30,45,60].map(m=>(<button key={m} onClick={()=>{if(!running){setWorkMin(m);setSecs(m*60);setPhase('work');}}} style={{background:workMin===m?T.amberDim:'transparent',border:`1px solid ${workMin===m?T.amber:T.border}`,borderRadius:6,padding:'4px 8px',cursor:'pointer',fontFamily:T.mono,fontSize:11,color:workMin===m?T.amber:T.textSub}}>{m}</button>))}
          </div>
        </div>
        <div style={{flex:1}}>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,marginBottom:6}}>BREAK (min)</div>
          <div style={{display:'flex',gap:4}}>
            {[3,5,10].map(m=>(<button key={m} onClick={()=>{if(!running)setBreakMin(m);}} style={{background:breakMin===m?'rgba(0,255,136,0.1)':'transparent',border:`1px solid ${breakMin===m?T.green:T.border}`,borderRadius:6,padding:'4px 8px',cursor:'pointer',fontFamily:T.mono,fontSize:11,color:breakMin===m?T.green:T.textSub}}>{m}</button>))}
          </div>
        </div>
      </div>
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:12,padding:'14px 18px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em'}}>TODAY'S SESSIONS</div>
          <div style={{fontFamily:T.mono,fontSize:11,color:T.green}}>{todaySess.length} sessions · {totalFocusMins}m focused</div>
        </div>
        {todaySess.length===0&&<div style={{fontFamily:T.sans,fontSize:12,color:T.textDim,textAlign:'center',padding:'10px 0'}}>No sessions yet — start your first pomodoro! 🍅</div>}
        {todaySess.map((s,i)=>(<div key={s.id} style={{display:'flex',alignItems:'center',gap:10,padding:'7px 0',borderBottom:i<todaySess.length-1?`1px solid ${T.border}`:'none'}}>
          <div style={{width:24,height:24,borderRadius:'50%',background:T.amberDim,border:`1px solid ${T.amber}40`,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:T.mono,fontSize:10,color:T.amber,flexShrink:0}}>{i+1}</div>
          <div style={{flex:1}}>
            <div style={{fontFamily:T.sans,fontSize:12,color:T.text}}>{s.label}</div>
            <div style={{fontFamily:T.mono,fontSize:9,color:T.textDim}}>{new Date(s.ts).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</div>
          </div>
          <div style={{fontFamily:T.mono,fontSize:11,color:T.amber}}>{s.mins}m</div>
        </div>))}
      </div>
    </div>
  );
}

// ─── SCHEDULE PAGE ────────────────────────────────────────────────────────────
function SchedulePage({data,onUpdate}){
  const lectures=data.lectures||[];
  const exams=data.exams||[];
  const [addMode,setAddMode]=useState(null);
  const [form,setForm]=useState({day:'Mon',startH:'8',endH:'10'});
  const upd=k=>e=>setForm(f=>({...f,[k]:e.target.value}));
  const today=new Date();
  const todayName=SCHED_DAYS[today.getDay()-1];

  const daysUntil=ds=>{const d=new Date(ds);d.setHours(0,0,0,0);const n=new Date();n.setHours(0,0,0,0);return Math.ceil((d-n)/86400000);};
  const upcoming=exams.filter(e=>daysUntil(e.date)>=0).sort((a,b)=>new Date(a.date)-new Date(b.date));

  const addLecture=()=>{
    if(!form.subject||!form.day)return;
    onUpdate({lectures:[...lectures,{id:uid(),subject:form.subject,day:form.day,startH:parseInt(form.startH)||8,endH:parseInt(form.endH)||10,room:form.room||'',color:SCHED_COLORS[lectures.length%SCHED_COLORS.length]}]});
    setForm({day:'Mon',startH:'8',endH:'10'});setAddMode(null);
  };
  const addExam=()=>{
    if(!form.subject||!form.date)return;
    onUpdate({exams:[...exams,{id:uid(),subject:form.subject,date:form.date,time:form.time||'',room:form.room||'',note:form.note||'',color:SCHED_COLORS[exams.length%SCHED_COLORS.length]}]});
    setForm({day:'Mon',startH:'8',endH:'10'});setAddMode(null);
  };

  return(
    <div style={{padding:'32px 28px 64px',maxWidth:1000,margin:'0 auto'}}>
      <SectionHead icon="▦" title="Schedule & Exams" color={T.cyan} sub="Lecture timetable + exam countdowns — Silesian University of Technology"/>
      {upcoming.length>0&&(
        <div style={{marginBottom:20}}>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,letterSpacing:'0.1em',marginBottom:10}}>UPCOMING EXAMS</div>
          <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
            {upcoming.map(ex=>{
              const days=daysUntil(ex.date);const urg=days<=3?T.red:days<=7?T.amber:days<=14?'#fb923c':T.green;
              return(<div key={ex.id} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${urg}40`,borderRadius:12,padding:'14px 18px',minWidth:160,flex:1,position:'relative',overflow:'hidden'}}>
                <div style={{position:'absolute',top:0,left:0,width:'100%',height:3,background:urg}}/>
                <div style={{fontFamily:T.mono,fontSize:9,color:urg,marginBottom:4,letterSpacing:'0.08em'}}>{days===0?'TODAY!':days===1?'TOMORROW':`${days} DAYS`}</div>
                <div style={{fontFamily:T.sans,fontWeight:700,fontSize:14,color:T.text,marginBottom:2}}>{ex.subject}</div>
                <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim}}>{ex.date}{ex.time?' · '+ex.time:''}{ex.room?' · '+ex.room:''}</div>
                {ex.note&&<div style={{fontFamily:T.sans,fontSize:10,color:T.textSub,marginTop:4}}>{ex.note}</div>}
                <button onClick={()=>onUpdate({exams:exams.filter(x=>x.id!==ex.id)})} style={{position:'absolute',top:8,right:8,background:'transparent',border:'none',color:T.textDim,cursor:'pointer',fontSize:11}} onMouseOver={e=>e.currentTarget.style.color=T.red} onMouseOut={e=>e.currentTarget.style.color=T.textDim}>✕</button>
              </div>);
            })}
          </div>
        </div>
      )}
      <div style={{display:'flex',gap:8,marginBottom:16}}>
        <Btn onClick={()=>setAddMode(addMode==='lecture'?null:'lecture')} color={T.cyan}>+ Add Lecture</Btn>
        <Btn onClick={()=>setAddMode(addMode==='exam'?null:'exam')} color={T.red}>+ Add Exam</Btn>
      </div>
      {addMode==='lecture'&&(
        <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.cyan}40`,borderRadius:12,padding:'14px 16px',marginBottom:16}}>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.cyan,marginBottom:10,letterSpacing:'0.08em'}}>NEW LECTURE SLOT</div>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            <Input value={form.subject||''} onChange={upd('subject')} placeholder="Subject" style={{flex:2,minWidth:130}}/>
            <select value={form.day} onChange={upd('day')} style={{background:'rgba(255,255,255,0.05)',border:`1px solid ${T.border}`,borderRadius:8,padding:'8px 12px',color:T.text,fontFamily:T.sans,fontSize:12,outline:'none',cursor:'pointer',transition:'border-color .18s'}}>
              {SCHED_DAYS.map(d=><option key={d} value={d}>{d}</option>)}
            </select>
            <select value={form.startH} onChange={upd('startH')} style={{background:'rgba(255,255,255,0.05)',border:`1px solid ${T.border}`,borderRadius:8,padding:'8px 12px',color:T.text,fontFamily:T.sans,fontSize:12,outline:'none',cursor:'pointer',transition:'border-color .18s'}}>
              {SCHED_HOURS.map(h=><option key={h} value={h}>{h}:00</option>)}
            </select>
            <select value={form.endH} onChange={upd('endH')} style={{background:'rgba(255,255,255,0.05)',border:`1px solid ${T.border}`,borderRadius:8,padding:'8px 12px',color:T.text,fontFamily:T.sans,fontSize:12,outline:'none',cursor:'pointer',transition:'border-color .18s'}}>
              {SCHED_HOURS.map(h=><option key={h} value={h}>{h}:00</option>)}
            </select>
            <Input value={form.room||''} onChange={upd('room')} placeholder="Room" style={{flex:1,minWidth:80}}/>
            <Btn onClick={addLecture} color={T.cyan}>Add</Btn>
          </div>
        </div>
      )}
      {addMode==='exam'&&(
        <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.red}40`,borderRadius:12,padding:'14px 16px',marginBottom:16}}>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.red,marginBottom:10,letterSpacing:'0.08em'}}>NEW EXAM</div>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            <Input value={form.subject||''} onChange={upd('subject')} placeholder="Subject" style={{flex:2,minWidth:130}}/>
            <input type="date" value={form.date||''} onChange={upd('date')} style={{background:'rgba(255,255,255,0.05)',border:`1px solid ${T.border}`,borderRadius:8,padding:'8px 12px',color:T.text,fontFamily:T.sans,fontSize:12,outline:'none',cursor:'pointer',transition:'border-color .18s'}}/>
            <Input value={form.time||''} onChange={upd('time')} placeholder="Time (10:00)" style={{flex:1,minWidth:90}}/>
            <Input value={form.room||''} onChange={upd('room')} placeholder="Room" style={{flex:1,minWidth:70}}/>
            <Input value={form.note||''} onChange={upd('note')} placeholder="Notes" style={{flex:2,minWidth:120}}/>
            <Btn onClick={addExam} color={T.red}>Add</Btn>
          </div>
        </div>
      )}
      <div style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:14,overflow:'hidden'}}>
        <div style={{overflowX:'auto'}}>
          <table style={{borderCollapse:'collapse',width:'100%',minWidth:580}}>
            <thead>
              <tr style={{background:T.surface}}>
                <th style={{padding:'10px 12px',fontFamily:T.mono,fontSize:9,color:T.textDim,textAlign:'left',width:55,borderBottom:`1px solid ${T.border}`}}>TIME</th>
                {SCHED_DAYS.map(d=>(<th key={d} style={{padding:'10px 14px',fontFamily:T.mono,fontSize:10,color:d===todayName?T.amber:T.textSub,textAlign:'center',borderBottom:`1px solid ${T.border}`,background:d===todayName?T.amberDim:'transparent',letterSpacing:'0.08em'}}>
                  {d}{d===todayName?' ●':''}
                </th>))}
              </tr>
            </thead>
            <tbody>
              {SCHED_HOURS.map(h=>(<tr key={h} style={{borderBottom:`1px solid ${T.border}`}}>
                <td style={{padding:'5px 12px',fontFamily:T.mono,fontSize:9,color:T.textDim,verticalAlign:'top',whiteSpace:'nowrap'}}>{h}:00</td>
                {SCHED_DAYS.map(day=>{
                  const slot=lectures.find(l=>l.day===day&&l.startH<=h&&l.endH>h);
                  const isStart=slot&&slot.startH===h;
                  if(slot&&!isStart)return<td key={day} style={{background:`${slot.color}08`,borderLeft:`1px solid ${T.border}`}}/>;
                  return(<td key={day} style={{padding:'3px 5px',verticalAlign:'top',borderLeft:`1px solid ${T.border}`}}>
                    {isStart&&slot&&(
                      <div style={{background:`${slot.color}18`,border:`1px solid ${slot.color}50`,borderRadius:6,padding:'4px 8px',position:'relative'}}>
                        <div style={{fontFamily:T.sans,fontWeight:600,fontSize:11,color:slot.color}}>{slot.subject}</div>
                        {slot.room&&<div style={{fontFamily:T.mono,fontSize:9,color:T.textDim}}>{slot.room}</div>}
                        <div style={{fontFamily:T.mono,fontSize:10,color:T.textDim}}>{slot.startH}:00–{slot.endH}:00</div>
                        <button onClick={()=>onUpdate({lectures:lectures.filter(l=>l.id!==slot.id)})} style={{position:'absolute',top:2,right:4,background:'transparent',border:'none',color:T.textDim,cursor:'pointer',fontSize:9}} onMouseOver={e=>e.currentTarget.style.color=T.red} onMouseOut={e=>e.currentTarget.style.color=T.textDim}>✕</button>
                      </div>
                    )}
                  </td>);
                })}
              </tr>))}
            </tbody>
          </table>
        </div>
        {lectures.length===0&&<div style={{padding:28,textAlign:'center',fontFamily:T.sans,fontSize:13,color:T.textDim}}>No lectures yet — click "Add Lecture" to fill your timetable.</div>}
      </div>
    </div>
  );
}

// ─── ONBOARDING MODAL ─────────────────────────────────────────────────────────
function OnboardingModal({onComplete}){
  const [step,setStep]=useState(0);
  const [name,setName]=useState('');
  const [goal,setGoal]=useState('');
  const GOALS=['Build Muscle & Strength','Ace Academics','Master Discipline','All of the Above 🔥'];
  return(
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.97)',zIndex:300,display:'flex',alignItems:'center',justifyContent:'center',backdropFilter:'blur(16px)',padding:16}}>
      <div className="scale-in" style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.amber}40`,borderRadius:20,padding:36,width:'100%',maxWidth:460,textAlign:'center'}}>
        {step===0&&(<>
          <div style={{fontSize:52,marginBottom:16}}>⚡</div>
          <div style={{fontFamily:T.sans,fontWeight:800,fontSize:24,color:T.text,marginBottom:8}}>Welcome to R2D2</div>
          <div style={{fontFamily:T.sans,fontSize:13,color:T.textSub,marginBottom:28,lineHeight:1.7}}>Your all-in-one life OS — habits, academics, fitness, nutrition, discipline, and AI coaching. Built for operators who run their life like a system.</div>
          <button onClick={()=>setStep(1)} style={{background:T.amberDim,border:`1px solid ${T.amber}`,borderRadius:12,padding:'13px 28px',cursor:'pointer',fontFamily:T.sans,fontWeight:700,fontSize:14,color:T.amber,width:'100%'}}>Set Me Up →</button>
        </>)}
        {step===1&&(<>
          <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginBottom:20,letterSpacing:'0.1em'}}>STEP 1 OF 2</div>
          <div style={{fontFamily:T.sans,fontWeight:700,fontSize:18,color:T.text,marginBottom:20}}>What should I call you?</div>
          <input value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&name.trim()&&setStep(2)} placeholder="Your name or handle..." style={{width:'100%',background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:8,padding:'11px 14px',color:T.text,fontFamily:T.sans,fontSize:14,outline:'none',textAlign:'center',boxSizing:'border-box',marginBottom:14}}/>
          <button onClick={()=>name.trim()&&setStep(2)} disabled={!name.trim()} style={{background:name.trim()?T.amberDim:'transparent',border:`1px solid ${name.trim()?T.amber:T.border}`,borderRadius:12,padding:'11px 24px',cursor:name.trim()?'pointer':'default',fontFamily:T.sans,fontWeight:700,fontSize:14,color:name.trim()?T.amber:T.textDim,width:'100%'}}>Continue →</button>
        </>)}
        {step===2&&(<>
          <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginBottom:20,letterSpacing:'0.1em'}}>STEP 2 OF 2</div>
          <div style={{fontFamily:T.sans,fontWeight:700,fontSize:18,color:T.text,marginBottom:20}}>What's your main goal?</div>
          <div style={{display:'flex',flexDirection:'column',gap:8,marginBottom:20}}>
            {GOALS.map(g=>(<button key={g} onClick={()=>setGoal(g)} style={{background:goal===g?T.amberDim:'transparent',border:`2px solid ${goal===g?T.amber:T.border}`,borderRadius:12,padding:'11px 14px',cursor:'pointer',fontFamily:T.sans,fontSize:13,color:goal===g?T.amber:T.text,textAlign:'left',transition:'all .15s'}}>
              {goal===g?'✓ ':''}{g}
            </button>))}
          </div>
          <button onClick={()=>goal&&onComplete(name.trim(),goal)} disabled={!goal} style={{background:goal?T.amberDim:'transparent',border:`1px solid ${goal?T.amber:T.border}`,borderRadius:12,padding:'12px 24px',cursor:goal?'pointer':'default',fontFamily:T.sans,fontWeight:700,fontSize:14,color:goal?T.amber:T.textDim,width:'100%'}}>Launch R2D2 🚀</button>
        </>)}
      </div>
    </div>
  );
}

// ─── 1RM CALCULATOR MODAL ────────────────────────────────────────────────────
function OneRMModal({onClose}){
  const [weight,setWeight]=useState('');
  const [reps,setReps]=useState('');
  const w=parseFloat(weight),r=parseInt(reps);
  const epley=w&&r?Math.round(w*(1+r/30)):null;
  const brzycki=w&&r&&r<37?Math.round(w*(36/(37-r))):null;
  const lander=w&&r?Math.round((100*w)/(101.3-2.67123*r)):null;
  const best=epley;
  const PCTS=[100,95,90,85,80,75,70,65,60,55,50];
  return(
    <Modal title="1RM Calculator" color={T.amber} onClose={onClose}>
      <div style={{display:'flex',gap:10,marginBottom:20}}>
        <div style={{flex:1}}>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,marginBottom:6}}>WEIGHT (kg)</div>
          <Input type="number" value={weight} onChange={e=>setWeight(e.target.value)} placeholder="80" style={{width:'100%'}}/>
        </div>
        <div style={{flex:1}}>
          <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,marginBottom:6}}>REPS</div>
          <Input type="number" value={reps} onChange={e=>setReps(e.target.value)} placeholder="5" style={{width:'100%'}}/>
        </div>
      </div>
      {best&&(<>
        <div style={{background:T.amberDim,border:`1px solid ${T.amber}40`,borderRadius:12,padding:16,marginBottom:14,textAlign:'center'}}>
          <div style={{fontFamily:T.mono,fontSize:10,color:T.textSub,marginBottom:4}}>ESTIMATED 1RM</div>
          <div style={{fontFamily:T.mono,fontSize:44,fontWeight:700,color:T.amber}}>{best}<span style={{fontSize:16,marginLeft:4}}>kg</span></div>
        </div>
        <div style={{display:'flex',gap:8,marginBottom:14}}>
          {[{n:'Epley',v:epley},{n:'Brzycki',v:brzycki},{n:'Lander',v:lander}].map(f=>(<div key={f.n} style={{flex:1,background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:8,padding:'10px',textAlign:'center'}}>
            <div style={{fontFamily:T.mono,fontSize:18,fontWeight:700,color:T.text}}>{f.v||'—'}</div>
            <div style={{fontFamily:T.sans,fontSize:9,color:T.textSub}}>{f.n}</div>
          </div>))}
        </div>
        <div style={{fontFamily:T.mono,fontSize:9,color:T.textSub,marginBottom:8,letterSpacing:'0.08em'}}>TRAINING ZONES</div>
        <div style={{display:'flex',gap:5,flexWrap:'wrap'}}>
          {PCTS.map(p=>(<div key={p} style={{background:'rgba(255,255,255,0.04)',border:`1px solid ${T.border}`,borderRadius:7,padding:'7px 10px',textAlign:'center',flex:1,minWidth:52}}>
            <div style={{fontFamily:T.mono,fontSize:13,fontWeight:700,color:T.text}}>{Math.round(best*p/100)}</div>
            <div style={{fontFamily:T.sans,fontSize:9,color:T.textSub}}>{p}%</div>
          </div>))}
        </div>
      </>)}
      {!best&&<div style={{fontFamily:T.sans,fontSize:12,color:T.textDim,textAlign:'center',padding:'20px 0'}}>Enter weight and reps to calculate your estimated one-rep max across 11 training zones.</div>}
    </Modal>
  );
}


// ═══════════════════════════════════════════════════════════════════════════════
// AUTH SYSTEM — Multi-account login with localStorage per-account data
// ═══════════════════════════════════════════════════════════════════════════════
const ACCOUNTS_KEY='r2d2_accounts';
const SESSION_KEY='r2d2_session';

function getAccounts(){try{return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)||'[]');}catch{return[];}}
function saveAccounts(accs){localStorage.setItem(ACCOUNTS_KEY,JSON.stringify(accs));}
function getSession(){return localStorage.getItem(SESSION_KEY)||null;}
function setSession(id){localStorage.setItem(SESSION_KEY,id);}
function clearSession(){localStorage.removeItem(SESSION_KEY);}
function getAccountData(id){try{return JSON.parse(localStorage.getItem(`r2d2_data_${id}`)||'null');}catch{return null;}}
function saveAccountData(id,data){localStorage.setItem(`r2d2_data_${id}`,JSON.stringify(data));}

function AuthPage({onLogin}){
  const [mode,setMode]=useState('login');
  const [name,setName]=useState('');
  const [pin,setPin]=useState('');
  const [err,setErr]=useState('');
  const accounts=getAccounts();

  const signup=()=>{
    if(!name.trim()){setErr('Enter your name');return;}
    if(pin.length<4){setErr('PIN must be at least 4 digits');return;}
    if(accounts.find(a=>a.name.toLowerCase()===name.trim().toLowerCase())){setErr('Name already taken');return;}
    const id=uid();
    const newAcc={id,name:name.trim(),pin,created:Date.now()};
    saveAccounts([...accounts,newAcc]);
    const defaults=buildDefaults();
    defaults.user.name=name.trim();
    saveAccountData(id,defaults);
    setSession(id);
    onLogin(id,defaults);
  };

  const login=()=>{
    const acc=accounts.find(a=>a.name.toLowerCase()===name.trim().toLowerCase());
    if(!acc){setErr('Account not found');return;}
    if(acc.pin!==pin){setErr('Wrong PIN');return;}
    const data=getAccountData(acc.id)||buildDefaults();
    setSession(acc.id);
    onLogin(acc.id,data);
  };

  return(
    <div style={{minHeight:'100vh',background:'#080a0f',display:'flex',alignItems:'center',justifyContent:'center',padding:16,
      backgroundImage:'radial-gradient(ellipse 70% 50% at 50% 0%,rgba(245,158,11,0.1) 0%,transparent 60%)'}}>
      <div style={{width:'100%',maxWidth:400}}>
        {/* Logo */}
        <div style={{textAlign:'center',marginBottom:40}}>
          <div style={{width:64,height:64,borderRadius:16,background:'linear-gradient(135deg,#f59e0b,#fb923c)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:30,margin:'0 auto 16px',boxShadow:'0 8px 24px rgba(245,158,11,0.4)'}}>⚡</div>
          <div style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:28,color:'#f0f2f8',letterSpacing:'-0.03em'}}>R2D2</div>
          <div style={{fontFamily:"'DM Mono',monospace",fontSize:10,color:'rgba(240,242,248,0.45)',letterSpacing:'0.2em',marginTop:4}}>PERSONAL LIFE OS</div>
        </div>

        {/* Card */}
        <div style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:20,padding:32,backdropFilter:'blur(20px)'}}>
          {/* Tabs */}
          <div style={{display:'flex',gap:4,marginBottom:28,background:'rgba(255,255,255,0.04)',borderRadius:10,padding:4}}>
            {[['login','Sign In'],['signup','Create Account']].map(([m,l])=>(
              <button key={m} onClick={()=>{setMode(m);setErr('');}} style={{flex:1,background:mode===m?'rgba(245,158,11,0.15)':'transparent',border:`1px solid ${mode===m?'rgba(245,158,11,0.4)':'transparent'}`,borderRadius:8,padding:'8px 0',cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:mode===m?600:400,color:mode===m?'#f59e0b':'rgba(240,242,248,0.5)',transition:'all .18s'}}>{l}</button>
            ))}
          </div>

          {/* Existing accounts (login mode) */}
          {mode==='login'&&accounts.length>0&&(
            <div style={{marginBottom:20}}>
              <div style={{fontFamily:"'DM Mono',monospace",fontSize:9,color:'rgba(240,242,248,0.45)',letterSpacing:'0.12em',marginBottom:8}}>ACCOUNTS</div>
              <div style={{display:'flex',flexDirection:'column',gap:6}}>
                {accounts.map(a=>(
                  <button key={a.id} onClick={()=>setName(a.name)} style={{background:name===a.name?'rgba(245,158,11,0.1)':'rgba(255,255,255,0.03)',border:`1px solid ${name===a.name?'rgba(245,158,11,0.4)':'rgba(255,255,255,0.08)'}`,borderRadius:8,padding:'10px 14px',display:'flex',alignItems:'center',gap:10,cursor:'pointer',transition:'all .15s',textAlign:'left'}}>
                    <div style={{width:30,height:30,borderRadius:'50%',background:'linear-gradient(135deg,rgba(245,158,11,0.3),rgba(251,146,60,0.2))',border:'1px solid rgba(245,158,11,0.3)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:12,color:'#f59e0b',flexShrink:0}}>{a.name[0].toUpperCase()}</div>
                    <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,color:'#f0f2f8',fontWeight:500}}>{a.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Form */}
          <div style={{display:'flex',flexDirection:'column',gap:14}}>
            <div>
              <div style={{fontFamily:"'DM Mono',monospace",fontSize:10,color:'rgba(240,242,248,0.5)',letterSpacing:'0.1em',marginBottom:6}}>{mode==='signup'?'YOUR NAME':'NAME / USERNAME'}</div>
              <input value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&(mode==='signup'?signup():login())} placeholder={mode==='signup'?'Raman, Karthik...':'Enter your name'} autoFocus
                style={{width:'100%',background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:10,padding:'11px 14px',color:'#f0f2f8',fontFamily:"'DM Sans',sans-serif",fontSize:14,outline:'none',boxSizing:'border-box',transition:'border-color .18s'}}
                onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.6)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.12)'}/>
            </div>
            <div>
              <div style={{fontFamily:"'DM Mono',monospace",fontSize:10,color:'rgba(240,242,248,0.5)',letterSpacing:'0.1em',marginBottom:6}}>PIN {mode==='signup'?'(4+ digits)':''}</div>
              <input value={pin} onChange={e=>setPin(e.target.value.replace(/\D/g,''))} onKeyDown={e=>e.key==='Enter'&&(mode==='signup'?signup():login())} placeholder="••••" type="password" maxLength={8}
                style={{width:'100%',background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:10,padding:'11px 14px',color:'#f0f2f8',fontFamily:"'DM Mono',monospace",fontSize:18,letterSpacing:'0.2em',outline:'none',boxSizing:'border-box',transition:'border-color .18s'}}
                onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.6)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.12)'}/>
            </div>
            {err&&<div style={{background:'rgba(248,113,113,0.12)',border:'1px solid rgba(248,113,113,0.35)',borderRadius:8,padding:'8px 12px',fontFamily:"'DM Sans',sans-serif",fontSize:12,color:'#f87171'}}>{err}</div>}
            <button onClick={mode==='signup'?signup:login}
              style={{background:'linear-gradient(135deg,#f59e0b,#fb923c)',border:'none',borderRadius:10,padding:'13px',cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:15,color:'#000',marginTop:4,boxShadow:'0 4px 16px rgba(245,158,11,0.4)',transition:'all .18s'}}
              onMouseOver={e=>{e.currentTarget.style.transform='translateY(-1px)';e.currentTarget.style.boxShadow='0 6px 24px rgba(245,158,11,0.5)';}}
              onMouseOut={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='0 4px 16px rgba(245,158,11,0.4)';}}>
              {mode==='signup'?'Create Account & Launch':'Sign In'}
            </button>
          </div>
        </div>
        <div style={{textAlign:'center',marginTop:20,fontFamily:"'DM Mono',monospace",fontSize:9,color:'rgba(240,242,248,0.3)',letterSpacing:'0.1em'}}>ALL DATA STORED LOCALLY · NO SERVER · NO TRACKING</div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ACCOUNTS — multi-profile login system (localStorage-based)
// ══════════════════════════════════════════════════════════════════════════════
const ACCOUNTS_KEY = 'r2d2_accounts';
const ACTIVE_KEY   = 'r2d2_active';

function loadAccounts(){ try{ return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)||'[]'); }catch{ return []; } }
function saveAccounts(accs){ localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accs)); }
function getActiveId(){ return localStorage.getItem(ACTIVE_KEY)||null; }
function setActiveId(id){ localStorage.setItem(ACTIVE_KEY, id); }
function getProfileKey(id){ return `r2d2_v1_${id}`; }

function loadProfile(id){
  if(!id) return buildDefaults();
  try{ const s=localStorage.getItem(getProfileKey(id)); if(s) return JSON.parse(s); }catch{}
  return buildDefaults();
}
function saveProfile(id, data){
  if(!id) return;
  try{ localStorage.setItem(getProfileKey(id), JSON.stringify(data)); }catch{}
}

// ── Login Page ────────────────────────────────────────────────────────────────
function LoginPage({onLogin}){
  const [accounts, setAccounts] = useState(loadAccounts);
  const [mode, setMode] = useState(accounts.length === 0 ? 'create' : 'list');
  const [form, setForm] = useState({name:'', pin:''});
  const [pinConfirm, setPinConfirm] = useState('');
  const [err, setErr] = useState('');
  const [unlockId, setUnlockId] = useState(null);
  const [enteredPin, setEnteredPin] = useState('');

  const createAccount = () => {
    if(!form.name.trim()){ setErr('Name required'); return; }
    if(form.pin && form.pin !== pinConfirm){ setErr('PINs do not match'); return; }
    const id = uid();
    const acc = { id, name: form.name.trim(), pin: form.pin||'', created: Date.now(), avatar: form.name.trim()[0].toUpperCase() };
    const updated = [...accounts, acc];
    saveAccounts(updated);
    setAccounts(updated);
    setActiveId(id);
    onLogin(id, acc.name);
  };

  const loginDirect = (acc) => {
    if(acc.pin){ setUnlockId(acc.id); setEnteredPin(''); setErr(''); return; }
    setActiveId(acc.id);
    onLogin(acc.id, acc.name);
  };

  const unlockPin = () => {
    const acc = accounts.find(a=>a.id===unlockId);
    if(!acc) return;
    if(enteredPin === acc.pin){ setActiveId(acc.id); onLogin(acc.id, acc.name); }
    else { setErr('Wrong PIN'); setEnteredPin(''); }
  };

  const deleteAccount = (id) => {
    if(!window.confirm('Delete this account and all its data?')) return;
    localStorage.removeItem(getProfileKey(id));
    const updated = accounts.filter(a=>a.id!==id);
    saveAccounts(updated);
    setAccounts(updated);
    if(updated.length === 0) setMode('create');
  };

  const COLORS = ['#f59e0b','#06b6d4','#22c55e','#a78bfa','#f97316','#ec4899'];

  return(
    <div style={{minHeight:'100vh',background:'#090c11',display:'flex',alignItems:'center',justifyContent:'center',padding:20,
      backgroundImage:'radial-gradient(ellipse 70% 40% at 50% -10%,rgba(245,158,11,0.1) 0%,transparent 60%)'}}>
      <div style={{width:'100%',maxWidth:420}}>
        {/* Logo */}
        <div style={{textAlign:'center',marginBottom:36}}>
          <div style={{width:56,height:56,borderRadius:16,background:'linear-gradient(135deg,#f59e0b,#f97316)',display:'inline-flex',alignItems:'center',justifyContent:'center',fontSize:28,marginBottom:12,boxShadow:'0 8px 32px rgba(245,158,11,0.4)'}}>⚡</div>
          <div style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:26,color:'#f1f5f9',letterSpacing:'-0.03em'}}>R2D2</div>
          <div style={{fontFamily:"'DM Mono',monospace",fontSize:10,color:'rgba(241,245,249,0.4)',letterSpacing:'0.14em',marginTop:4}}>YOUR LIFE OS</div>
        </div>

        {/* PIN unlock overlay */}
        {unlockId&&(
          <div style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:16,padding:28}}>
            <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:16,fontWeight:600,color:'#f1f5f9',marginBottom:6,textAlign:'center'}}>
              Enter PIN
            </div>
            <div style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:'rgba(241,245,249,0.4)',textAlign:'center',marginBottom:20}}>
              {accounts.find(a=>a.id===unlockId)?.name}
            </div>
            <input type="password" maxLength={6} value={enteredPin} onChange={e=>setEnteredPin(e.target.value)} onKeyDown={e=>e.key==='Enter'&&unlockPin()}
              placeholder="••••••" autoFocus
              style={{width:'100%',background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:10,padding:'12px 16px',color:'#f1f5f9',fontFamily:"'DM Mono',monospace",fontSize:18,textAlign:'center',outline:'none',letterSpacing:'0.2em',boxSizing:'border-box',marginBottom:12}}/>
            {err&&<div style={{color:'#ef4444',fontFamily:"'DM Mono',monospace",fontSize:11,textAlign:'center',marginBottom:10}}>{err}</div>}
            <div style={{display:'flex',gap:8}}>
              <button onClick={()=>{setUnlockId(null);setErr('');}} style={{flex:1,background:'transparent',border:'1px solid rgba(255,255,255,0.1)',borderRadius:8,padding:'10px',cursor:'pointer',color:'rgba(241,245,249,0.5)',fontFamily:"'DM Sans',sans-serif",fontSize:13}}>Back</button>
              <button onClick={unlockPin} style={{flex:2,background:'rgba(245,158,11,0.15)',border:'1px solid rgba(245,158,11,0.4)',borderRadius:8,padding:'10px',cursor:'pointer',color:'#f59e0b',fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600}}>Unlock</button>
            </div>
          </div>
        )}

        {/* Account list */}
        {!unlockId && mode==='list' && (
          <div>
            <div style={{fontFamily:"'DM Mono',monospace",fontSize:9,color:'rgba(241,245,249,0.35)',letterSpacing:'0.14em',marginBottom:12}}>ACCOUNTS</div>
            <div style={{display:'flex',flexDirection:'column',gap:8,marginBottom:16}}>
              {accounts.map((acc,i)=>(
                <div key={acc.id} style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:12,padding:'14px 16px',display:'flex',alignItems:'center',gap:12,cursor:'pointer',transition:'all .18s'}}
                  onClick={()=>loginDirect(acc)}
                  onMouseOver={e=>e.currentTarget.style.borderColor='rgba(245,158,11,0.4)'}
                  onMouseOut={e=>e.currentTarget.style.borderColor='rgba(255,255,255,0.1)'}>
                  <div style={{width:38,height:38,borderRadius:10,background:`linear-gradient(135deg,${COLORS[i%COLORS.length]},${COLORS[(i+1)%COLORS.length]})`,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:15,color:'#000',flexShrink:0}}>{acc.avatar}</div>
                  <div style={{flex:1}}>
                    <div style={{fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:14,color:'#f1f5f9'}}>{acc.name}</div>
                    <div style={{fontFamily:"'DM Mono',monospace",fontSize:9,color:'rgba(241,245,249,0.35)',marginTop:2}}>{acc.pin?'🔒 PIN protected':'No PIN'}</div>
                  </div>
                  <div style={{color:'rgba(241,245,249,0.3)',fontSize:16}}>→</div>
                </div>
              ))}
            </div>
            <button onClick={()=>{setMode('create');setErr('');setForm({name:'',pin:''});setPinConfirm('');}}
              style={{width:'100%',background:'transparent',border:'1px dashed rgba(255,255,255,0.15)',borderRadius:10,padding:'12px',cursor:'pointer',color:'rgba(241,245,249,0.4)',fontFamily:"'DM Sans',sans-serif",fontSize:13,transition:'all .15s'}}
              onMouseOver={e=>{e.currentTarget.style.borderColor='rgba(245,158,11,0.4)';e.currentTarget.style.color='#f59e0b';}}
              onMouseOut={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.15)';e.currentTarget.style.color='rgba(241,245,249,0.4)';}}>
              + Create new account
            </button>
          </div>
        )}

        {/* Create account form */}
        {!unlockId && mode==='create' && (
          <div style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:16,padding:28}}>
            <div style={{fontFamily:"'DM Mono',monospace",fontSize:9,color:'rgba(241,245,249,0.35)',letterSpacing:'0.14em',marginBottom:20}}>NEW ACCOUNT</div>
            <div style={{marginBottom:14}}>
              <div style={{fontFamily:"'DM Mono',monospace",fontSize:9,color:'rgba(241,245,249,0.5)',marginBottom:6,letterSpacing:'0.1em'}}>YOUR NAME</div>
              <input value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} placeholder="e.g. Raman, Karthik..." autoFocus
                style={{width:'100%',background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:8,padding:'10px 14px',color:'#f1f5f9',fontFamily:"'DM Sans',sans-serif",fontSize:14,outline:'none',boxSizing:'border-box'}}/>
            </div>
            <div style={{marginBottom:14}}>
              <div style={{fontFamily:"'DM Mono',monospace",fontSize:9,color:'rgba(241,245,249,0.5)',marginBottom:6,letterSpacing:'0.1em'}}>PIN (optional)</div>
              <input type="password" maxLength={6} value={form.pin} onChange={e=>setForm(p=>({...p,pin:e.target.value}))} placeholder="Leave blank for no PIN"
                style={{width:'100%',background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:8,padding:'10px 14px',color:'#f1f5f9',fontFamily:"'DM Mono',monospace",fontSize:14,outline:'none',letterSpacing:'0.1em',boxSizing:'border-box'}}/>
            </div>
            {form.pin&&(
              <div style={{marginBottom:14}}>
                <div style={{fontFamily:"'DM Mono',monospace",fontSize:9,color:'rgba(241,245,249,0.5)',marginBottom:6,letterSpacing:'0.1em'}}>CONFIRM PIN</div>
                <input type="password" maxLength={6} value={pinConfirm} onChange={e=>setPinConfirm(e.target.value)} placeholder="Re-enter PIN" onKeyDown={e=>e.key==='Enter'&&createAccount()}
                  style={{width:'100%',background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:8,padding:'10px 14px',color:'#f1f5f9',fontFamily:"'DM Mono',monospace",fontSize:14,outline:'none',letterSpacing:'0.1em',boxSizing:'border-box'}}/>
              </div>
            )}
            {err&&<div style={{color:'#ef4444',fontFamily:"'DM Mono',monospace",fontSize:11,marginBottom:12}}>{err}</div>}
            <div style={{display:'flex',gap:8}}>
              {accounts.length>0&&<button onClick={()=>{setMode('list');setErr('');}} style={{flex:1,background:'transparent',border:'1px solid rgba(255,255,255,0.1)',borderRadius:8,padding:'11px',cursor:'pointer',color:'rgba(241,245,249,0.5)',fontFamily:"'DM Sans',sans-serif",fontSize:13}}>Cancel</button>}
              <button onClick={createAccount} style={{flex:2,background:'rgba(245,158,11,0.15)',border:'1px solid rgba(245,158,11,0.4)',borderRadius:8,padding:'11px',cursor:'pointer',color:'#f59e0b',fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600,transition:'all .15s'}}
                onMouseOver={e=>{e.currentTarget.style.background='rgba(245,158,11,0.25)';}}
                onMouseOut={e=>{e.currentTarget.style.background='rgba(245,158,11,0.15)';}}>
                Create Account →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App(){
  const[activeId,setActiveId]=useState(()=>getActiveId());
  const[page,setPage]      =useState('dashboard');
  const[data,setData]      =useState(()=>{
    const id=getActiveId();
    const d=loadProfile(id);
    if(!d.moodLog)      d.moodLog={};
    if(!d.pomSessions)  d.pomSessions=[];
    if(!d.supplements)  d.supplements=SUPPS_DEFAULT;
    if(!d.suppCells)    d.suppCells={};
    if(!d.foodLog)      d.foodLog={};
    if(!d.lectures)     d.lectures=[];
    if(!d.exams)        d.exams=[];
    if(!d.photos)       d.photos=[];
    if(!d.nuCells)      d.nuCells={};
    if(!d.customRoutines) d.customRoutines=[];
    if(!d.modules)      d.modules={};
    ['habits','academics','workout','body','goals','nutrition','selfCare','recovery','discipline','analytics','aiCoach','mood','pomodoro','schedule'].forEach(k=>{if(d.modules[k]===undefined)d.modules[k]=true;});
    return d;
  });
  const[modal,setModal]    =useState(null);
  const[mobile,setMobile]  =useState(false);
  const[sideOpen,setSideOpen]=useState(false);
  const[showOnboarding,setShowOnboarding]=useState(()=>{
    const id=getActiveId();
    if(!id) return false;
    const d=loadProfile(id);
    return !d.user?.name;
  });
  const handleLogin=(id,name)=>{
    setActiveId(id);
    const d=loadProfile(id);
    ['moodLog','pomSessions','suppCells','foodLog','nuCells'].forEach(k=>{if(!d[k])d[k]={};});
    ['lectures','exams','photos','pomSessions'].forEach(k=>{if(!d[k])d[k]=[];});
    if(!d.supplements) d.supplements=SUPPS_DEFAULT;
    if(!d.modules) d.modules={};
    ['habits','academics','workout','body','goals','nutrition','selfCare','recovery','discipline','analytics','aiCoach','mood','pomodoro','schedule'].forEach(k=>{if(d.modules[k]===undefined)d.modules[k]=true;});
    if(!d.user?.name) d.user={...d.user,name};
    setData(d);
    setPage('dashboard');
    setShowOnboarding(!d.user?.name);
  };
  const handleLogout=()=>{localStorage.removeItem(ACTIVE_KEY);setActiveId(null);setPage('dashboard');};
  const completeOnboarding=(name,goal)=>{update({user:{...data.user,name:name.trim(),goal}});setShowOnboarding(false);};
  useEffect(()=>{const c=()=>setMobile(window.innerWidth<768);c();window.addEventListener('resize',c);return()=>window.removeEventListener('resize',c);},[]);
  useEffect(()=>{if(activeId)saveProfile(activeId,data);},[data,activeId]);

  const update=useCallback(patch=>setData(prev=>({...prev,...patch})),[]);
  const doAction=act=>{
    if(act==='addHabit'){setModal('addHabit');return;}
    if(act==='weight'){setModal('weight');return;}
    if(act==='workout'){setPage('workout');return;}
    if(act==='tickToday'){setPage('habits');return;}
    if(act==='addSubject'){setPage('academics');return;}
  };

  const renderPage=()=>{
    switch(page){
      case 'dashboard': return<Dashboard    data={data} onAction={doAction} setPage={setPage}/>;
      case 'habits':    return<HabitsPage   data={data} onUpdate={update}/>;
      case 'academics': return<AcademicsPage data={data} onUpdate={update}/>;
      case 'workout':   return<WorkoutPage  data={data} onUpdate={update}/>;
      case 'body':      return<BodyPage     data={data} onUpdate={update}/>;
      case 'selfCare':  return<SelfCarePage data={data} onUpdate={update}/>;
      case 'recovery':  return<RecoveryPage data={data} onUpdate={update}/>;
      case 'discipline':return<DisciplinePage data={data} onUpdate={update}/>;
      case 'goals':     return<GoalsPage    data={data} onUpdate={update}/>;
      case 'calendar':  return<CalendarPage data={data} setPage={setPage}/>;
      case 'analytics': return<AnalyticsPage data={data}/>;
      case 'nutrition': return<NutritionPage data={data} onUpdate={update}/>;
      case 'aiCoach':   return<AICoachPage   data={data}/>;
      case 'mood':       return<MoodPage        data={data} onUpdate={update}/>;
      case 'pomodoro':   return<PomodoroPage    data={data} onUpdate={update}/>;
      case 'schedule':   return<SchedulePage    data={data} onUpdate={update}/>;
      case 'settings':   return<SettingsPage    data={data} onUpdate={update}/>;
      default:          return<Dashboard    data={data} onAction={doAction} setPage={setPage}/>;
    }
  };

  const logout=()=>{clearSession();setAccountId(null);setPage('dashboard');setData(buildDefaults());};

  if(!accountId) return <AuthPage onLogin={(id,d)=>{setAccountId(id);setData(d);}}/>

  
  if(!activeId) return(<><GlobalStyles/><LoginPage onLogin={handleLogin}/></>);
  return(<>
    <GlobalStyles/>
    {showOnboarding&&<OnboardingModal onComplete={completeOnboarding}/>}
    <div style={{display:'flex',minHeight:'100vh',background:'#05060a'}}>
      {!mobile&&<div style={{width:224,flexShrink:0}}/>}
      <Sidebar page={page} setPage={setPage} modules={data.modules} mobile={mobile} open={sideOpen} onClose={()=>setSideOpen(false)} userName={data.user?.name} onLogout={handleLogout}/>
      <main style={{flex:1,minHeight:'100vh',overflowY:'auto'}}>
        {mobile&&(<div className="glass" style={{position:'sticky',top:0,borderBottom:`1px solid ${T.border}`,padding:'12px 16px',display:'flex',alignItems:'center',gap:12,zIndex:30}}>
          <button onClick={()=>setSideOpen(true)} style={{background:'rgba(255,255,255,0.06)',border:`1px solid ${T.border}`,color:T.text,cursor:'pointer',fontSize:16,lineHeight:1,padding:'5px 8px',borderRadius:7}}>☰</button>
          <div style={{width:26,height:26,borderRadius:7,background:'linear-gradient(135deg,#f59e0b,#fb923c)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,boxShadow:'0 2px 8px rgba(245,158,11,0.4)'}}>⚡</div>
          <span style={{fontFamily:T.sans,fontWeight:700,fontSize:14,color:T.text,letterSpacing:'-0.02em'}}>R2D2</span>
        </div>)}
        {renderPage()}
      </main>
    </div>

    {/* Quick modals — proper components, no hooks in IIFEs */}
    {modal==='addHabit'&&<AddHabitModal data={data} update={update} onClose={()=>setModal(null)}/>}
    {modal==='weight'  &&<WeightModal   data={data} update={update} onClose={()=>setModal(null)}/>}
  </>);
}
