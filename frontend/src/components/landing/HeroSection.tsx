"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [animating, setAnimating] = useState(true);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    let isFirstRun = true;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          if (isFirstRun) {
            isFirstRun = false;
            setAnimating(true);
          } else {
            setAnimating(false);
            requestAnimationFrame(() => {
              setAnimKey((k) => k + 1);
              setAnimating(true);
            });
          }
        } else {
          setAnimating(false);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      key={animKey}
      className={`landing-hero ${animating ? "is-animating" : ""}`}
    >
      <div className="landing-hero-inner">
        <div className="landing-hero-content">
          <div className="landing-eyebrow">
            <span className="landing-eyebrow-line" />
            <span>AI-POWERED DECISION INTELLIGENCE</span>
          </div>

          <h1>
            Turn business
            <br />
            data into
            <br />
            <span className="landing-heading-light">
              smarter decisions<span className="landing-gold-dot">.</span>
            </span>
          </h1>

          <p className="landing-hero-description">
            Move beyond traditional reports. Predict business trends, identify
            potential risks and discover actionable insights with AI-powered decision
            intelligence.
          </p>

          <div className="landing-hero-actions">
            <Link href="/signup" className="landing-primary-button">
              Get started <span aria-hidden="true">↗</span>
            </Link>

            <a href="#features" className="landing-text-button">
              Explore platform <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="landing-hero-note">
            <span className="landing-note-dot" />
            <span>No credit card required · Instant workspace setup</span>
          </div>
        </div>

        <div className="landing-hero-visual">
          <div className="landing-visual-background" />
          <div className="landing-yellow-shape landing-yellow-top" />
          <div className="landing-yellow-shape landing-yellow-bottom" />
          <div className="landing-dotted-circle" />

          <div className="landing-hero-image">
            <img
              src="/images/hero-section.jpg"
              alt="Team analyzing retail intelligence data"
            />
          </div>

          <div className="landing-floating-card">
            <div className="landing-floating-icon">✦</div>
            <div>
              <small>AI recommendation</small>
              <strong>Demand is increasing</strong>
            </div>
          </div>

          <div className="landing-image-label">
            <div className="landing-label-icon">↗</div>
            <div>
              <strong>Business insights</strong>
              <small>Data-driven decisions</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}