import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import AuthShell from "../components/AuthShell.jsx";
import PasswordInput from "../components/PasswordInput.jsx";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const justRegistered = !!location.state?.registered;

  // Email is filled only right after registering. Otherwise empty.
  const [email, setEmail] = useState(location.state?.email || "");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  if (isAuthenticated) return <Navigate to="/admin" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!email.trim()) errs.email = "Enter your email address.";
    else if (!EMAIL_RE.test(email.trim())) errs.email = "Enter a valid email address.";
    if (!password) errs.password = "Enter your password.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const res = login(email, password);
    if (!res.ok) return setErrors({ form: res.error });
    navigate("/admin", { replace: true });
  };

  return (
    <AuthShell title="Welcome back" subtitle="Log in to manage your products.">
      <form onSubmit={handleSubmit} noValidate autoComplete="off">
        {justRegistered && !errors.form && <div className="notice">Account created! Please log in.</div>}
        {errors.form && <div className="alert">{errors.form}</div>}
        <div className="field">
          <label htmlFor="email">Email</label>
          <div className="input-wrap">
            <Mail size={18} className="input-icon" />
            <input id="email" name="login-email-field" type="email" value={email}
              placeholder="Enter your email ID" autoComplete="off"
              className={`has-icon ${errors.email ? "invalid" : ""}`}
              onChange={(e) => setEmail(e.target.value)} />
          </div>
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <PasswordInput id="password" value={password} placeholder="Enter your password"
            autoComplete="new-password" invalid={!!errors.password}
            onChange={(e) => setPassword(e.target.value)} />
          {errors.password && <span className="error">{errors.password}</span>}
        </div>
        <div className="row-between">
          <span />
          <Link to="/forgot-password" className="link">Forgot password?</Link>
        </div>
        <button className="btn btn-primary btn-block" type="submit">Log in</button>
        <p className="switch">New here? <Link to="/register" className="link">Create an account</Link></p>
      </form>
    </AuthShell>
  );
}