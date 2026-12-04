import { Menu } from "lucide-react";
import { PAGE_TITLES } from "../lib/constants";
import { initials } from "../lib/utils";

export default function Topbar({ page, user, onToggleMenu }) {
  return (
    <header className="topbar">
      <div className="top-left">
        <button
          className="icon-button mobile-menu"
          aria-label="Toggle menu"
          onClick={onToggleMenu}
        >
          <Menu size={20} />
        </button>
        <span className="breadcrumb">
          Workspace <span>/</span> <b>{PAGE_TITLES[page]}</b>
        </span>
      </div>
      <div className="top-actions">
        <span className="top-chip">
          <span className="live-dot" /> AI-powered workspace
        </span>
        <span className="avatar small">{initials(user.name)}</span>
      </div>
    </header>
  );
}
