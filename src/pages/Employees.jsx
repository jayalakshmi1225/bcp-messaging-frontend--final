import React,{useEffect,useState} from "react";
import api from "../lib/api";
import {Plus,Search,Users,Trash2} from "lucide-react";
import {GlassCard,Modal,Field,Empty,Toast} from "../components/UI";

const initial={employeeCode:"",firstName:"",lastName:"",email:"",businessUnit:"",account:"",geo:"",city:"",visaType:"",status:"ACTIVE"};
export default function Employees(){
 const [rows,setRows]=useState([]),[open,setOpen]=useState(false),[form,setForm]=useState(initial),[q,setQ]=useState(""),[toast,setToast]=useState("");
 const load=async()=>{try{const r=await api.get("/api/v1/employees");setRows(Array.isArray(r.data)?r.data:r.data?.content||[])}catch(e){setToast("Could not load employees.")}};
 useEffect(()=>{load()},[]);
 const create=async e=>{e.preventDefault();try{await api.post("/api/v1/employees",form);setToast("Employee created.");setOpen(false);setForm(initial);load()}catch(e){setToast(e.response?.data?.message||"Employee creation failed.")}};
 const del=async id=>{if(!window.confirm("Delete this employee?"))return;try{await api.delete(`/api/v1/employees/${id}`);load()}catch(e){setToast("Delete failed.")}};
 const filtered=rows.filter(x=>JSON.stringify(x).toLowerCase().includes(q.toLowerCase()));
 return <div>
  <div className="hero-row"><p className="muted">Manage the employee audience used by campaign targeting.</p><button className="primary-btn" onClick={()=>setOpen(true)}><Plus size={17}/> Add Employee</button></div>
  <GlassCard className="toolbar"><div className="search"><Search size={17}/><input placeholder="Search employee, city, geo..." value={q} onChange={e=>setQ(e.target.value)}/></div><span className="count"><Users size={15}/> {filtered.length}</span></GlassCard>
  <GlassCard className="table-card"><div className="table-wrap"><table><thead><tr><th>Employee</th><th>Email</th><th>Business Unit</th><th>Account</th><th>Geo / City</th><th>Visa</th><th>Status</th><th></th></tr></thead><tbody>
  {filtered.map((x,i)=><tr key={x.id||i}><td><strong>{x.firstName} {x.lastName}</strong><small>{x.employeeCode}</small></td><td>{x.email}</td><td>{x.businessUnit}</td><td>{x.account}</td><td>{x.geo} / {x.city}</td><td>{x.visaType}</td><td><span className="status-pill active">{x.status||"ACTIVE"}</span></td><td><button className="icon-btn danger-text" onClick={()=>del(x.id)}><Trash2 size={16}/></button></td></tr>)}</tbody></table></div>{!filtered.length&&<Empty title="No employees" text="Add employees to build your campaign audience."/>}</GlassCard>
  <Modal open={open} title="Create Employee" onClose={()=>setOpen(false)}>
   <form onSubmit={create}><div className="form-grid two">
    {Object.entries(initial).map(([key,val])=><Field key={key} label={key.replace(/([A-Z])/g," $1")} required={["employeeCode","firstName","lastName","email"].includes(key)}>
      <input value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} placeholder={key}/>
    </Field>)}
   </div><div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setOpen(false)}>Cancel</button><button className="primary-btn">Create Employee</button></div></form>
  </Modal><Toast message={toast} onClose={()=>setToast("")}/>
 </div>
}