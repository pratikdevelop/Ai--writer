import React from 'react';
import { Sparkles } from 'lucide-react';

const Hero = () => {
  const scrollToDemo = () => {
    const element = document.getElementById('demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPricing = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-announcement">
          <Sparkles size={14} />
          <span>Powered by GPT-4o, Claude & Gemini</span>
        </div>
        
        <h1 className="heading-hero">
          Write Better Content <br />10x Faster with AI
        </h1>
        
        <p className="body-large" style={{ marginTop: '1.5rem', maxWidth: '650px', marginLeft: 'auto', marginRight: 'auto' }}>
          Transform your writing process with our AI-powered assistant. 
          Create blog posts, emails, social media content, and more in seconds.
        </p>
        
        <div className="hero-buttons">
          <button className="btn-primary" onClick={scrollToDemo}>
            Try Free Demo
          </button>
          <button className="btn-secondary" onClick={scrollToPricing}>
            View Pricing
          </button>
        </div>
        
        <p className="caption" style={{ marginTop: '1.5rem' }}>
          No credit card required • 5,000 free words
        </p>
      </div>
    </section>
  );
};

export default Hero;