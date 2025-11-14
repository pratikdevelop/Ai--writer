import React from 'react';
import { testimonials } from '../data/mock';
import { Star } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="section" style={{ background: 'var(--bg-section)' }}>
      <div className="container">
        <div className="section-title">
          <h2 className="heading-1">Loved by Content Creators</h2>
          <p className="body-medium" style={{ marginTop: '0.75rem', color: 'var(--text-secondary)' }}>
            Join thousands of happy users who are writing better and faster
          </p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="avatar">{testimonial.avatar}</div>
                <div>
                  <h4 className="body-medium" style={{ fontWeight: 600, marginBottom: '0.25rem' }}>
                    {testimonial.name}
                  </h4>
                  <p className="caption">
                    {testimonial.role} @ {testimonial.company}
                  </p>
                </div>
              </div>
              
              <p className="body-small" style={{ lineHeight: 1.6 }}>
                {testimonial.content}
              </p>
              
              <div className="rating" style={{ display: 'flex', gap: '0.25rem', marginTop: '1rem' }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;