import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeroWallStrip from "./HeroWallStrip";
import MobileVideoHero from "./MobileVideoHero";

export default function Hero() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 768px)").matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleCheckClick = (e) => {
    e.preventDefault();
    const el = document.getElementById("inquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (isMobile) {
    return (
      <div className="ew-hero-mobile-wrap">
        <MobileVideoHero onBookClick={handleCheckClick} />
      </div>
    );
  }

  return (
    <section className="ew-hero-section ew-hero-desktop" id="hero" aria-label="Hero Section">
      {/* Background landscape wedding photo with vertical wine gradient overlay */}
      <div className="ew-hero-bg-wrap">
        <img
          src="/assets/hero-bg.jpg"
          alt="Ethnic Weddings couple portrait in traditional attire"
          className="ew-hero-bg-img"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          width="1920"
          height="1080"
        />
        <div className="ew-hero-gradient-overlay" />
      </div>

      {/* Hero Inner Centred Content */}
      <div className="ew-hero-inner">
        {/* Top: Centred Heading */}
        <div className="ew-hero-top" style={{ marginBottom: "20px" }}>
          <span className="ew-hero-eyebrow">
            WEDDING PHOTOGRAPHY &amp; FILMS · <span className="ew-ta-eyebrow" style={{ fontSize: "1.02rem", fontWeight: 600, letterSpacing: "0.06em" }}>திருமண புகைப்படம் &amp; திரைப்படம்</span>
          </span>
          <h1 className="ew-hero-title" style={{ margin: "10px auto 0" }}>
            Every Moment Tells a
            <span className="ew-hero-gold-line">Beautiful Story</span>
          </h1>
        </div>

        {/* Middle: Tilted photo wall strip */}
        <HeroWallStrip />

        {/* Bottom: CTA buttons */}
        <div className="ew-hero-cta-group">
          <a href="#inquiry" onClick={handleCheckClick} className="ew-btn-gold ew-hero-btn-book">
            Book Your Date
          </a>
          <Link to="/contact" className="ew-btn-outline ew-hero-btn-contact">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
