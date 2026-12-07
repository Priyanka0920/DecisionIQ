import Link from "next/link";

export default function LandingNavbar() {
  return (
    <header className="landing-navbar">
      <div className="landing-nav-inner">
        <Link href="/" className="landing-logo">
          
          <span>
            Decision<span>IQ</span>
          </span>
        </Link>

        
<nav className="landing-nav-links">
  <Link href="#home" className="active">Home</Link>
  <Link href="#features">Features</Link>
  <Link href="#how-it-works">How it works</Link>
  <Link href="#about">About Us</Link>
</nav>


        <div className="landing-nav-actions">
          <Link href="/login" className="landing-login">
            Log in
          </Link>
          <Link href="/signup" className="landing-nav-button">
            Get started <span>↗</span>
          </Link>
        </div>
      </div>
    </header>
  );
}