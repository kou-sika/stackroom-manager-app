import { Boxes } from "lucide-react";

export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <div className="brand"><Boxes size={26} /> Stockroom</div>
        <h2>Know what's on every shelf.</h2>
        <p>Track products, prices and stock levels from one clear workspace.</p>
      </aside>
      <main className="auth-main">
        <div className="auth-card">
          <h1>{title}</h1>
          <p className="muted">{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  );
}
