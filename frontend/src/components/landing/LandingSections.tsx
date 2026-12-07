import Link from "next/link";
const features = [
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
    icon: "⌁",
  },
  {
    number: "03",
    title: "What-If Analysis",
    description:
      "Explore different business scenarios and understand how decisions may affect future outcomes.",
    icon: "◈",
  },
  {
    number: "04",
    title: "Decision Optimization",
    description:
      "Discover data-driven solutions that help improve resource allocation and business performance.",
    icon: "◎",
  },
  {
    number: "05",
    title: "RAG-Powered Business Q&A",
    description:
      "Ask questions about your business data and receive relevant answers using AI-powered retrieval.",
    icon: "✳",
  },
  {
    number: "06",
    title: "Explainable Recommendations",
    description:
      "Understand why a recommendation is suggested through clear explanations and supporting insights.",
    icon: "◉",
  },
];

const steps = [
  {
    number: "01",
    title: "Connect your data",
    description:
      "Bring together your business data from relevant enterprise sources.",
  },
  {
    number: "02",
    title: "Analyze and understand",
    description:
      "AI models analyze patterns, predict trends and identify potential risks.",
  },
  {
    number: "03",
    title: "Explore possibilities",
    description:
      "Evaluate scenarios and compare possible business outcomes.",
  },
  {
    number: "04",
    title: "Make better decisions",
    description:
      "Receive explainable, data-backed recommendations for decision-making.",
  },
];

export function FeaturesSection() {
  return (
    <section className="diq-section" id="features">
      <div className="diq-section-heading">
        <span className="diq-section-label">WHAT DECISIONIQ OFFERS</span>
        <h2>
          Everything you need to make
          <br />
          <span>smarter business decisions.</span>
        </h2>
        <p>
          Transform complex business data into meaningful insights
          with an integrated decision intelligence platform.
        </p>
      </div>

      <div className="diq-feature-grid">
        {features.map((feature) => (
          <article className="diq-feature-card" key={feature.number}>
            <div className="diq-feature-top">
              <span className="diq-feature-icon">{feature.icon}</span>
              <span className="diq-feature-number">{feature.number}</span>
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <span className="diq-feature-arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="diq-process-section" id="how-it-works">
      <div className="diq-section-heading">
        <span className="diq-section-label">HOW IT WORKS</span>
        <h2>
          From business data to
          <br />
          <span>confident decisions.</span>
        </h2>
        <p>
          A structured approach that turns enterprise information
          into actionable business intelligence.
        </p>
      </div>

      <div className="diq-steps-grid">
        {steps.map((step) => (
          <article className="diq-step-card" key={step.number}>
            <span className="diq-step-number">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="diq-about-section" id="about">
      <div className="diq-about-content">
        <span className="diq-section-label">ABOUT DECISIONIQ</span>
        <h2>
          More than reports.
          <br />
          <span>Intelligence for every decision.</span>
        </h2>
        <p>
          Traditional business intelligence helps organizations
          understand what happened. DecisionIQ goes further by
          combining predictive analytics, risk detection,
          scenario analysis and explainable AI recommendations
          to help decision-makers understand what could happen
          and what they can do next.
        </p>
        <a href="#features" className="diq-primary-button">
          Explore capabilities <span>↗</span>
        </a>
      </div>

      <div className="diq-about-visual">
        <div className="diq-about-circle">D</div>
        <div className="diq-about-caption">
          <strong>Data → Intelligence → Decisions</strong>
          <span>One integrated decision intelligence platform</span>
        </div>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="diq-footer">
      <Link href="/" className="diq-home-brand">
        <span className="diq-home-logo">D</span>
        <span>
          Decision<span className="diq-gold">IQ</span>
        </span>
      </Link>

      <p>
        Turning business data into smarter decisions.
      </p>

      <span className="diq-footer-copy">
        © {new Date().getFullYear()} DecisionIQ. All rights reserved.
      </span>
    </footer>
  );
}
