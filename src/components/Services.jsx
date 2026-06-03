import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import './Services.css';

const services = [
  {
    id: 1,
    tag: 'Office of multiple interest content',
    title: 'Collaborative & partnership',
  },
  {
    id: 2,
    tag: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
  },
  {
    id: 3,
    tag: 'Delta faucit content, social, digital',
    title: 'Piloting digital confidence',
  },
];

export default function Services() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="services" id="services">
      <div className="services-inner">
        <div className="services-header">
          <h2 className="services-title">
            What we <span className="services-can">can</span>
            <br />
            <span className="services-offer">offer</span> you!
          </h2>
          <div className="services-deco-arrow">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <path d="M10 70 C20 40 50 20 70 10" stroke="#FF6B6B" strokeWidth="2" fill="none" strokeLinecap="round"/>
              <polygon points="68,5 75,15 60,14" fill="#FF3EAC" />
            </svg>
          </div>
        </div>

        <div className="services-list">
          {services.map((s) => (
            <div
              key={s.id}
              className={`service-item ${hovered === s.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHovered(s.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <span className="service-tag">{s.tag}</span>
              <h3 className="service-title">{s.title}</h3>
              <div className="service-arrow">
                <ArrowRight size={20} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
