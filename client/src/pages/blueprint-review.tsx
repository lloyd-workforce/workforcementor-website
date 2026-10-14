import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlueprintSections } from "@/pages/blueprint";

type ReviewItem = { id: string; name: string; email: string; organization: string | null; status: string; createdAt: string };
type ReviewData = ReviewItem & {
  workflow: string; industry: string; constraints: string; reviewerNotes: string | null;
  blueprintMarkdown: string; blueprintData: { one_sentence?: string; highlights?: { title: string; description: string }[]; timeline?: string; cost_range?: string };
  emailSentAt: string | null;
};

const labels: Record<string, string> = { pending_review: "Pending review", approved: "Approved/Sent", rejected: "Rejected" };

export default function BlueprintReview() {
  const [isDetail, params] = useRoute("/blueprint-review/:id");
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [codeRequested, setCodeRequested] = useState(false);
  const [notice, setNotice] = useState("");
  const [list, setList] = useState<ReviewItem[]>([]);
  const [filter, setFilter] = useState("all");
  const [data, setData] = useState<ReviewData | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/blueprint-review/session").then(r => setAuthenticated(r.ok)).finally(() => setChecking(false));
  }, []);

  useEffect(() => {
    if (!authenticated || isDetail) return;
    fetch(`/api/blueprint-review?status=${filter}`).then(r => r.ok ? r.json() : Promise.reject()).then(setList).catch(() => setNotice("Unable to load review requests."));
  }, [authenticated, isDetail, filter]);

  useEffect(() => {
    if (!authenticated || !isDetail || !params?.id) return;
    fetch(`/api/blueprint-review/${params.id}`).then(r => r.ok ? r.json() : Promise.reject()).then(setData).catch(() => setNotice("Blueprint not found."));
  }, [authenticated, isDetail, params?.id]);

  async function post(url: string, body?: unknown, method = "POST") {
    const response = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "Request failed.");
    return result;
  }

  async function requestCode(e: React.FormEvent) {
    e.preventDefault(); setNotice("If this address is authorized, a code has been sent.");
    try { await post("/api/blueprint-review/request-code", { email }); setCodeRequested(true); }
    catch { setCodeRequested(true); }
  }
  async function verifyCode(e: React.FormEvent) {
    e.preventDefault();
    try { await post("/api/blueprint-review/verify-code", { email, code }); setAuthenticated(true); setNotice(""); }
    catch { setNotice("Invalid or expired code."); }
  }
  async function logout() {
    await post("/api/blueprint-review/logout");
    setAuthenticated(false); setCodeRequested(false); setCode(""); setData(null);
  }

  function setMeta(key: string, value: string) {
    setData(old => old ? { ...old, blueprintData: { ...old.blueprintData, [key]: value } } : old);
  }
  function setHighlight(index: number, key: "title" | "description", value: string) {
    if (!data) return;
    const highlights = [...(data.blueprintData.highlights || [])];
    while (highlights.length < 4) highlights.push({ title: "", description: "" });
    highlights[index] = { ...highlights[index], [key]: value };
    setData({ ...data, blueprintData: { ...data.blueprintData, highlights } });
  }
  async function save(approve = false) {
    if (!data) return;
    setBusy(true); setNotice("");
    try {
      const patch = { blueprintMarkdown: data.blueprintMarkdown, blueprintData: data.blueprintData, reviewerNotes: data.reviewerNotes || "" };
      if (approve) {
        if (!window.confirm("Approve this revised blueprint and send it to the requester?")) return;
        await post(`/api/blueprint-review/${data.id}/approve`, patch);
        setNotice("Approved and sent.");
      } else {
        await post(`/api/blueprint-review/${data.id}`, patch, "PUT");
        setNotice("Draft saved. Status remains pending review.");
      }
      const refreshed = await fetch(`/api/blueprint-review/${data.id}`).then(r => r.json());
      setData(refreshed);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Unable to save.");
      if (approve) {
        const refreshed = await fetch(`/api/blueprint-review/${data.id}`);
        if (refreshed.ok) setData(await refreshed.json());
      }
    } finally { setBusy(false); }
  }
  async function regenerate() {
    if (!data || !window.confirm("Regenerate from the original request? This will overwrite your current edits.")) return;
    setBusy(true);
    try {
      const result = await post(`/api/blueprint-review/${data.id}/regenerate`);
      setData({ ...data, blueprintMarkdown: result.blueprintMarkdown, blueprintData: result.blueprintData });
      setNotice("Blueprint regenerated from the original request.");
    } catch (error) { setNotice(error instanceof Error ? error.message : "Regeneration failed."); }
    finally { setBusy(false); }
  }
  async function reject() {
    if (!data || !window.confirm("Reject this blueprint? It will not be sent to the requester.")) return;
    const reviewerNotes = window.prompt("Optional private rejection note:") || "";
    try { await post(`/api/blueprint-review/${data.id}/reject`, { reviewerNotes }); setData({ ...data, status: "rejected", reviewerNotes }); setNotice("Blueprint rejected."); }
    catch (error) { setNotice(error instanceof Error ? error.message : "Rejection failed."); }
  }
  async function resend() {
    if (!data) return;
    try {
      await post(`/api/blueprint-review/${data.id}/resend`);
      const refreshed = await fetch(`/api/blueprint-review/${data.id}`).then(r => r.json());
      setData(refreshed);
      setNotice("Approval email sent.");
    }
    catch (error) { setNotice(error instanceof Error ? error.message : "Email failed."); }
  }

  return <main className="min-h-screen bg-[#0B1120] px-4 py-8 font-sans text-slate-200 sm:px-8">
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex items-center justify-between gap-4"><a href="/" className="font-bold text-white no-underline">Workforce Mentor · Blueprint Review</a>{authenticated&&<Button variant="outline" onClick={logout}>Log out</Button>}</div>
      {checking ? <div className="flex justify-center py-20"><LoaderCircle className="animate-spin"/></div> : !authenticated ? <section className="mx-auto max-w-md rounded-2xl bg-white p-6 text-slate-900 shadow-xl"><h1 className="text-2xl font-bold">Reviewer sign in</h1><form className="mt-5 space-y-4" onSubmit={codeRequested ? verifyCode : requestCode}><label className="block text-sm font-medium">Email address<input className="mt-1 w-full rounded-md border p-2" type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>{codeRequested&&<label className="block text-sm font-medium">6-digit code<input className="mt-1 w-full rounded-md border p-2" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={e=>setCode(e.target.value)}/></label>}<Button className="w-full">{codeRequested?"Verify code":"Send sign-in code"}</Button></form>{notice&&<p className="mt-3 text-sm text-slate-600">{notice}</p>}</section> :
        isDetail ? <>{data ? <><div className="mb-6 flex flex-wrap items-start justify-between gap-4"><div><a href="/blueprint-review" className="text-sm text-blue-300">← All requests</a><h1 className="mt-2 text-3xl font-bold text-white">{data.name}</h1><p>{data.organization || "No organization"} · {data.email} · {labels[data.status] || data.status}</p></div><p className="text-sm text-slate-400">Submitted {new Date(data.createdAt).toLocaleString()}</p></div>
          <section className="mb-6 rounded-xl bg-[#111c2d] p-5"><h2 className="text-xl font-bold">Original request</h2><p className="mt-2 whitespace-pre-wrap">{data.workflow}</p><p className="mt-3 text-sm">Industry: {data.industry || "Not specified"}</p><p className="text-sm">Constraints: {data.constraints || "Not specified"}</p></section>
          <div className="grid gap-6 lg:grid-cols-2"><section className="space-y-3 rounded-xl bg-white p-5 text-slate-900"><h2 className="text-xl font-bold">Edit blueprint</h2><label className="block text-sm">One-sentence definition<input className="mt-1 w-full rounded border p-2" value={data.blueprintData.one_sentence || ""} onChange={e=>setMeta("one_sentence",e.target.value)}/></label>{[0,1,2,3].map(i=><div key={i} className="grid gap-2 sm:grid-cols-2"><input className="rounded border p-2" placeholder={`Highlight ${i+1} title`} value={data.blueprintData.highlights?.[i]?.title || ""} onChange={e=>setHighlight(i,"title",e.target.value)}/><input className="rounded border p-2" placeholder={`Highlight ${i+1} description`} value={data.blueprintData.highlights?.[i]?.description || ""} onChange={e=>setHighlight(i,"description",e.target.value)}/></div>)}<div className="grid gap-2 sm:grid-cols-2"><input className="rounded border p-2" placeholder="Timeline" value={data.blueprintData.timeline || ""} onChange={e=>setMeta("timeline",e.target.value)}/><input className="rounded border p-2" placeholder="Cost range" value={data.blueprintData.cost_range || ""} onChange={e=>setMeta("cost_range",e.target.value)}/></div><label className="block text-sm">Markdown<textarea className="mt-1 min-h-96 w-full rounded border p-2 font-mono text-xs" value={data.blueprintMarkdown} onChange={e=>setData({...data,blueprintMarkdown:e.target.value})}/></label><label className="block text-sm">Private reviewer note<textarea className="mt-1 w-full rounded border p-2" value={data.reviewerNotes || ""} onChange={e=>setData({...data,reviewerNotes:e.target.value})}/></label><div className="flex flex-wrap gap-2"><Button disabled={busy} onClick={()=>save(false)}>Save draft</Button><Button variant="outline" disabled={busy} onClick={regenerate}>Regenerate</Button><Button disabled={busy} className="bg-emerald-700" onClick={()=>save(true)}>Approve &amp; send</Button><Button variant="destructive" disabled={busy} onClick={reject}>Reject</Button>{data.status==="approved"&&<Button variant="outline" onClick={resend}>Resend email</Button>}</div>{data.emailSentAt&&<p className="text-xs text-slate-500">Email sent {new Date(data.emailSentAt).toLocaleString()}</p>}</section><section><h2 className="mb-3 text-xl font-bold text-white">Live preview</h2><BlueprintSections markdown={data.blueprintMarkdown}/></section></div></> : <p>Loading review...</p>}</> :
        <><div className="mb-6 flex items-center justify-between"><h1 className="text-3xl font-bold text-white">Blueprint requests</h1><select className="rounded-md border bg-white p-2 text-slate-900" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All statuses</option><option value="pending_review">Pending review</option><option value="approved">Approved/Sent</option><option value="rejected">Rejected</option></select></div><div className="space-y-3">{list.slice().sort((a,b)=>(a.status==="pending_review"?-1:0)-(b.status==="pending_review"?-1:0)).map(item=><a key={item.id} href={`/blueprint-review/${item.id}`} className="grid gap-2 rounded-xl bg-[#111c2d] p-4 text-white no-underline sm:grid-cols-5 sm:items-center"><strong>{item.name}</strong><span>{item.organization || "—"}</span><span>{item.email}</span><span>{new Date(item.createdAt).toLocaleDateString()}</span><span>{labels[item.status] || item.status}</span></a>)}</div></>}
      {notice&&authenticated&&<p role="status" className="fixed bottom-4 right-4 max-w-md rounded-lg bg-slate-100 p-4 text-sm text-slate-900 shadow">{notice}</p>}
    </div>
  </main>;
}
