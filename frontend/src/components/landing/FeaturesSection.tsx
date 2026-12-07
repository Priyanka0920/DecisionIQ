"use client";

import React, { useEffect, useRef, useState } from "react";

interface FeatureItem {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    number: "01",
    title: "Predictive Analytics",
    description:
      "Forecast future sales and product demand using historical business data and predictive models.",
    icon: "↗",
  },
  {
    number: "02",
    title: "Risk & Anomaly Detection",
    description:
      "Identify unusual business patterns, potential risks and unexpected changes before they impact operations.",
    icon: "⚡",
  },
  {
    number: "03",
    title: "What-If Analysis",
    description:
      "Explore different business scenarios and understand how changes can affect future outcomes.",
    icon: "◎",
  },
  {
    number: "04",
    title: "Decision Optimization",
    description:
      "Optimize inventory, pricing and operational choices to improve efficiency and profitability.",
    icon: "✳",
  },
  {
    number: "05",
    title: "RAG-Powered Business Q&A",
    description:
      "Ask natural language questions and receive grounded answers directly from your business data.",
    icon: "⌕",
  },
  {
    number: "06",
    title: "Explainable Recommendations",
    description:
      "Understand the reasoning behind every recommendation so you can act with confidence.",
    icon: "✦",
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const checkVisibility = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const inView = rect.top < vh * 0.85 && rect.bottom > 40;
      setVisible(inView);
    };

    checkVisibility();
    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility);

    return () => {
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", checkVisibility);
    };
  }, []);

  return (
    <section id="features" ref={sectionRef} className="landing-features section-space">
      <div className="landing-section-heading">
        <div className="landing-eyebrow">
          <span className="landing-eyebrow-line" />
          <span>WHAT DECISIONIQ OFFERS</span>
        </div>

        <h2>
          Everything you need to make <span>smarter decisions.</span>
        </h2>

        <p>
          Bring business data, intelligent analysis and actionable recommendations together in
          one platform.
        </p>
      </div>

      <div className="landing-feature-grid">
        {FEATURES.map((item, idx) => {
          const isTopRow = idx < 3;
          const delayMs = visible
            ? isTopRow
              ? idx * 90
              : 340 + (idx - 3) * 90
            : 0;

          return (
            <div
              key={item.number}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible
                  ? "translateY(0) scale(1)"
                  : "translateY(-24px) scale(0.98)",
                transition:
                  "opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease",
                transitionDelay: `${delayMs}ms`,
              }}
              className="landing-feature-card diq-card-reveal"
            >
              <div className="landing-feature-top">
                <div className="landing-feature-icon">{item.icon}</div>
                <span className="landing-feature-number">{item.number}</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="landing-feature-arrow" aria-hidden="true">
                →
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}