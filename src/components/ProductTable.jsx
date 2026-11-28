import { Plus, Pencil, Trash2, PackageOpen } from "lucide-react";

const stockStatus = (n) => (n === 0 ? ["Out of stock", "bad"] : n < 10 ? ["Low stock", "warn"] : ["In stock", "good"]);

export default function ProductTable({ products, onAdd, onEdit, onDelete }) {
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>Products</h2>
          <p className="muted">{products.length} items in your catalog</p>
        </div>
        <button className="btn btn-primary" onClick={onAdd}><Plus size={18} /> Add product</button>
      </div>
      {products.length === 0 ? (
        <div className="empty">
          <PackageOpen size={36} />
          <p>No products yet. Add your first product to get started.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th className="right">Actions</th></tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const [label, tone] = stockStatus(p.stock);
                return (
                  <tr key={p.id}>
                    <td data-label="Product"><strong>{p.name}</strong></td>
                    <td data-label="Category">{p.category}</td>
                    <td data-label="Price">${Number(p.price).toFixed(2)}</td>
                    <td data-label="Stock">{p.stock} <span className={`badge ${tone}`}>{label}</span></td>
                    <td data-label="Actions" className="right">
                      <button className="icon-btn" onClick={() => onEdit(p)} aria-label={`Edit ${p.name}`}><Pencil size={17} /></button>
                      <button className="icon-btn danger" onClick={() => onDelete(p)} aria-label={`Delete ${p.name}`}><Trash2 size={17} /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
