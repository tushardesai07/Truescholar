import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-top">
                    <div className="footer-brand">
                        <div className="footer-logo">
                            {/* Stylized orange logo icon */}
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#ff5e00" />
                                <path d="M2 17L12 22L22 17" stroke="#ff5e00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M2 12L12 17L22 12" stroke="#ff5e00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <p className="footer-description">
                            The Olympics of Academic Merit. AI-verified rankings, blockchain-signed credentials, and corporate-funded scholarships.
                        </p>
                    </div>

                    <div className="footer-links-group">
                        <div className="footer-column">
                            <h4 className="footer-col-title">PLATFORM</h4>
                            <ul className="footer-links">
                                <li><a href="#">About</a></li>
                                <li><a href="#">Public Rankings</a></li>
                                <li><a href="#">Scholarships</a></li>
                                <li><a href="#">Sponsors</a></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-col-title">RESOURCES</h4>
                            <ul className="footer-links">
                                <li><a href="#">Blog</a></li>
                                <li><a href="#">Help Center</a></li>
                                <li><a href="#">FAQ</a></li>
                                <li><a href="#">Contact</a></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-col-title">LEGAL</h4>
                            <ul className="footer-links">
                                <li><a href="#">Privacy</a></li>
                                <li><a href="#">Terms</a></li>
                                <li><a href="#">Cookies</a></li>
                                <li><a href="#">Compliance</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="footer-copyright">
                        &copy; 2026 True Scholar AI. All rights reserved.
                    </div>
                    <div className="footer-compliance">
                        <span className="compliance-icon">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="12" cy="12" r="10" stroke="#00c853" strokeWidth="2" />
                                <path d="M8 12L11 15L16 9" stroke="#00c853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                        ISO 27001 &middot; SOC 2 &middot; GDPR recognized
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
