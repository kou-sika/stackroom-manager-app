import { LayoutDashboard, Package, ShoppingCart, Settings, Boxes, X } from "lucide-react";

export const NAV = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "products", label: "Products", icon: Package },
  { key: "orders", label: "Orders", icon: ShoppingCart },
  { key: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ active, onSelect, open, onClose }) {
  return (
    <>
      <div className={`backdrop ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-head">
          <div className="brand"><Boxes size={24} /> Stockroom</div>
          <button className="icon-btn only-mobile" onClick={onClose} aria-label="Close menu"><X size={20} /></button>
        </div>
        <nav>
          {NAV.map(({ key, label, icon: Icon }) => (
            <button key={key} className={`nav-item ${active === key ? "active" : ""}`}
              onClick={() => { onSelect(key); onClose(); }}>
              <Icon size={19} /> {label}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}
