import React, { useEffect, useState } from "react";
import api from "../lib/api";
import { Plus, Search, Trash2, ClipboardList, CheckCircle2, XCircle } from "lucide-react";
import { GlassCard, Modal, StatusPill, Empty, Field, Toast } from "../components/UI";

const blankQuestion = () => ({question:"", optionOne:"", optionTwo:"", optionThree:""});
const blankForm = () => ({title:"", description:"", createdBy:"admin", questions:[blankQuestion()]});

export default function Surveys(){
  const [surveys,setSurveys]=useState([]);
  const [form,setForm]=useState(blankForm());
  const [open,setOpen]=useState(false);
  const [query,setQuery]=useState("");
  const [toast,setToast]=useState("");
  const [loading,setLoading]=useState(false);

  const load=async()=>{
    try {
      const r=await api.get("/api/v1/surveys");
      setSurveys(Array.isArray(r.data)?r.data:r.data?.content||[]);
    } catch(e){ setToast("Could not load surveys. Check Survey Service / Gateway."); }
  };
  useEffect(()=>{load()},[]);

  const updateQ=(i,key,value)=>setForm(f=>({...f,questions:f.questions.map((q,n)=>n===i?{...q,[key]:value}:q)}));
  const addQ=()=>setForm(f=>({...f,questions:[...f.questions,blankQuestion()]}));
  const removeQ=i=>setForm(f=>({...f,questions:f.questions.filter((_,n)=>n!==i)}));

  const create=async e=>{
    e.preventDefault();
    if(!form.title.trim()||!form.createdBy.trim()||!form.questions.length){setToast("Title, creator and at least one question are required.");return;}
    if(form.questions.some(q=>!q.question.trim()||!q.optionOne.trim()||!q.optionTwo.trim())){setToast("Every question needs question text, option one and option two.");return;}
    setLoading(true);
    try {
      await api.post("/api/v1/surveys", form);
      setToast("Survey created successfully.");
      setOpen(false); setForm(blankForm()); await load();
    } catch(e){setToast(e.response?.data?.message||"Survey creation failed.");}
    finally{setLoading(false);}
  };

  const filtered=surveys.filter(s=>`${s.title||""} ${s.createdBy||""} ${s.status||""}`.toLowerCase().includes(query.toLowerCase()));

  return <div>
    <div className="hero-row">
      <div><p className="muted">Design questionnaires that can be attached to BCP campaigns.</p></div>
      <button className="primary-btn" onClick={()=>setOpen(true)}><Plus size={17}/> Create Survey</button>
    </div>
    <GlassCard className="toolbar">
      <div className="search"><Search size={17}/><input placeholder="Search surveys..." value={query} onChange={e=>setQuery(e.target.value)}/></div>
      <span className="count">{filtered.length} surveys</span>
    </GlassCard>

    <div className="card-grid">
      {filtered.map((s,i)=><GlassCard key={s.id||i} className="survey-card">
        <div className="card-icon"><ClipboardList size={20}/></div>
        <div className="card-top"><StatusPill status={s.status||"DRAFT"}/></div>
        <h3>{s.title}</h3>
        <p>{s.description||"No description provided."}</p>
        <div className="meta-row"><span>{s.questions?.length||0} questions</span><span>By {s.createdBy||"—"}</span></div>
        <div className="card-actions">
          {(s.status==="PENDING_APPROVAL"||s.status==="DRAFT") && <button className="ghost-btn"><CheckCircle2 size={15}/> Approve</button>}
          <button className="ghost-btn danger"><XCircle size={15}/> Reject</button>
        </div>
      </GlassCard>)}
    </div>
    {!filtered.length && <Empty title="No surveys found" text="Create your first survey using the button above."/>}

    <Modal open={open} title="Create Survey" onClose={()=>setOpen(false)} width="820px">
      <form onSubmit={create}>
        <div className="form-grid two">
          <Field label="Survey title" required><input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Employee Satisfaction Survey"/></Field>
          <Field label="Created by" required><input value={form.createdBy} onChange={e=>setForm({...form,createdBy:e.target.value})} placeholder="admin"/></Field>
        </div>
        <Field label="Description"><textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe the purpose of this survey..."/></Field>
        <div className="section-head"><div><h3>Questions</h3><p className="muted small">Each question requires two options. A third option is optional.</p></div><button type="button" className="secondary-btn" onClick={addQ}><Plus size={15}/> Add Question</button></div>
        <div className="question-stack">
          {form.questions.map((q,i)=><div className="question-box" key={i}>
            <div className="question-title"><strong>Question {i+1}</strong>{form.questions.length>1&&<button type="button" className="icon-btn danger-text" onClick={()=>removeQ(i)}><Trash2 size={16}/></button>}</div>
            <Field label="Question" required><input value={q.question} onChange={e=>updateQ(i,"question",e.target.value)} placeholder="How satisfied are you with the current process?"/></Field>
            <div className="form-grid three">
              <Field label="Option one" required><input value={q.optionOne} onChange={e=>updateQ(i,"optionOne",e.target.value)} placeholder="Very satisfied"/></Field>
              <Field label="Option two" required><input value={q.optionTwo} onChange={e=>updateQ(i,"optionTwo",e.target.value)} placeholder="Satisfied"/></Field>
              <Field label="Option three"><input value={q.optionThree} onChange={e=>updateQ(i,"optionThree",e.target.value)} placeholder="Not satisfied"/></Field>
            </div>
          </div>)}
        </div>
        <div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setOpen(false)}>Cancel</button><button className="primary-btn" disabled={loading}>{loading?"Creating...":"Create Survey"}</button></div>
      </form>
    </Modal>
    <Toast message={toast} onClose={()=>setToast("")}/>
  </div>
}