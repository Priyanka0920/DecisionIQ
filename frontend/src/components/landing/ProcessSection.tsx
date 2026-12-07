"use client";

import React, { useEffect, useRef, useState } from "react";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  hasConnector?: boolean;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Connect & Prepare Data",
    description:
      "Ingest retail transactions, SKU stock levels, and promotional signals into a clean analytical layer.",
    hasConnector: true,
  },
  {
    number: "02",
    title: "Forecast & Detect Risks",
    description:
      "Run multi-horizon demand forecasts and flag stockouts, anomalies, or demand shifts early.",
    hasConnector: true,
  },
  {
    number: "03",
    title: "Act With Confidence",
    description:
      "Prioritize replenishment actions, explore what-if scenarios, and query insights in plain language.",
    hasConnector: false,
  },
];

export default function ProcessSection() {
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
    <section id="how-it-works" ref={sectionRef} className="landing-process section-space">
      <div className="landing-section-heading">
        <div className="landing-eyebrow">
          <span className="landing-eyebrow-line" />
          <span>HOW IT WORKS</span>
        </div>

        <h2>
          From raw data to <span>clear action.</span>
        </h2>

        <p>
          A streamlined workflow built to move from historical data to confident operational choices.
        </p>
      </div>

      <div className="landing-process-grid">
        {PROCESS_STEPS.map((step, idx) => (
          <div
            key={step.number}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible
                ? "translateY(0) scale(1)"
                : "translateY(-24px) scale(0.98)",
              transition:
                "opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease",
              transitionDelay: `${visible ? idx * 110 : 0}ms`,
            }}
            className="landing-process-card diq-card-reveal"
          >
            <div className="landing-process-number">{step.number}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            {step.hasConnector && <span className="landing-process-connector" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </section>
  );
}