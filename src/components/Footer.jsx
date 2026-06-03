import React from 'react';
import './Footer.css';

const footerCols = [
  {
    heading: 'Company',
    links: ['Home', 'Studio', 'Service', 'Blog'],
  },
  {
    heading: 'Terms & Policies',
    links: ['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accessibility'],
  },
  {
    heading: 'Follow Us',
    links: ['Instagram', 'LinkedIn', 'YouTube', 'Twitter'],
  },
  {
    heading: 'Terms & Policies',
    address: true,
    lines: [
      '14198a Fulton site, STE',
      '2D Chicago, IL 60607',
      '',
      '(123) 456789000',
      'info@elementum.com',
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          {footerCols.map((col, i) => (
            <div key={i} className="footer-col">
              <h4 className="footer-heading">{col.heading}</h4>
              {col.address ? (
                <div className="footer-address">
                  {col.lines.map((line, j) => (
                    <p key={j}>{line}</p>
                  ))}
                </div>
              ) : (
                <ul>
                  {col.links.map(link => (
                    <li key={link}><a href="#">{link}</a></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>©2023 Elementum. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}
