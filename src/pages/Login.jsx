import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../store/AuthContext.jsx";

export default function Login() {
  const { isAdmin, login } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAdmin) return <Navigate to="/admin" replace />;

  const onSubmit = (e) => {
    e.preventDefault();
    if (login(password)) {
      navigate("/admin", { replace: true });
    } else {
      setError("Password salah. Coba lagi.");
      setPassword("");
    }
  };

  return (
    <section className="login">
      <h1>Masuk Admin</h1>
      <p className="lead">Masukkan password untuk mengelola mata pelajaran.</p>
      <form className="form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            className={error ? "invalid" : ""}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? "login-error" : undefined}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError("");
            }}
          />
          {error && (
            <p id="login-error" className="error" role="alert">
              {error}
            </p>
          )}
        </div>
        <button type="submit" className="btn btn-primary">
          Masuk
        </button>
      </form>
    </section>
  );
}
