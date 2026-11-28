import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Package, ShoppingCart, DollarSign, Construction } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { initialProducts } from "../data/products.js";
import Sidebar, { NAV } from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import StatCard from "../components/StatCard.jsx";
import ProductTable from "../components/ProductTable.jsx";
import ProductModal from "../components/ProductModal.jsx";

const SAMPLE_ORDERS = 248;
const SAMPLE_REVENUE = 48920;

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [view, setView] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [products, setProducts] = useState(initialProducts);
  const [modal, setModal] = useState(null); // null | { product?: object }

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const handleSave = (data) => {
    if (modal.product) {
      setProducts((list) => list.map((p) => (p.id === modal.product.id ? { ...p, ...data } : p)));
    } else {
      setProducts((list) => [...list, { ...data, id: Date.now() }]);
    }
    setModal(null);
  };

  const handleDelete = (p) => {
    if (window.confirm(`Delete "${p.name}"? This can't be undone.`)) {
      setProducts((list) => list.filter((x) => x.id !== p.id));
    }
  };

  const table = (
    <ProductTable products={products} onAdd={() => setModal({})}
      onEdit={(product) => setModal({ product })} onDelete={handleDelete} />
  );
  const currentLabel = NAV.find((n) => n.key === view).label;

  return (
    <div className="layout">
      <Sidebar active={view} onSelect={setView} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="content">
        <Topbar user={user} onMenu={() => setMenuOpen(true)} onLogout={handleLogout} />
        <main className="page">
          {view === "dashboard" && (
            <>
              <div className="welcome">
                <h1>Welcome back, {user.name.split(" ")[0]}</h1>
                <p className="muted">Here's how your store looks today.</p>
              </div>
              <div className="stats">
                <StatCard icon={Package} tone="blue" label="Total products" value={products.length} />
                <StatCard icon={ShoppingCart} tone="green" label="Total orders" value={SAMPLE_ORDERS.toLocaleString()} />
                <StatCard icon={DollarSign} tone="amber" label="Total revenue" value={`$${SAMPLE_REVENUE.toLocaleString()}`} />
              </div>
              {table}
            </>
          )}
          {view === "products" && (
            <>
              <div className="welcome"><h1>Products</h1></div>
              {table}
            </>
          )}
          {(view === "orders" || view === "settings") && (
            <div className="panel empty">
              <Construction size={36} />
              <h2>{currentLabel}</h2>
              <p>This section is a placeholder in the demo.</p>
            </div>
          )}
        </main>
      </div>
      {modal && <ProductModal product={modal.product} onSave={handleSave} onClose={() => setModal(null)} />}
    </div>
  );
}
