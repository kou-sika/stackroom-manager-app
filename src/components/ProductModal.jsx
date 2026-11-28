import { useState } from "react";
import { X } from "lucide-react";
import { categories } from "../data/products.js";

export default function ProductModal({ product, onSave, onClose }) {
  const [form, setForm] = useState(
    product ?? { name: "", category: categories[0], price: "", stock: "" }
  );
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Enter a product name.";
    if (form.price === "" || Number(form.price) < 0) errs.price = "Enter a price of 0 or more.";
    if (form.stock === "" || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0)
      errs.stock = "Enter a whole number of 0 or more.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSave({ ...form, name: form.name.trim(), price: Number(form.price), stock: Number(form.stock) });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit} noValidate>
        <div className="panel-head">
          <h2>{product ? "Edit product" : "Add product"}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <div className="field">
          <label htmlFor="p-name">Product name</label>
          <input id="p-name" value={form.name} onChange={set("name")} className={errors.name ? "invalid" : ""} />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="p-cat">Category</label>
          <select id="p-cat" value={form.category} onChange={set("category")}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="grid-2">
          <div className="field">
            <label htmlFor="p-price">Price ($)</label>
            <input id="p-price" type="number" min="0" step="0.01" value={form.price} onChange={set("price")} className={errors.price ? "invalid" : ""} />
            {errors.price && <span className="error">{errors.price}</span>}
          </div>
          <div className="field">
            <label htmlFor="p-stock">Stock</label>
            <input id="p-stock" type="number" min="0" step="1" value={form.stock} onChange={set("stock")} className={errors.stock ? "invalid" : ""} />
            {errors.stock && <span className="error">{errors.stock}</span>}
          </div>
        </div>
        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary">{product ? "Save changes" : "Add product"}</button>
        </div>
      </form>
    </div>
  );
}
