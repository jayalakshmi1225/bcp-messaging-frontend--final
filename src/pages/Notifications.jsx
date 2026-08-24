import React,{useState} from "react";
import api from "../lib/api";
import {Search,BellRing} from "lucide-react";
import {GlassCard,Empty,Toast} from "../components/UI";

export default function Notifications(){
 const [surveyId,setSurveyId]=useState(""),[ids,setIds]=useState([]),[q,setQ]=useState(""),[toast,setToast]=useState("");
 const load=async()=>{try{const r=await api.get(`/api/v1/notifications/history/${surveyId}`);setIds(Array.isArray(r.data)?r.data:r.data?.employeeIds||[])}catch(e){setToast("Notification history endpoint could not be reached.")}};
 const filtered=ids.filter(x=>String(x).toLowerCase().includes(q.toLowerCase()));
 return <div>
  <div className="hero-row"><p className="muted">Inspect notification activity exposed by the Notification Service.</p></div>
  <GlassCard className="lookup"><div className="lookup-icon"><BellRing/></div><div className="lookup-fields"><label>Survey ID<input value={surveyId} onChange={e=>setSurveyId(e.target.value)} placeholder="Enter survey id"/></label><button className="primary-btn" onClick={load}>Load History</button></div></GlassCard>
  <GlassCard className="toolbar"><div className="search"><Search size={17}/><input placeholder="Search employee id..." value={q} onChange={e=>setQ(e.target.value)}/></div><span className="count">{filtered.length} records</span></GlassCard>
  <GlassCard className="table-card"><table><thead><tr><th>Employee ID</th><th>Channel</th><th>Event</th><th>Status</th></tr></thead><tbody>{filtered.map((id,i)=><tr key={i}><td><strong>{id}</strong></td><td><span className="channel">EMAIL</span></td><td>Survey notification</td><td><span className="status-pill sent">SIMULATED</span></td></tr>)}</tbody></table>{!filtered.length&&<Empty title="No history loaded" text="Enter a survey ID and load the notification history."/>}</GlassCard>
  <Toast message={toast} onClose={()=>setToast("")}/>
 </div>
}