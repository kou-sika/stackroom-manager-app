import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Boxes, Plus, Package, BarChart3, ShieldCheck, Bell, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import "./landing.css";

const features = [
  { icon: Package, title: "All products in one place", text: "Add, edit and organise every product with price, category and stock." },
  { icon: Bell, title: "Low-stock alerts", text: "Spot items running low or out of stock before customers do." },
  { icon: BarChart3, title: "Clear overview", text: "Simple stats show your catalogue size, value and stock health." },
  { icon: ShieldCheck, title: "Secure access", text: "Your workspace stays behind a private login." },
];

const preview = [
  { name: "Wireless Headphones", stock: "42 in stock", tone: "good" },
  { name: "Mechanical Keyboard", stock: "6 left", tone: "warn" },
  { name: "Standing Desk Mat", stock: "Out of stock", tone: "bad" },
];

export default function Landing() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const join = (e) => {
    e.preventDefault();
    navigate("/register", { state: { email: email.trim() } });
  };

  return (
    <div className="lp">
      <header className="lp-nav">
        <div className="brand lp-brand"><Boxes size={26} /> Stockroom</div>
        <nav className="lp-links">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
        </nav>
        {isAuthenticated
          ? <Link to="/admin" className="btn btn-primary">Go to dashboard</Link>
          : <Link to="/login" className="btn btn-ghost">Log in</Link>}
      </header>

      <section className="lp-hero">
        <div className="lp-copy">
          <h1>Product management for everyone.</h1>
          <p>Track products, prices and stock levels from one clear workspace. Know what's on every shelf, from any device.</p>
          <div className="lp-actions">
            <Link to="/register" className="btn btn-primary lp-big"><Plus size={18} /> New workspace</Link>
            <form className="lp-join" onSubmit={join}>
              <input type="email" placeholder="Enter your email" value={email}
                onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
              <button type="submit" className="lp-join-btn" disabled={!email.trim()}>Join</button>
            </form>
          </div>
          <hr />
          <p className="lp-small">Already have an account? <Link to="/login" className="link">Log in</Link></p>
        </div>

        <div className="lp-visual" aria-hidden="true">
          <div className="lp-planet" />
          <div className="lp-moon" />
          <div className="lp-card">
            <div className="lp-card-head"><strong>Products</strong><span className="badge good">Live</span></div>
            {preview.map((p) => (
              <div className="lp-row" key={p.name}>
                <span className="lp-dot" />
                <span>{p.name}</span>
                <span className={`badge ${p.tone}`}>{p.stock}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="lp-section">
        <h2>Everything you need to stay stocked</h2>
        <div className="lp-grid">
          {features.map(({ icon: Icon, title, text }) => (
            <div className="lp-feature" key={title}>
              <div className="stat-icon blue"><Icon size={22} /></div>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="lp-section lp-cta">
        <h2>Ready to get organised?</h2>
        <p className="muted">Create a free account in under a minute.</p>
        <Link to="/register" className="btn btn-primary lp-big">Get started <ArrowRight size={18} /></Link>
      </section>

      <footer className="lp-footer">© {new Date().getFullYear()} Stockroom · Product Manager</footer>
    </div>
  );
}
