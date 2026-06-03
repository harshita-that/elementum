import React from 'react';
import './About.css';

export default function About() {
  return (
    <section className="about" id="studio">
      <div className="about-inner">

        {/* Left block */}
        <div className="about-left">
          <div className="about-img-wrap">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&h=400&fit=crop"
              alt="Team meeting"
            />
            <div className="about-deco-triangle t1" />
            <div className="about-deco-triangle t2" />
            <div className="about-glow" />
          </div>
        </div>

        {/* Right block */}
        <div className="about-right">
          <h2 className="about-title">
            <span className="about-underline">Tomorrow</span> should<br />
            be better than <span className="about-underline yellow">today</span>
          </h2>
          <p className="about-text">
            We are a team of strategists, designers communicators, researchers.
            Together, we believe that progress only happens when you refuse
            to play things safe.
          </p>
          <a href="#" className="read-more">Read more ——————</a>

          <div className="about-deco-rect" />
          <div className="about-deco-rect-outline" />
        </div>

      </div>

      {/* See how section */}
      <div className="see-how">
        <div className="see-how-left">
          <div className="see-how-img-wrap">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&h=400&fit=crop"
              alt="Team collaboration"
            />
          </div>
        </div>
        <div className="see-how-right">
          <h2 className="see-how-title">
            <span className="see-how-highlight">See</span> how we can<br />
            help you <span className="see-how-underline">progress</span>
          </h2>
          <p className="see-how-text">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>
          <a href="#" className="read-more">Read more ——————</a>
        </div>
      </div>
    </section>
  );
}
