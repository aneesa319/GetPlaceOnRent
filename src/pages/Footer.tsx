// src/components/Footer.tsx (UPDATED TO REMOVE REACT-ROUTER-DOM LINKS)

import React from 'react';

// NOTE: Since App.tsx uses state-based routing (useState) instead of react-router-dom, 
// we must replace <Link> with simple <a> tags or <div>s to avoid crashing the app.

// Helper component for the navigation links in the footer columns
// Now renders a simple <a> tag (or you could change it to a <div>/<span> if you prefer)
const FooterLink = ({ to, children }: { to: string, children: React.ReactNode }) => (
    <li>
        {/* Changed Link to a standard <a> tag */}
        <a href={to} className="footer-link" onClick={(e) => e.preventDefault()}> 
            {children}
        </a>
    </li>
);

export default function Footer() {
    return (
        <footer className="main-footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Column 1: Logo and Tagline */}
                    <div className="footer-column logo-column">
                        <div className="footer-logo">
                            <span className="logo-icon">🏠</span> RentWee
                        </div>
                        <p className="footer-tagline">
                            The global platform connecting property owners with seekers through real-time communication and seamless booking experiences.
                        </p>
                        <div className="footer-legal-links">
                            {/* Changed Link to standard <a> tags */}
                            <a href="/privacy" className="footer-sub-link" onClick={(e) => e.preventDefault()}>Privacy</a>
                            <a href="/terms" className="footer-sub-link" onClick={(e) => e.preventDefault()}>Terms</a>
                            <a href="/support" className="footer-sub-link" onClick={(e) => e.preventDefault()}>Support</a>
                        </div>
                    </div>

                    {/* Column 2: For Seekers */}
                    <div className="footer-column">
                        <h4 className="column-title blue-text">For Seekers</h4>
                        <ul className="footer-nav-list">
                            <FooterLink to="/search">Search Properties</FooterLink>
                            <FooterLink to="/info#how-it-works">How It Works</FooterLink>
                            <FooterLink to="/safety">Safety Tips</FooterLink>
                            <FooterLink to="/mobile">Mobile App</FooterLink>
                        </ul>
                    </div>

                    {/* Column 3: For Listers */}
                    <div className="footer-column">
                        <h4 className="column-title purple-text">For Listers</h4>
                        <ul className="footer-nav-list">
                            <FooterLink to="/list-property">List Property</FooterLink>
                            <FooterLink to="/info#pricing">Pricing Plans</FooterLink>
                            <FooterLink to="/guide">Lister Guide</FooterLink>
                            <FooterLink to="/success">Success Stories</FooterLink>
                        </ul>
                    </div>
                </div>

                {/* Bottom Copyright and Made with */}
                <div className="footer-bottom">
                    <hr className="footer-divider" />
                    <p className="copyright-text">
                        © 2025 RentWee. All rights reserved. Made with <span className="heart">❤️</span> for property enthusiasts worldwide.
                    </p>
                </div>
            </div>
        </footer>
    );
}