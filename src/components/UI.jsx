import React from "react";
import { X } from "lucide-react";

export function GlassCard({children, className=""}) {
  return <section className={`glass-card ${className}`}>{children}</section>;
}
export function Modal({open, title, children, onClose, width="720px"}) {
  if (!open) return null;
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <div className="modal" style={{maxWidth:width}} onMouseDown={e=>e.stopPropagation()}>
      <div className="modal-head"><div><h2>{title}</h2></div><button className="icon-btn" onClick={onClose}><X size={19}/></button></div>
      {children}
    </div>
  </div>;
}
export function StatusPill({status}) {
  const s=(status||"UNKNOWN").toLowerCase().replaceAll("_","-");
  return <span className={`status-pill ${s}`}>{status || "UNKNOWN"}</span>;
}
export function Empty({title, text}) {
  return <div className="empty"><div className="empty-icon">◌</div><h3>{title}</h3><p>{text}</p></div>;
}
export function Field({label, children, required=false}) {
  return <label className="field"><span>{label}{required && <b> *</b>}</span>{children}</label>;
}
export function Toast({message, type="success", onClose}) {
  if (!message) return null;
  return <div className={`toast ${type}`} onClick={onClose}>{message}</div>;
}