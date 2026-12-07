"use client";

import Link from "next/link";
import React from "react";

type AuthLayoutProps = {
  eyebrow: string;
  heading: string;
  description: string;
  children: React.ReactNode;
  footerText: string;
  footerLinkText: string;
  footerHref: string;
};

export default function AuthLayout({
  eyebrow,
  heading,
  description,
  children,
  footerText,
  footerLinkText,
  footerHref,
}: AuthLayoutProps) {
  return (
    <main className="auth-page">
      <div className="auth-shell">
        {/* Left information panel */}
        <section className="auth-info">
          <Link href="/" className="auth-brand">
            <span>
              Decision<span className="auth-brand-accent">IQ</span>
            </span>
          </Link>

          <div className="auth-info-content auth-slide-left">
            <p className="auth-eyebrow">SMARTER BUSINESS DECISIONS</p>

            <h1>
              Make your data work
              <br />
              for you.
            </h1>

            <p className="auth-info-description">
              Bring your business insights, predictive analytics and
              AI-powered recommendations together in one intelligent workspace.
            </p>

            <ul className="auth-benefits">
              <li>
                <span className="auth-check">✓</span>
                Predict future business trends
              </li>
              <li>
                <span className="auth-check">✓</span>
                Identify risks and unusual patterns
              </li>
              <li>
                <span className="auth-check">✓</span>
                Explore scenarios and smarter decisions
              </li>
            </ul>
          </div>

          <div className="auth-decoration" />
        </section>

        {/* Right form panel */}
        <section className="auth-form-panel">
          <div className="auth-form-content auth-slide-right">
            <Link href="/" className="auth-mobile-brand">
              <span>
                Decision<span className="auth-brand-accent">IQ</span>
              </span>
            </Link>

            <Link href="/" className="auth-back-link">
              <span aria-hidden="true">←</span>
              <span>Back to home</span>
            </Link>

            <div>
              <span className="auth-pill">{eyebrow}</span>
            </div>

            <h2 className="auth-heading">{heading}</h2>
            <p className="auth-description">{description}</p>

            {children}

            <div className="auth-footer">
              {footerText}{" "}
              <Link href={footerHref}>{footerLinkText}</Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}