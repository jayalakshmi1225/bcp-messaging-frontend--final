import React, { useState } from "react";
import { NavLink, Routes, Route, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Users, ClipboardList, Megaphone, BellRing,
  BarChart3, Settings, Menu, X, Activity, ShieldCheck
} from "lucide-react";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Surveys from "./pages/Surveys";
import Campaigns from "./pages/Campaigns";
import Notifications from "./pages/Notifications";
import Analytics from "./pages/Analytics";
import SettingsPage from "./pages/Settings";

const nav = [
  ["/", "Dashboard", LayoutDashboard],
  ["/employees", "Employees", Users],
  ["/surveys", "Surveys", ClipboardList],
  ["/campaigns", "Campaigns", Megaphone],
  ["/notifications", "Notifications", BellRing],
  ["/analytics", "Analytics", BarChart3],
  ["/settings", "Settings", Settings],
];

function App() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const title = nav.find(([path]) => path === location.pathname)?.[1] || "BCP Messaging Center";

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><ShieldCheck size={23}/></div>
          <div><strong>BCP</strong><span>Messaging Center</span></div>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav>
          {nav.map(([path, label, Icon]) => (
            <NavLink key={path} to={path} end={path === "/"} onClick={() => setOpen(false)}>
              <Icon size={19}/><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="online"><span></span> Services online</div>
          <small>BCP Messaging Center · v1.1</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
          <div>
            <div className="eyebrow">OPERATIONS</div>
            <h1>{title}</h1>
          </div>
          <div className="top-actions">
            <div className="status-chip"><Activity size={15}/> Gateway connected</div>
            <div className="avatar">AD</div>
          </div>
        </header>
        <div className="page">
          <Routes>
            <Route path="/" element={<Dashboard/>}/>
            <Route path="/employees" element={<Employees/>}/>
            <Route path="/surveys" element={<Surveys/>}/>
            <Route path="/campaigns" element={<Campaigns/>}/>
            <Route path="/notifications" element={<Notifications/>}/>
            <Route path="/analytics" element={<Analytics/>}/>
            <Route path="/settings" element={<SettingsPage/>}/>
          </Routes>
        </div>
      </main>
    </div>
  );
}
export default App;