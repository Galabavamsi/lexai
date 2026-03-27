"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

const DEMO_ACCOUNTS = [
  { email: "sharma@lexai.in",  name: "Adv. Ranjit Sharma", role: "Lead Counsel" },
  { email: "meera@lexai.in",   name: "Meera Desai",        role: "Senior Associate" },
  { email: "vikram@lexai.in",  name: "Vikram Kumar",       role: "Research Associate" },
];

export default function LoginPage() {
  const { login, user, loading } = useAuth();
  const router = useRouter();
  const [email,    setEmail]    = useState("sharma@lexai.in");
  const [password, setPassword] = useState("lexai123");
  const [error,    setError]    = useState("");
  const [busy,     setBusy]     = useState(false);

  // Already logged in → redirect
  useEffect(() => {
    if (!loading && user) router.replace("/");
  }, [user, loading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await login(email, password);
    if (res.ok) {
      router.replace("/");
    } else {
      setError(res.error ?? "Login failed.");
      setBusy(false);
    }
  };

  if (loading) return null;

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Branding */}
        <div className="login-brand">
          <div className="login-logo">LexAI</div>
          <div className="login-tagline">Legal Intelligence Platform</div>
          <div className="login-sub">Powered by Gemini 2.5 Pro · Google Solution Challenge 2026</div>
        </div>

        {/* Form */}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label className="login-label">Email</label>
            <input
              className="login-input"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div className="login-field">
            <label className="login-label">Password</label>
            <input
              className="login-input"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="login-error">{error}</div>}

          <button className="login-btn" type="submit" disabled={busy}>
            {busy ? "Authenticating…" : "Sign In →"}
          </button>
        </form>

        {/* Demo accounts quick-fill */}
        <div className="demo-section">
          <div className="demo-label">Demo Accounts (password: <code>lexai123</code>)</div>
          <div className="demo-accounts">
            {DEMO_ACCOUNTS.map(a => (
              <button
                key={a.email}
                className="demo-account"
                type="button"
                onClick={() => { setEmail(a.email); setPassword("lexai123"); setError(""); }}
              >
                <div className="demo-avatar">{a.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</div>
                <div>
                  <div className="demo-name">{a.name}</div>
                  <div className="demo-role">{a.role}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="login-bg-text" aria-hidden>LexAI</div>
    </div>
  );
}
