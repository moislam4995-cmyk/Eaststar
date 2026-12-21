import React from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, ArrowUpRight, Bell, Building2, CalendarDays, ChevronDown,
  ClipboardList, FileText, Gavel, LayoutDashboard, LifeBuoy, Search,
  Settings, Shield, ShieldCheck, Users, Clock3, Menu
} from "lucide-react";
import "./styles.css";

const navGroups = [
  { label: "WORKSPACE", items: [
    ["Overview", LayoutDashboard], ["Personnel", Users], ["Departments", Building2],
    ["Sessions & shifts", CalendarDays], ["Applications", ClipboardList]
  ]},
  { label: "MANAGEMENT", items: [
    ["Moderation", Gavel], ["Statistics & quotas", Activity], ["Records", FileText]
  ]},
  { label: "SYSTEM", items: [
    ["Roles & permissions", ShieldCheck], ["Roblox integration", Shield], ["Settings", Settings]
  ]}
];

function App() {
  const [active, setActive] = React.useState("Overview");
  const [menuOpen, setMenuOpen] = React.useState(false);
  return <div className="shell">
    <aside className={menuOpen ? "sidebar open" : "sidebar"}>
      <div className="brand">
        <div className="brand-mark">E</div>
        <div><strong>EASTSTAR</strong><span>MANAGEMENT SYSTEM</span></div>
        <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">×</button>
      </div>
      <button className="org-switch"><span className="org-icon"><Shield size={17}/></span><span><b>Eaststar Correctional</b><small>Organisation workspace</small></span><ChevronDown size={15}/></button>
      {navGroups.map(group => <section className="nav-group" key={group.label}>
        <p>{group.label}</p>
        {group.items.map(([name, Icon]) => <button key={name} onClick={() => {setActive(name);setMenuOpen(false)}} className={active === name ? "nav-item active" : "nav-item"}><Icon size={17}/><span>{name}</span></button>)}
      </section>)}
      <div className="sidebar-bottom"><div className="help-icon"><LifeBuoy size={17}/></div><div><b>Need assistance?</b><small>Visit the support centre</small></div><ArrowUpRight size={15}/></div>
      <div className="profile"><div className="avatar">ES</div><div><b>Guest account</b><small>Basic access</small></div><button aria-label="Profile options"><ChevronDown size={16}/></button></div>
    </aside>
    {menuOpen && <button className="scrim" onClick={() => setMenuOpen(false)} aria-label="Close navigation"/>}
    <main className="main">
      <header className="topbar">
        <button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={20}/></button>
        <div className="crumb">Workspace <span>/</span> <b>{active}</b></div>
        <div className="top-actions"><div className="search"><Search size={16}/><span>Search EMS</span><kbd>⌘ K</kbd></div><button className="icon-button" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">G</div></div>
      </header>
      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> ORGANISATION WORKSPACE</div><h1>{active === "Overview" ? "Command centre" : active}</h1><p>Your central workspace for Eaststar Correctional Facility.</p></div><button className="date-button"><CalendarDays size={16}/> Today <ChevronDown size={14}/></button></div>
        <div className="notice"><div className="notice-icon"><ShieldCheck size={18}/></div><div><b>EMS foundation is being set up</b><p>This is the first interface preview. Roblox sign-in, live organisation data and management actions will be connected in later stages.</p></div><span className="notice-tag">SETUP</span></div>
        <div className="section-heading"><div><h2>Organisation overview</h2><p>A quick view of your organisation's activity.</p></div><span className="muted-label">DEMO DATA</span></div>
        <div className="stats-grid">
          <Stat icon={<Users size={18}/>} label="Total personnel" value="—" note="Awaiting Roblox connection"/>
          <Stat icon={<Building2 size={18}/>} label="Departments" value="—" note="Departments not configured"/>
          <Stat icon={<CalendarDays size={18}/>} label="Active sessions" value="0" note="No live sessions connected"/>
          <Stat icon={<Activity size={18}/>} label="Activity this week" value="—" note="Tracking not enabled"/>
        </div>
        <div className="lower-grid">
          <section className="panel"><div className="panel-head"><div><h3>Recent organisation activity</h3><p>Latest updates across Eaststar.</p></div><button className="text-button">View records <ArrowUpRight size={14}/></button></div><div className="empty-state"><div className="empty-icon"><Clock3 size={21}/></div><b>No activity to display</b><p>When the system is connected, important updates and actions will appear here.</p></div></section>
          <section className="panel quick-panel"><div className="panel-head"><div><h3>Quick access</h3><p>Common management areas.</p></div></div>{[["Personnel directory",Users],["Department management",Building2],["Sessions & shifts",CalendarDays],["System settings",Settings]].map(([label,Icon])=><button className="quick-link" key={label} onClick={()=>setActive(label === "Personnel directory" ? "Personnel" : label === "Department management" ? "Departments" : label === "System settings" ? "Settings" : "Sessions & shifts")}><Icon size={16}/><span>{label}</span><ArrowUpRight size={14}/></button>)}</section>
        </div>
        <footer> EASTSTAR MANAGEMENT SYSTEM <span>•</span> EASTSTAR CORRECTIONAL FACILITY <span className="footer-right">FOUNDATION PREVIEW · v0.1.0</span></footer>
      </div>
    </main>
  </div>;
}
function Stat({icon,label,value,note}) { return <div className="stat-card"><div className="stat-top"><span className="stat-icon">{icon}</span><span className="stat-label">{label}</span></div><strong>{value}</strong><small>{note}</small></div>; }
createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);