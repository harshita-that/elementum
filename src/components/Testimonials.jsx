import React, { useState } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    text: "Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hadn't used, which have also proved to be easy to use and reliable.",
    author: "James K.",
    role: "CEO, TechVentures",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
  },
];

const sideAvatars = [
  { img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&h=80&fit=crop&crop=face", side: 'left', top: '10%' },
  { img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face", side: 'left', top: '40%' },
  { img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face", side: 'left', top: '70%' },
  { img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face", side: 'right', top: '5%' },
  { img: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=80&h=80&fit=crop&crop=face", side: 'right', top: '35%' },
  { img: "https://images.unsplash.com/photo-1557862921-37829c790f19?w=80&h=80&fit=crop&crop=face", side: 'right', top: '65%' },
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="contact">
      <div className="testimonials-inner">

        {/* Side avatars left */}
        <div className="side-avatars left">
          {sideAvatars.filter(a => a.side === 'left').map((a, i) => (
            <div key={i} className="side-avatar" style={{ top: a.top }}>
              <img src={a.img} alt="" />
            </div>
          ))}
        </div>

        {/* Center content */}
        <div className="testimonials-center">
          <h2 className="testimonials-title">
            What our customer<br />
            says <span className="t-highlight">About Us</span>
          </h2>

          <div className="testimonial-card">
            <div className="quote-mark open">"</div>
            <p className="testimonial-text">{testimonials[0].text}</p>
            <div className="quote-mark close">"</div>
          </div>

          <div className="testimonial-author">
            <img src={testimonials[0].img} alt={testimonials[0].author} />
            <div>
              <p className="author-name">{testimonials[0].author}</p>
              <p className="author-role">{testimonials[0].role}</p>
            </div>
          </div>
        </div>

        {/* Side avatars right */}
        <div className="side-avatars right">
          {sideAvatars.filter(a => a.side === 'right').map((a, i) => (
            <div key={i} className="side-avatar" style={{ top: a.top }}>
              <img src={a.img} alt="" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
