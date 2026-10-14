import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import { ArrowRight, AudioLines, Brain, Boxes, CalendarDays, CheckCircle2, ChevronDown, ClipboardList, Database, LoaderCircle, Mic, Sparkles, Target, TriangleAlert, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PortfolioGetGuidanceCard, PortfolioPositioning, PortfolioProjects } from "@/components/portfolio-sections";
import type { BlueprintMetadata } from "@shared/schema";

const icons = [Sparkles, Target, ClipboardList, Brain, Database, Boxes, AudioLines, TriangleAlert, CalendarDays, CheckCircle2, ArrowRight];
const accents = ["#4C7FF0","#F0B93C","#60A5FA","#C9A86A"];
const examples = [
  "I run a commercial office cleaning company. I want an agentic AI app that captures building details, creates a rule-based cost estimate, and drafts a proposal for my review.",
  "I manage hotel meeting rooms and events. I want an agentic AI app that captures event requirements, checks room availability, estimates preliminary pricing, and drafts a proposal.",
  "I run a CPA firm. I want an agentic AI app that collects client business details, estimates fees from my firm's pricing tiers, and drafts an engagement letter summary for review.",
];

function InlineMarkdown({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2,-2)}</strong> : part)}</>;
}

export function BlueprintSections({ markdown }: { markdown: string }) {
  const sections = markdown.split(/^##\s*/m).map(s => s.trim()).filter(Boolean).map(s => {
    const [title, ...body] = s.split("\n");
    return { title: title.trim(), body: body.join("\n").trim() };
  });
  const cards = sections.length ? sections : [{ title: "Your Agentic AI App Blueprint", body: markdown }];
  return <div className="space-y-4">{cards.map((section,i) => {
    const Icon = icons[i % icons.length];
    const paragraphs = section.body.split(/\n\s*\n/).filter(Boolean);
    return <details key={`${i}-${section.title}`} open className="group overflow-hidden rounded-2xl border border-slate-700 bg-[#111c2d] shadow-lg">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 text-white">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{backgroundColor:`${accents[i%accents.length]}22`,color:accents[i%accents.length]}}><Icon size={18}/></span>
        <span className="flex-1 font-semibold">{section.title}</span><ChevronDown className="transition-transform group-open:rotate-180" size={18}/>
      </summary>
      <div className="space-y-3 px-5 pb-5 text-sm leading-relaxed text-slate-300">{paragraphs.map((block,j) => {
        const lines = block.split("\n").filter(Boolean);
        if (lines.every(line => /^[-*]\s|^\d+[.)]\s/.test(line))) {
          const ordered = /^\d+[.)]\s/.test(lines[0]);
          const List = ordered ? "ol" : "ul";
          return <List key={j} className={ordered ? "list-decimal space-y-1 pl-5" : "list-disc space-y-1 pl-5"}>{lines.map((line,k)=><li key={k}><InlineMarkdown text={line.replace(/^([-*]|\d+[.)])\s+/,"")}/></li>)}</List>;
        }
        return <p key={j}>{lines.map((line,k)=><span key={k}>{k>0&&<br/>}<InlineMarkdown text={line}/></span>)}</p>;
      })}</div>
    </details>;
  })}</div>;
}

function SiteNav() {
  return <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-4 sm:px-6">
    <a href="/" className="shrink-0 text-sm font-extrabold text-slate-900 no-underline sm:text-xl">Workforce Mentor</a>
    <div className="hidden items-center gap-6 md:flex"><a href="/#smb-integration" className="text-sm text-slate-700">AI Integration Services</a><a href="/about" className="text-sm text-slate-700">About</a><a href="/portfolio" className="text-sm text-slate-700">Portfolio</a><a href="/blueprint" className="text-sm font-semibold text-[#315FC0]">Agentic AI App Blueprint</a><a href="/#signup" className="rounded-md border border-slate-900 px-4 py-2 text-sm font-semibold text-slate-900">Join Waitlist</a></div>
    <div className="flex items-center gap-1 md:hidden"><a href="/about" className="text-[10px] text-slate-700">About</a><a href="/portfolio" className="text-[10px] text-slate-700">Portfolio</a><a href="/blueprint" className="whitespace-nowrap text-[10px] font-semibold text-[#315FC0]">Design an Agentic AI App</a><a href="/#signup" className="rounded border border-slate-900 px-2 py-1 text-[10px] text-slate-900">Join</a></div>
  </div></nav>;
}
function SiteFooter() {
  return <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-500"><div className="flex flex-wrap justify-center gap-5"><a href="/" className="text-slate-400">Home</a><a href="/about" className="text-slate-400">About</a><a href="/portfolio" className="text-slate-400">Portfolio</a><a href="/blueprint" className="text-slate-400">Agentic AI App Blueprint</a><a href="/privacy" className="text-slate-400">Privacy Policy</a></div><p className="mt-3">© 2026 Workforce Mentor Inc. All rights reserved.</p></footer>;
}
function AppFrame({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#0B1120] font-sans text-slate-300"><SiteNav/>{children}<SiteFooter/></div>;
}

export default function Blueprint() {
  const [form,setForm]=useState({name:"",organization:"",email:"",workflow:"",industry:"",constraints:""});
  const [errors,setErrors]=useState<Record<string,string>>({});
  const [busy,setBusy]=useState<""|"generate"|"improve">("");
  const [listening,setListening]=useState(false);
  const [message,setMessage]=useState("");
  const [result,setResult]=useState<{blueprint:string;id:string}|null>(null);
  const update=(key:string,value:string)=>setForm(old=>({...old,[key]:value}));
  useEffect(()=>()=>{(window as any).__blueprintRecognition?.stop?.();},[]);
  function dictate() {
    const w=window as any; const Recognition=w.SpeechRecognition||w.webkitSpeechRecognition;
    if (!Recognition) { setMessage("Voice dictation is not supported in this browser. Try Chrome or Edge."); return; }
    const recognition=new Recognition(); w.__blueprintRecognition=recognition; recognition.lang="en-US"; recognition.continuous=true; recognition.interimResults=false;
    recognition.onresult=(event:any)=>{let text="";for(let i=event.resultIndex;i<event.results.length;i++)if(event.results[i].isFinal)text+=event.results[i][0].transcript+" ";if(text)setForm(old=>({...old,workflow:`${old.workflow}${old.workflow&&!old.workflow.endsWith(" ")?" ":""}${text.trim()}`}));};
    recognition.onend=()=>setListening(false); recognition.onerror=()=>{setListening(false);setMessage("Dictation stopped. Please try again.");};
    try { recognition.start();setListening(true);setMessage(""); } catch { setMessage("Dictation could not start. Try Chrome or Edge."); }
  }
  async function improve() {
    setBusy("improve");setMessage("");
    try {const r=await fetch("/api/blueprint/improve",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({description:form.workflow})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Unable to improve text.");update("workflow",d.improvedText);}
    catch(e){setMessage(e instanceof Error?e.message:"Unable to improve text.");} finally{setBusy("");}
  }
  async function submit(e:React.FormEvent) {
    e.preventDefault();const next:Record<string,string>={};if(!form.name.trim())next.name="Name is required.";if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))next.email="Enter a valid email address.";if(form.workflow.trim().length<10)next.workflow="Please enter at least 10 characters.";setErrors(next);if(Object.keys(next).length)return;
    setBusy("generate");setMessage("");
    try {const r=await fetch("/api/blueprint",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});const d=await r.json();if(!r.ok)throw new Error(d.error||"Unable to generate your blueprint.");setResult({blueprint:d.blueprint,id:d.blueprintId});}
    catch(e){setMessage(e instanceof Error?e.message:"Unable to generate your blueprint.");}finally{setBusy("");}
  }
  const input="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-[#4C7FF0] focus:ring-2 focus:ring-[#4C7FF0]/20";
  return <AppFrame><main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
    {!result ? <>
      <header className="py-14 text-center sm:py-20"><span className="rounded-full border border-[#4C7FF0]/40 bg-[#4C7FF0]/10 px-4 py-2 text-xs font-bold tracking-[.18em] text-[#7EA1FF]">AGENTIC AI APP BLUEPRINT</span><h1 className="mt-7 text-4xl font-extrabold text-white sm:text-5xl">Design Your Agentic AI App</h1><p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">Describe a real workflow and get a blueprint for an agentic AI app today: what the agents do, where people approve and decide, data sources, guardrails, and a 5-day prototype plan. AI offers solutions; people choose the right ones.</p></header>
      <section className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white p-6 text-slate-900 shadow-2xl sm:p-10"><h2 className="text-2xl font-bold text-[#0B1120]">Turn your workflow into an agentic AI app you can prototype</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Describe the work you want an agentic AI app to take on. I&apos;ll assess feasibility, estimate the build effort, and propose an architecture with clear points where people review and decide.</p>
    <form className="mt-7 space-y-5" noValidate onSubmit={submit}>
          <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Name *<input className={input} value={form.name} onChange={e=>update("name",e.target.value)} autoComplete="name"/>{errors.name&&<small className="text-red-600">{errors.name}</small>}</label><label className="text-sm font-medium">Organization<input className={input} value={form.organization} onChange={e=>update("organization",e.target.value)}/></label><label className="text-sm font-medium sm:col-span-2">Email *<input className={input} type="email" value={form.email} onChange={e=>update("email",e.target.value)} autoComplete="email"/>{errors.email&&<small className="text-red-600">{errors.email}</small>}</label></div>
          <label className="block text-sm font-medium">Describe your business and the work you want an agentic AI app to handle *<textarea className={`${input} min-h-36`} minLength={10} value={form.workflow} onChange={e=>update("workflow",e.target.value)} placeholder="I run a tutoring business. I want an agentic AI app that captures new leads, emails parents, and recommends lesson plans based on each student's goals." />{errors.workflow&&<small className="text-red-600">{errors.workflow}</small>}</label>
          <div className="flex flex-wrap items-center gap-2"><Button type="button" variant="outline" onClick={()=>listening?((window as any).__blueprintRecognition?.stop(),setListening(false)):dictate()}><Mic className="mr-2 h-4 w-4"/>{listening?"Stop dictation":"Dictate"}</Button>{listening&&<span className="animate-pulse text-sm text-[#4C7FF0]">Listening...</span>}<Button type="button" variant="outline" disabled={form.workflow.trim().length<5||!!busy} onClick={improve}><WandSparkles className="mr-2 h-4 w-4"/>{busy==="improve"?"Improving...":"Improve With AI"}</Button></div>
          <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Industry (optional)<select className={input} value={form.industry} onChange={e=>update("industry",e.target.value)}><option value="">Select an industry</option>{["SaaS","Education","Professional Services","Healthcare","Finance","Real Estate","Operations","Other"].map(x=><option key={x}>{x}</option>)}</select></label><label className="text-sm font-medium">Constraints (optional)<textarea className={`${input} min-h-24`} value={form.constraints} onChange={e=>update("constraints",e.target.value)} placeholder="Must log decisions; must allow human approval; budget under $5k for MVP."/></label></div>
          <div><p className="mb-2 text-sm font-semibold">Try these examples:</p><div className="flex flex-wrap gap-2">{examples.map((x,i)=><Button key={i} type="button" size="sm" variant="outline" onClick={()=>update("workflow",x)}>{["Commercial cleaning","Hotel events","CPA firm"][i]}</Button>)}</div></div>
          {message&&<div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">{message}</div>}
          <Button type="submit" disabled={busy==="generate"} className="w-full bg-[#4C7FF0] py-6 text-base font-semibold text-white hover:bg-[#3e6edb]">{busy==="generate"?<><LoaderCircle className="mr-2 h-5 w-5 animate-spin"/>Designing Your Agentic AI App...</>:"Design My Agentic AI App"}</Button>
          <p className="text-center text-xs text-slate-500">Your details are used to prepare and email your blueprint. Review the <a className="text-[#315FC0] underline" href="/privacy">Privacy Policy</a>.</p>
        </form>
      </section>
    </> : <section className="py-14"><span className="text-xs font-bold uppercase tracking-widest text-[#F0B93C]">Your Agentic AI App Blueprint</span><h1 className="mt-3 text-4xl font-bold text-white">Here&apos;s Your Agentic AI App Blueprint</h1><p className="mb-7 mt-3 text-slate-300">A copy was emailed to you. <a className="text-[#7EA1FF] underline" href={`/blueprints/${result.id}`}>View your hosted blueprint</a>.</p><BlueprintSections markdown={result.blueprint}/></section>}
    {result&&<p className="mb-4 text-center text-xs text-slate-500">Blueprint generated by Workforce Mentor&apos;s agentic AI. AI offers solutions; people choose the right ones.</p>}
    <PortfolioPositioning />
    <PortfolioProjects titleAs="h2" />
  </main></AppFrame>;
}

export function HostedBlueprint() {
  const [,params]=useRoute("/blueprints/:id");
  const [data,setData]=useState<any>(null);const [loading,setLoading]=useState(true);const [missing,setMissing]=useState(false);
  useEffect(()=>{if(!params?.id)return;fetch(`/api/blueprints/${params.id}`).then(async r=>{if(!r.ok)throw new Error("not found");setData(await r.json());}).catch(()=>setMissing(true)).finally(()=>setLoading(false));},[params?.id]);
  const metadata=(data?.metadata||{}) as BlueprintMetadata;
  return <AppFrame><main className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
    {loading?<div className="flex justify-center py-28"><LoaderCircle className="h-8 w-8 animate-spin text-[#4C7FF0]"/></div>:missing?<div className="py-20 text-center"><h1 className="text-3xl font-bold text-white">Blueprint Not Found</h1><a href="/blueprint" className="mt-5 inline-block text-[#7EA1FF] underline">Design Your Own Agentic AI App</a></div>:<><p className="text-xs font-bold uppercase tracking-widest text-[#F0B93C]">Agentic AI App Blueprint</p><h1 className="mt-3 text-4xl font-bold text-white">Agentic AI App Blueprint</h1><p className="mt-3 text-lg text-slate-300">{metadata.one_sentence||"Your Custom Agentic AI App Blueprint"}</p><p className="mt-3 text-sm text-slate-400">Prepared for {data.name} on {new Date(data.createdAt).toLocaleDateString()}</p>
      {metadata.highlights && metadata.highlights.length>0&&<section className="my-7 rounded-2xl bg-[#111c2d] p-6"><h2 className="text-lg font-bold text-white">Key Highlights</h2><ol className="mt-3 list-decimal space-y-2 pl-5">{metadata.highlights.slice(0,4).map((h:any,i:number)=><li key={i}><strong className="text-white">{h.title}</strong> — {h.description}</li>)}</ol></section>}
      {(metadata.timeline||metadata.cost_range)&&<div className="my-6 flex flex-wrap gap-3">{metadata.timeline&&<span className="rounded-lg bg-white/10 p-3">Timeline: {metadata.timeline}</span>}{metadata.cost_range&&<span className="rounded-lg bg-white/10 p-3">Cost range: {metadata.cost_range}</span>}<span className="rounded-lg bg-white/10 p-3">Prototype: 5 days</span></div>}
      <BlueprintSections markdown={data.markdown}/>
      <p className="my-6 text-center text-xs text-slate-500">Blueprint generated by Workforce Mentor&apos;s agentic AI. AI offers solutions; people choose the right ones.</p>
      <section className="mx-auto my-8 max-w-2xl"><PortfolioGetGuidanceCard /></section>
    </>}
  </main></AppFrame>;
}
