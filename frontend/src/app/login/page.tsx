"use client";

import { useState } from "react";
import AuthLayout from "@/components/auth/AuthLayout";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    // Frontend demo only. Connect this to your login API later.
    window.location.href = "/dashboard";
  };

  return (
    <AuthLayout
      eyebrow="WELCOME BACK"
      heading="Welcome back"
      description="Sign in to your DecisionIQ workspace and continue making informed business decisions."
      footerText="Don't have an account?"
      footerLinkText="Create account"
      footerHref="/signup"
    >
      <form className="auth-form" onSubmit={handleLogin}>
        <div className="auth-field">
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="auth-field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="auth-error">{error}</p>}

        <button className="auth-submit" type="submit">
          Sign in <span aria-hidden="true">→</span>
        </button>
      </form>
    </AuthLayout>
  );
}