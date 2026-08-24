import React,{useEffect,useState} from "react";
import {Users,ClipboardList,Megaphone,BellRing,ArrowUpRight,Radio} from "lucide-react";
import {GlassCard,StatusPill} from "../components/UI";
import api from "../lib/api";

export default function Dashboard(){
 const [data,setData]=useState({employees:0,surveys:0,campaigns:0});
 useEffect(()=>{Promise.allSettled([api.get("/api/v1/employees"),api.get("/api/v1/surveys"),api.get("/api/v1/campaigns")]).then(([e,s,c])=>setData({
  employees:e.status==="fulfilled"?(Array.isArray(e.value.data)?e.value.data.length:e.value.data?.content?.length||0):0,
  surveys:s.status==="fulfilled"?(Array.isArray(s.value.data)?s.value.data.length:s.value.data?.content?.length||0):0,
  campaigns:c.status==="fulfilled"?(Array.isArray(c.value.data)?c.value.data.length:c.value.data?.content?.length||0):0
 }))},[]);
 const cards=[["Employees",data.employees,Users],["Surveys",data.surveys,ClipboardList],["Campaigns",data.campaigns,Megaphone],["Notification Flow","Kafka",BellRing]];
 return <div>
  <div className="dashboard-hero"><div><div className="eyebrow">EXECUTIVE OVERVIEW</div><h2>Communication operations, <span>at a glance.</span></h2><p>Monitor your BCP audience, surveys, campaigns and notification pipeline from one workspace.</p></div><div className="live"><Radio size={16}/> Live workspace</div></div>
  <div className="stat-grid">{cards.map(([label,value,Icon])=><GlassCard className="stat-card" key={label}><div className="stat-icon"><Icon size={20}/></div><div><span>{label}</span><strong>{value}</strong><small><ArrowUpRight size={13}/> Operational</small></div></GlassCard>)}</div>
  <div className="two-cols"><GlassCard><div className="section-head"><div><h3>Campaign lifecycle</h3><p className="muted small">Typical BCP workflow</p></div><StatusPill status="ACTIVE"/></div><div className="lifecycle">{["DRAFT","PENDING_APPROVAL","APPROVED","SENT"].map((x,i)=><div className="life" key={x}><div className="life-dot">{i+1}</div><span>{x}</span>{i<3&&<i/>}</div>)}</div></GlassCard>
  <GlassCard><div className="section-head"><div><h3>Notification pipeline</h3><p className="muted small">Event-driven delivery</p></div><BellRing size={19}/></div><div className="pipeline"><div><b>Campaign blast</b><span>Campaign Service publishes event</span></div><div><b>Kafka topic</b><span>Notification Consumer receives message</span></div><div><b>Delivery</b><span>Email / SMS / WhatsApp simulation</span></div></div></GlassCard></div>
 </div>
}