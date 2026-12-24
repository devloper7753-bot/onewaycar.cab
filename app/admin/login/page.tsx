"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("oneway_admin_auth") === "true") router.replace("/admin");
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Invalid email or password");
      router.replace("/admin");
    } catch (error) { setLoading(false); setError(error instanceof Error ? error.message : "Unable to sign in"); }
  }

  return <main className="auth-shell"><div className="auth-brand"><a className="brand" href="/"><span className="brand-mark">↗</span><span>oneway<span className="orange">.cab</span></span></a><a className="back-site" href="/">← Back to website</a></div><section className="auth-card"><div className="auth-icon">⌁</div><span className="eyebrow small">ADMIN WORKSPACE</span><h1>Welcome back</h1><p className="auth-subtitle">Sign in to manage your SEO pages and routes.</p><form onSubmit={handleSubmit}><label>Email address<input type="email" placeholder="admin@onewaycar.in" value={email} onChange={event => setEmail(event.target.value)} required /></label><label>Password<span className="password-label"><span>Password</span><a href="#support">Forgot password?</a></span><input type="password" placeholder="Enter your password" value={password} onChange={event => setPassword(event.target.value)} required /></label>{error&&<div className="auth-error">{error}</div>}<button className="primary full auth-submit" type="submit" disabled={loading}>{loading ? "Signing in…" : "Sign in to dashboard  →"}</button></form><div className="demo-note"><span>ⓘ</span><div><b>Demo access</b><small>admin@onewaycar.in · admin123</small></div></div></section><p className="auth-footer">Protected admin area · <a href="tel:+918826559684">Need help?</a></p></main>;
}
