import Link from "next/link";

export default function LandingFooter() {
  return (
    <>
      <section className="landing-about section-space" id="about">
        <div className="landing-about-content">
          <div className="landing-eyebrow">
            <span className="landing-eyebrow-line" />
            ABOUT DECISIONIQ
          </div>

          <h2>
            Better business
            <br />
            decisions start with
            <br />
            <span>better intelligence.</span>
          </h2>

          <p>
            DecisionIQ is an integrated AI-based decision intelligence
            platform designed to help enterprises move beyond traditional
            reporting. It combines predictive analytics, risk detection,
            scenario analysis and explainable recommendations to support
            informed business decisions.
          </p>

          <Link href="/signup" className="landing-primary-button">
            Explore DecisionIQ <span>↗</span>
          </Link>
        </div>

        <div className="landing-about-decoration">
          <div className="landing-about-circle landing-about-circle-one" />
          <div className="landing-about-circle landing-about-circle-two" />
          <div className="landing-about-center">
            <span>D</span>
            <strong>DecisionIQ</strong>
            <small>Intelligence for better decisions</small>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <Link href="/" className="landing-logo">
            <span className="landing-logo-icon">D</span>
            <span>
              Decision<span>IQ</span>
            </span>
          </Link>

          <p>
            Turning business data into meaningful decisions.
          </p>

          
        </div>

        <div className="landing-copyright">
  © 2026 DecisionIQ. All rights reserved.
</div>
      </footer>
    </>
  );
}