import React from 'react';
import { pricingTiers } from '../data/mock';
import { Check } from 'lucide-react';

const Pricing = () => {
  return (
    <section id="pricing" className="section" style={{ background: 'var(--bg-section)' }}>
      <div className="container">
        <div className="section-title">
          <h2 className="heading-1">Simple, Transparent Pricing</h2>
          <p className="body-medium" style={{ marginTop: '0.75rem', color: 'var(--text-secondary)' }}>
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>
        
        <div className="pricing-grid">
          {pricingTiers.map((tier) => (
            <div key={tier.id} className={`pricing-card ${tier.popular ? 'popular' : ''}`}>
              {tier.popular && <div className="popular-badge">Most Popular</div>}
              
              <h3 className="heading-2">{tier.name}</h3>
              <div className="price">
                {tier.price}
                <span className="body-small">{tier.period}</span>
              </div>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                {tier.description}
              </p>
              
              <ul className="features-list">
                {tier.features.map((feature, index) => (
                  <li key={index} className="body-small">
                    <Check size={16} style={{ flexShrink: 0, color: 'var(--text-primary)' }} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={tier.popular ? 'btn-primary' : 'btn-secondary'}
                style={{ width: '100%', marginTop: '1rem' }}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;