import React,{useEffect,useState} from "react";
import api from "../lib/api";
import {Plus,Search,Megaphone,Send,CheckCircle2,RotateCcw} from "lucide-react";
import {GlassCard,Modal,Field,StatusPill,Empty,Toast} from "../components/UI";

const initial={campaignCode:"",title:"",description:"",incidentType:"",surveyId:"",businessUnit:"",account:"",geo:"",city:"",visaType:"",employeeStatus:"ACTIVE"};
export default function Campaigns(){
 const [rows,setRows]=useState([]),[surveys,setSurveys]=useState([]),[open,setOpen]=useState(false),[form,setForm]=useState(initial),[q,setQ]=useState(""),[toast,setToast]=useState("");
 const load=async()=>{try{const r=await api.get("/api/v1/campaigns");setRows(Array.isArray(r.data)?r.data:r.data?.content||[])}catch(e){setToast("Could not load campaigns.")}};
 useEffect(()=>{load();api.get("/api/v1/surveys").then(r=>setSurveys(Array.isArray(r.data)?r.data:r.data?.content||[])).catch(()=>{})},[]);
 const create=async e=>{e.preventDefault();try{await api.post("/api/v1/campaigns",form);setToast("Campaign created.");setOpen(false);setForm(initial);load()}catch(e){setToast(e.response?.data?.message||"Campaign creation failed.")}};
 const action=async(path,msg)=>{try{await api.post(path);setToast(msg);load()}catch(e){setToast(e.response?.data?.message||"Action failed.")}};
 const filtered=rows.filter(x=>JSON.stringify(x).toLowerCase().includes(q.toLowerCase()));
 return <div>
  <div className="hero-row"><p className="muted">Create, approve and blast targeted BCP communication campaigns.</p><button className="primary-btn" onClick={()=>setOpen(true)}><Plus size={17}/> Create Campaign</button></div>
  <GlassCard className="toolbar"><div className="search"><Search size={17}/><input placeholder="Search campaigns..." value={q} onChange={e=>setQ(e.target.value)}/></div><span className="count">{filtered.length} campaigns</span></GlassCard>
  <div className="campaign-list">{filtered.map((c,i)=><GlassCard key={c.id||i} className="campaign-row">
    <div className="campaign-main"><div className="campaign-icon"><Megaphone size={19}/></div><div><div className="code">{c.campaignCode}</div><h3>{c.title}</h3><p>{c.description||"No description."}</p><div className="tags"><span>{c.geo||"All geos"}</span><span>{c.city||"All cities"}</span><span>{c.visaType||"All visa types"}</span></div></div></div>
    <div className="campaign-right"><StatusPill status={c.status||"DRAFT"}/><div className="action-row">
      {c.status==="DRAFT"&&<button className="ghost-btn" onClick={()=>action(`/api/v1/campaigns/${c.id}/submit`,`Submitted ${c.campaignCode} for approval.`)}><Send size={14}/> Submit</button>}
      {c.status==="APPROVED"&&<button className="primary-btn small-btn" onClick={()=>action(`/api/v1/campaigns/${c.id}/blast`,`Blast started for ${c.campaignCode}.`)}><Megaphone size={14}/> Blast</button>}
      {c.status==="SENT"&&<button className="ghost-btn" onClick={()=>action(`/api/v1/campaigns/${c.id}/follow-up`,`Follow-up triggered.`)}><RotateCcw size={14}/> Follow-up</button>}
    </div></div>
  </GlassCard>)}</div>
  {!filtered.length&&<Empty title="No campaigns" text="Create a campaign and target employees using your BCP criteria."/>}
  <Modal open={open} title="Create Campaign" onClose={()=>setOpen(false)} width="900px"><form onSubmit={create}>
   <div className="form-grid two">
    {Object.entries(initial).filter(([k])=>!["surveyId"].includes(k)).map(([key])=><Field key={key} label={key.replace(/([A-Z])/g," $1")} required={["campaignCode","title"].includes(key)}><input value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} placeholder={key}/></Field>)}
    <Field label="Survey"><select value={form.surveyId} onChange={e=>setForm({...form,surveyId:e.target.value})}><option value="">Select survey</option>{surveys.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></Field>
   </div>
   <div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setOpen(false)}>Cancel</button><button className="primary-btn">Create Campaign</button></div>
  </form></Modal><Toast message={toast} onClose={()=>setToast("")}/>
 </div>
}