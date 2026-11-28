import { Menu, LogOut } from "lucide-react";

export default function Topbar({ user, onMenu, onLogout }) {
  const initials = user.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <header className="topbar">
      <button className="icon-btn only-mobile" onClick={onMenu} aria-label="Open menu"><Menu size={22} /></button>
      <div className="spacer" />
      <div className="profile">
        <div className="avatar">{initials}</div>
        <div className="profile-text">
          <strong>{user.name}</strong>
          <span>{user.email}</span>
        </div>
      </div>
      <button className="btn btn-ghost" onClick={onLogout}><LogOut size={17} /> <span className="hide-sm">Log out</span></button>
    </header>
  );
}
