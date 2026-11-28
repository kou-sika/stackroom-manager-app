import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Mail, User } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import AuthShell from "../components/AuthShell.jsx";
import PasswordInput from "../components/PasswordInput.jsx";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Register() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});

  if (isAuthenticated) return <Navigate to="/admin" replace />;

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = "Enter your full name (at least 2 characters).";
    if (!form.email.trim()) errs.email = "Enter your email address.";
    else if (!EMAIL_RE.test(form.email.trim())) errs.email = "Enter a valid email address.";
    if (!form.password) errs.password = "Create a password.";
    else if (form.password.length < 8) errs.password = "Use at least 8 characters.";
    else if (!/\d/.test(form.password) || !/[A-Za-z]/.test(form.password))
      errs.password = "Include at least one letter and one number.";
    if (!form.confirm) errs.confirm = "Confirm your password.";
    else if (form.confirm !== form.password) errs.confirm = "Passwords do not match.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const res = register(form.name, form.email, form.password);
    if (!res.ok) return setErrors({ form: res.error });
    navigate("/login", { replace: true, state: { registered: true, email: form.email.trim() } });
  };

  return (
    <AuthShell title="Create your account" subtitle="Start managing your catalog in minutes.">
      <form onSubmit={handleSubmit} noValidate>
        {errors.form && <div className="alert">{errors.form}</div>}
        <div className="field">
          <label htmlFor="name">Full name</label>
          <div className="input-wrap">
            <User size={18} className="input-icon" />
            <input id="name" name="full-name-field" value={form.name} onChange={set("name")} placeholder="Jane Doe"
             autoComplete="off" className={`has-icon ${errors.name ? "invalid" : ""}`} />
          </div>
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="reg-email">Email</label>
          <div className="input-wrap">
            <Mail size={18} className="input-icon" />
            <input id="reg-email" name="reg-email-field" type="email" value={form.email} onChange={set("email")}
            placeholder="you@company.com" autoComplete="off"
            className={`has-icon ${errors.email ? "invalid" : ""}`} />
          </div>
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
        <div className="field">
          <label htmlFor="reg-password">Password</label>
          <PasswordInput id="reg-password" value={form.password} onChange={set("password")}
            placeholder="At least 8 characters" autoComplete="new-password" invalid={!!errors.password} />
          {errors.password && <span className="error">{errors.password}</span>}
        </div>
        <div className="field">
          <label htmlFor="confirm">Confirm password</label>
          <PasswordInput id="confirm" value={form.confirm} onChange={set("confirm")}
            placeholder="Repeat your password" autoComplete="new-password" invalid={!!errors.confirm} />
          {errors.confirm && <span className="error">{errors.confirm}</span>}
        </div>
        <button className="btn btn-primary btn-block" type="submit">Register</button>
        <p className="switch">Already have an account? <Link to="/login" className="link">Log in</Link></p>
      </form>
    </AuthShell>
  );
}
