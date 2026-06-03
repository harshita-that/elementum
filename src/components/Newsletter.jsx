import React, { useState } from 'react';
import './Newsletter.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="newsletter">
      <div className="newsletter-inner">

        {/* Decorative shapes */}
        <div className="nl-deco nl-deco-rect-pink" />
        <div className="nl-deco nl-deco-purple-half">
          <svg viewBox="0 0 80 100" width="80" height="100">
            <path d="M40 0 A40 40 0 0 1 80 40 L40 40Z" fill="#7B4FFF" opacity="0.9"/>
            <rect x="45" y="45" width="35" height="35" fill="#FF3EAC" opacity="0.7"/>
          </svg>
        </div>

        <h2 className="nl-title">
          Subscribe to<br />our newsletter
        </h2>
        <p className="nl-sub">To make your stay special and even more memorable</p>

        {submitted ? (
          <div className="nl-success">🎉 You're subscribed!</div>
        ) : (
          <form className="nl-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="nl-btn">Subscribe Now</button>
          </form>
        )}

      </div>
    </section>
  );
}
