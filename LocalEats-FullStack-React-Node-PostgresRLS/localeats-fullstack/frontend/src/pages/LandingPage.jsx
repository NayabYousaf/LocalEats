import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Map, Share2, Lock } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import './LandingPage.css';

export default function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-hero">
        <div className="landing-overlay" />
        <header className="landing-nav">
          <Link to="/">
            <BrandLogo size="lg" />
          </Link>
          <nav className="landing-nav-links">
            <a href="#top">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <Link to="/login" className="nav-btn-login">Log In</Link>
            <Link to="/signup" className="nav-btn-signup">Sign Up</Link>
          </nav>
        </header>

        <div className="landing-content" id="top">
          <div className="landing-copy">
            <h1>
              Discover, Save &amp;<br />
              Remember Your<br />
              <span className="text-highlight">Favorite Food Places</span>
            </h1>
            <p className="landing-subtitle">
              A personal restaurant map to save, organize, and share the places you love.
            </p>
            <Link to="/signup" className="landing-cta-btn">
              Get Started <ArrowRight size={20} />
            </Link>
          </div>
          <div className="landing-food-showcase" aria-hidden="true">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85"
              alt="Gourmet burger and fries"
            />
          </div>
        </div>

        <section className="landing-features-bar" id="features">
          <div className="feature-item"><MapPin size={28} /><span>Save Restaurants</span></div>
          <div className="feature-item"><Map size={28} /><span>View on Map</span></div>
          <div className="feature-item"><Share2 size={28} /><span>Share with Friends</span></div>
          <div className="feature-item"><Lock size={28} /><span>Keep it Private</span></div>
        </section>
      </div>
    </div>
  );
}
