import React from 'react';
import './Hero.css';

const teamMembers = [
  { id: 1, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face' },
  { id: 2, img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&h=120&fit=crop&crop=face' },
  { id: 3, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face' },
  { id: 4, img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=face' },
  { id: 5, img: 'https://images.unsplash.com/photo-1557862921-37829c790f19?w=120&h=120&fit=crop&crop=face' },
  { id: 6, img: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=120&h=120&fit=crop&crop=face' },
  { id: 7, img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&h=120&fit=crop&crop=face' },
];

export default function Hero() {
  return (
    <section className="hero" id="home">

      {/* Decorative shapes */}
      <div className="deco deco-squiggle">
        <svg width="50" height="110" viewBox="0 0 50 110" fill="none">
          <path d="M25 5 C5 25 45 45 25 65 C5 85 45 100 25 115" stroke="#111" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </svg>
      </div>
      <div className="deco deco-purple-blob">
        <svg width="55" height="65" viewBox="0 0 55 65" fill="none">
          <path d="M50 18 C50 4 37 0 26 5 C13 10 0 23 5 42 C9 57 28 65 42 56 C53 48 50 32 50 18Z" fill="#7B4FFF"/>
        </svg>
      </div>

      <div className="hero-content">
        <h1 className="hero-title">
          The thinkers and doers were{' '}
          <span className="highlight-pink">changing</span>{' '}
          the <span className="highlight-green">status</span> Quo with
        </h1>
        <p className="hero-subtitle">
          We are a team of strategists, designers communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.
        </p>
      </div>

      <div className="hero-team">
        {teamMembers.map((m, i) => (
          <div key={m.id} className="team-avatar" style={{ animationDelay: `${i * 0.2}s` }}>
            <img src={m.img} alt="" />
          </div>
        ))}
      </div>

      <div className="hero-border-bottom" />
    </section>
  );
}
