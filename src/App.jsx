import React,{useState,useMemo,useEffect} from "react";
import bundled from "../public/data.json";
import {REMOTE_DATA_URL} from "./config.js";
const h=React.createElement,KEY="fsplan.v2";
let D=bundled,N=D.length;
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const save=s=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
const FS=["Learn the topic (docs or video)","Code along","Build your own example","Practice task, then revise your notes"];
const EN=["Learn the 4-5 sentences","Read the paragraph aloud 3 times","Listening and shadowing (20 min)","Speak with AI in voice mode","Record yourself, write 5 sentences"];
const WD=[["06:00","06:30","Wake up, drink water, stretch","🌅"],["06:30","08:30","Gym (2 hours)","🏋️"],["08:30","09:00","Bath and get ready","🚿"],["09:00","09:30","Breakfast","🍳"],["09:30","10:00","Go to the library (walk if you can)","🚶"],["10:00","10:30","Talk in English (friend or AI voice mode)","🗣️"],["10:30","12:30","Full-stack: learn and code along","💻"],["12:30","12:45","Break","☕"],["12:45","13:30","Full-stack: build your own example","💻"],["13:30","14:30","Lunch and rest","🍽️"],["14:30","16:30","Full-stack: practice task or project","💻"],["16:30","17:00","Revise notes and tick your tasks","📝"],["17:00","18:00","Nature walk or short travel to refresh your mind","🌳"],["18:00","18:30","Snack and rest","🍎"],["18:30","20:30","English study (2 hours)","📚"],["20:30","21:15","Dinner","🍛"],["21:15","21:45","Free time or family","🏠"],["21:45","22:00","Plan tomorrow, get ready to sleep","😴"]];
const SU=[["06:00","08:00","Wake up, light gym or yoga","🏋️"],["08:00","10:00","Bath, breakfast, family time","🍳"],["10:00","10:30","Optional: talk in English (30 min)","🗣️"],["10:30","17:00","Rest day: trip, nature, friends, hobbies","🌳"],["17:00","20:00","Relax, dinner, prepare your week","🍛"],["20:00","22:00","Light reading, sleep early","😴"]];
const card="rounded-2xl bg-white dark:bg-slate-800 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 p-4";
const btn="rounded-lg px-3 py-2 text-sm font-medium ring-1 ring-slate-300 dark:ring-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40";
const pbtn="rounded-lg px-3 py-2 text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700";
const pd=s=>{const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c)};
const fmt=d=>d.toLocaleDateString("en-GB",{weekday:"short",day:"2-digit",month:"short",year:"numeric"});
function mkDates(start){const o=[];let d=pd(start);for(let i=0;i<N;i++){while(d.getDay()===0)d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);o.push(d);d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)}return o}
const lvl=n=>n<=30?"A2 and I want to reach B1":n<=60?"A2+ to B1 and I want to reach a solid B1":n<=75?"B1 and I want to move towards B2":"B1+ and I want to reach B2";
const pct=(dn,n)=>{let c=0;FS.forEach((_,i)=>dn[n+":f"+i]&&c++);EN.forEach((_,i)=>dn[n+":e"+i]&&c++);return Math.round(c/(FS.length+EN.length)*100)};
function Bar({v,c}){return h("div",{className:"h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700"},h("div",{className:"h-2 rounded-full "+(c||"bg-indigo-600"),style:{width:v+"%"}}))}
function Prompt({label,text}){const[ok,setOk]=useState(false);
 const copy=async()=>{try{await navigator.clipboard.writeText(text);setOk(true);setTimeout(()=>setOk(false),1800)}catch(e){}};
 return h("details",{className:"rounded-lg ring-1 ring-slate-200 dark:ring-slate-700 mt-2"},h("summary",{className:"cursor-pointer px-3 py-2 text-sm font-medium"},"AI prompt: "+label),
  h("div",{className:"p-3 pt-0"},h("textarea",{readOnly:true,value:text,rows:6,onFocus:e=>e.target.select(),className:"w-full rounded-md bg-slate-100 dark:bg-slate-900 p-2 text-xs"}),h("button",{onClick:copy,className:pbtn+" mt-2"},ok?"Copied!":"Copy prompt")))}
function Tasks({n,pre,list,done,toggle}){return h("ul",{className:"mt-3 space-y-1"},list.map((t,i)=>{const k=n+":"+pre+i,on=!!done[k];
 return h("li",{key:k},h("label",{className:"flex items-start gap-3 rounded-lg p-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700"},h("input",{type:"checkbox",checked:on,onChange:()=>toggle(k),className:"mt-1 h-5 w-5 accent-indigo-600"}),h("span",{className:on?"line-through text-slate-400":""},t)))}))}
function DayView({x,date,done,toggle,go,isToday,rest}){const[tab,setTab]=useState("fs"),e=x.en,l=lvl(x.n);
 const P=[["read aloud and learn words","My English level is "+l+". I want to practise reading aloud. Here is my text about '"+e.rt+"': \""+e.para+"\" Please: 1) Explain the 6 hardest words in simple English. 2) Show me how to say the 5 hardest words. 3) Ask me 3 easy questions about the text, one at a time, and correct my answers."],["speaking practice (voice mode)","Act as a friendly English teacher. My level is "+l+". Today's speaking topic is '"+e.sp+"'. Ask me one simple question at a time and wait for my answer. Speak slowly. After each answer, correct my grammar and give me one better sentence to repeat. After 10 questions, tell me my 3 most common mistakes and give me a score out of 10."]];
 return h("div",null,
  h("div",{className:"flex items-center justify-between gap-2 mb-4"},h("button",{className:btn,onClick:()=>go(x.n-1),disabled:x.n<=1},"Previous"),h("div",{className:"text-center"},h("div",{className:"text-lg font-bold"},"Day "+x.n+" of "+N),h("div",{className:"text-sm text-slate-500 dark:text-slate-400"},fmt(date)+(isToday?" (today)":""))),h("button",{className:btn,onClick:()=>go(x.n+1),disabled:x.n>=N},"Next")),
  rest&&h("div",{className:"mb-4 rounded-xl bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100 p-3 text-sm"},"Today is Sunday, your rest day. Enjoy it. Below is the next study day."),
  h("div",{className:"mb-4"},h("div",{className:"flex justify-between text-sm mb-1"},h("span",null,"Day progress"),h("span",null,pct(done,x.n)+"%")),h(Bar,{v:pct(done,x.n),c:"bg-emerald-500"})),
  h("div",{className:"flex gap-2 mb-4 md:hidden"},["fs","en"].map(t=>h("button",{key:t,onClick:()=>setTab(t),className:"flex-1 "+btn+(tab===t?" bg-indigo-600 text-white":"")},t==="fs"?"Full-stack":"English"))),
  h("div",{className:"grid gap-4 md:grid-cols-2"},
   h("section",{className:card+(tab==="fs"?"":" hidden md:block")},
    h("span",{className:"inline-block rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100 px-3 py-1 text-xs font-semibold"},x.ph),
    h("h2",{className:"mt-2 text-lg font-bold"},x.short),
    h("p",{className:"mt-2 text-sm"},h("b",null,"Learn: "),x.topics),h("p",{className:"mt-2 text-sm"},h("b",null,"Practice: "),x.prac),h("p",{className:"mt-2 text-sm"},h("b",null,"Key words: "),x.terms),
    h("a",{href:x.docs,target:"_blank",rel:"noopener noreferrer",className:"mt-2 inline-block text-sm text-indigo-600 dark:text-indigo-300 underline break-all"},"Official docs: "+x.docs),
    h(Tasks,{n:x.n,pre:"f",list:FS,done,toggle}),h(Prompt,{label:"learn today's topic",text:x.lp})),
   h("section",{className:card+(tab==="en"?"":" hidden md:block")},
    h("span",{className:"inline-block rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100 px-3 py-1 text-xs font-semibold"},"English, 6:30-8:30 PM"),
    h("h2",{className:"mt-2 text-lg font-bold"},e.rt),
    h("p",{className:"mt-2 text-sm"},h("b",null,"Speak about: "),e.sp),h("p",{className:"mt-1 text-sm"},h("b",null,"Pattern: "),e.pat),
    h("ol",{className:"mt-2 list-decimal pl-5 text-sm space-y-1"},e.sents.map((s,i)=>h("li",{key:i},s))),
    h("div",{className:"mt-3 rounded-lg bg-slate-100 dark:bg-slate-900 p-3 text-sm leading-relaxed"},h("div",{className:"font-semibold mb-1"},"Read aloud (3 times, slowly)"),e.para),
    h(Tasks,{n:x.n,pre:"e",list:EN,done,toggle}),P.map(p=>h(Prompt,{key:p[0],label:p[0],text:p[1]})))))}
function Routine(){const now=new Date(),m=now.getHours()*60+now.getMinutes(),su=now.getDay()===0,t=s=>+s.slice(0,2)*60+ +s.slice(3);
 const Col=(title,rows,live)=>h("div",{className:card},h("h3",{className:"font-bold mb-2"},title),rows.map(([a,b,x,ic])=>{const on=live&&m>=t(a)&&m<t(b);return h("div",{key:a,className:"flex gap-3 items-center rounded-lg px-2 py-2 "+(on?"bg-indigo-100 dark:bg-indigo-900/50 ring-1 ring-indigo-400":"")},h("span",{className:"text-xl"},ic),h("div",null,h("div",{className:"text-xs text-slate-500 dark:text-slate-400"},a+" - "+b),h("div",{className:"text-sm font-medium"},x)))}));
 return h("div",null,h("p",{className:"text-sm text-slate-600 dark:text-slate-300 mb-3"},"Your daily routine from 6 AM to 10 PM. The block for the current time is highlighted."),h("div",{className:"grid gap-4 md:grid-cols-2"},Col("Monday to Saturday",WD,!su),Col("Sunday (rest day)",SU,su)))}
function Plan({dates,done,open,today}){return h("div",{className:"grid gap-2 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"},D.map(d=>{const p=pct(done,d.n);
 return h("button",{key:d.n,onClick:()=>open(d.n),className:"text-left rounded-xl p-3 ring-1 "+(d.n===today?"ring-indigo-500 ":"ring-slate-200 dark:ring-slate-700 ")+(p===100?"bg-emerald-50 dark:bg-emerald-900/30":"bg-white dark:bg-slate-800")},
  h("div",{className:"flex justify-between text-xs text-slate-500 dark:text-slate-400"},h("span",null,"Day "+d.n),h("span",null,dates[d.n-1].toLocaleDateString("en-GB",{day:"2-digit",month:"short"}))),
  h("div",{className:"mt-1 text-sm font-semibold leading-snug"},d.short),h("div",{className:"text-xs text-slate-500 dark:text-slate-400 leading-snug"},d.en.rt),h("div",{className:"mt-2"},h(Bar,{v:p,c:p===100?"bg-emerald-500":"bg-indigo-600"})))}))}
function Prog({state,setState,dates,today}){const[bk,setBk]=useState("");const dn=state.done,dp=D.map(d=>pct(dn,d.n)),full=dp.filter(v=>v===100).length;
 const avg=f=>Math.round(D.reduce((a,d)=>{let c=0;const L=f==="f"?FS:EN;L.forEach((_,i)=>dn[d.n+":"+f+i]&&c++);return a+c/L.length*100},0)/N);
 let streak=0;for(let i=today-1;i>=0;i--){if(dp[i]===100)streak++;else if(i!==today-1)break}
 const S=(a,b)=>h("div",{className:card},h("div",{className:"text-2xl font-bold"},a),h("div",{className:"text-xs text-slate-500 dark:text-slate-400"},b));
 return h("div",{className:"space-y-4"},h("div",{className:"grid grid-cols-3 gap-3"},S(Math.round(dp.reduce((a,b)=>a+b,0)/N)+"%","Overall"),S(full+" / "+N,"Days done"),S(streak,"Day streak")),
  h("div",{className:card},h("div",{className:"flex justify-between text-sm mb-1"},h("span",null,"Full-stack"),h("span",null,avg("f")+"%")),h(Bar,{v:avg("f")}),h("div",{className:"flex justify-between text-sm mb-1 mt-4"},h("span",null,"English"),h("span",null,avg("e")+"%")),h(Bar,{v:avg("e"),c:"bg-emerald-500"})),
  h("div",{className:card},h("label",{className:"text-sm"},"Start date: ",h("input",{type:"date",value:state.start,onChange:e=>e.target.value&&setState({...state,start:e.target.value}),className:"ml-2 rounded-md bg-slate-100 dark:bg-slate-900 p-1"})),
   h("p",{className:"text-xs text-slate-500 dark:text-slate-400 mt-2"},"Sundays are rest days. Finish date: "+fmt(dates[N-1])+". Progress is saved in this browser."),
   h("p",{className:"text-sm mt-3"},"Move progress between your phone and laptop: copy this code, paste it on the other device, then press Restore."),h("textarea",{readOnly:true,rows:3,value:JSON.stringify(state),onFocus:e=>e.target.select(),className:"w-full mt-2 rounded-md bg-slate-100 dark:bg-slate-900 p-2 text-xs"}),h("textarea",{rows:2,placeholder:"Paste code here",value:bk,onChange:e=>setBk(e.target.value),className:"w-full mt-2 rounded-md bg-slate-100 dark:bg-slate-900 p-2 text-xs"}),h("button",{className:pbtn+" mt-2 mr-2",onClick:()=>{try{const o=JSON.parse(bk);if(o&&o.done&&o.start){setState(o);setBk("")}}catch(e){alert("This code is not valid.")}}},"Restore"),h("button",{className:btn+" mt-3",onClick:()=>{if(confirm("Reset all progress?"))setState({start:state.start,done:{}})}},"Reset progress")))}
function App(){const[data,setData]=useState(()=>{if(REMOTE_DATA_URL){try{const c=JSON.parse(localStorage.getItem("fsplan.data"));if(Array.isArray(c)&&c.length)return c}catch(e){}}return bundled});
 D=data;N=data.length;
 useEffect(()=>{if(!REMOTE_DATA_URL)return;fetch(REMOTE_DATA_URL+"?t="+Date.now()).then(r=>r.json()).then(j=>{if(Array.isArray(j)&&j.length){try{localStorage.setItem("fsplan.data",JSON.stringify(j))}catch(e){}setData(j)}}).catch(()=>{})},[]);
 const init=load(),[state,setS]=useState({start:init.start||"2026-11-26",done:init.done||{}}),[tab,setTab]=useState("today"),[day,setDay]=useState(null);
 const setState=s=>{setS(s);save(s)},dates=useMemo(()=>mkDates(state.start),[state.start]);
 const now=new Date(),t0=new Date(now.getFullYear(),now.getMonth(),now.getDate());let ti=0;dates.forEach((d,i)=>{if(d<=t0)ti=i});
 const rest=t0.getDay()===0&&t0>=dates[0]&&t0<=dates[N-1];if(rest)ti=Math.min(ti+1,N-1);
 const cur=day||ti+1,go=n=>{setDay(Math.max(1,Math.min(N,n)));setTab("today");window.scrollTo(0,0)},toggle=k=>setState({...state,done:{...state.done,[k]:!state.done[k]}});
 const T=[["today","Today"],["routine","Routine"],["plan","90 Days"],["prog","Progress"]];
 const Nav=c=>h("nav",{className:c},T.map(([k,l])=>h("button",{key:k,onClick:()=>{setTab(k);if(k==="today")setDay(null)},className:"px-3 py-2 text-sm font-medium rounded-lg "+(tab===k?"bg-indigo-600 text-white":"hover:bg-slate-100 dark:hover:bg-slate-700")},l)));
 return h("div",{className:"min-h-screen pb-24 md:pb-8"},
  h("header",{className:"sticky top-0 z-10 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-700"},h("div",{className:"mx-auto max-w-6xl px-4 py-3 flex items-center justify-between"},h("h1",{className:"text-base sm:text-lg font-bold"},"90-Day Full-Stack + English"),Nav("hidden md:flex gap-1"))),
  h("main",{className:"mx-auto max-w-6xl px-4 py-4"},tab==="today"&&h(DayView,{x:D[cur-1],date:dates[cur-1],done:state.done,toggle,go,isToday:cur-1===ti&&!day&&!rest&&t0>=dates[0],rest:rest&&!day}),tab==="routine"&&h(Routine),tab==="plan"&&h(Plan,{dates,done:state.done,open:go,today:ti+1}),tab==="prog"&&h(Prog,{state,setState,dates,today:ti})),
  h("div",{className:"md:hidden fixed bottom-0 inset-x-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700",style:{paddingBottom:"env(safe-area-inset-bottom,0px)"}},Nav("flex justify-around p-2")))}
export default App;