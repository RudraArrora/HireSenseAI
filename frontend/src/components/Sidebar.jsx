import {
  ArrowRight,
  AudioLines,
  FileText,
  History,
  LayoutDashboard,
  LogOut,
  Mic,
  Sparkles,
} from "lucide-react";
import { MENU } from "../lib/constants";
import { initials } from "../lib/utils";

const ICONS = {
  dashboard: LayoutDashboard,
  resume: FileText,
  interview: Mic,
  history: History,
};

export default function Sidebar({
  collapsed,
  page,
  records,
  user,
  onNavigate,
  onLogout,
}) {
  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <button className="brand" onClick={() => onNavigate("dashboard")}>
        <span className="brand-mark">
          <AudioLines size={21} />
        </span>
        <span className="brand-text">
          HireSense<span>AI</span>
        </span>
      </button>
      <div className="workspace">
        <span>WORKSPACE</span>
        <span className="workspace-caption">PERSONAL STUDIO</span>
      </div>
      <nav className="nav">
        {MENU.map((item) => {
          const Icon = ICONS[item.id];
          const isActive =
            page === item.id || (item.id === "resume" && page === "results");
          return (
            <button
              key={item.id}
              className={isActive ? "active" : ""}
              onClick={() => onNavigate(item.id)}
              title={item.name}
            >
              <Icon size={19} />
              <span>{item.name}</span>
              {item.id === "history" && records.length > 0 && (
                <b className="nav-count">{records.length}</b>
              )}
            </button>
          );
        })}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-tip">
          <span className="tip-icon">
            <Sparkles size={18} />
          </span>
          <b>Your best interview starts here.</b>
          <p>Keep practicing and make progress measurable.</p>
          <button onClick={() => onNavigate("resume")}>
            Analyze resume <ArrowRight size={14} />
          </button>
        </div>
        <button className="sidebar-profile" onClick={onLogout} title="Sign out">
          <span className="avatar">{initials(user.name)}</span>
          <span className="profile-details">
            <strong>{user.name}</strong>
            <small>Sign out</small>
          </span>
          <LogOut size={17} />
        </button>
      </div>
    </aside>
  );
}
