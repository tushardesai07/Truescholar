import React, { useState } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import './HelpSupportScreen.css';

const faqs = [
    {
        id: 1,
        question: 'How do I reserve a seat for an Olympiad?',
        answer: 'Go to Assessments → find the Olympiad → click "Reserve Seat". You\'ll need to verify your school ID. Seats are confirmed instantly and a calendar invite is sent to your email.'
    },
    {
        id: 2,
        question: 'How are ranks computed?',
        answer: 'Ranks are computed based on your percentile score across all participants in a given assessment tier (city / state / national). Ties are broken by time taken to complete the assessment.'
    },
    {
        id: 3,
        question: 'Can I retake an assessment?',
        answer: 'Sprint assessments can be retaken after a 24-hour cooldown. National Olympiads are single-attempt only. Your best Sprint score is always displayed on your profile.'
    },
    {
        id: 4,
        question: 'How do I verify a certificate?',
        answer: 'Every TrueScholar certificate has a unique verification URL embedded in it. Share the URL or QR code with institutions — they can verify authenticity in real time at verify.truescholar.ai.'
    },
    {
        id: 5,
        question: 'I applied for a scholarship — what next?',
        answer: 'After applying, the scholarship provider typically takes 7–14 days to review applications. You\'ll receive an email and in-app notification when shortlisted. Track status under Scholarships → My Applications.'
    },
];

const HelpSupportScreen = () => {
    const [openFaq, setOpenFaq] = useState(null);
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSelectSidebarTab = (tabId) => {
        const routes = {
            dashboard: '#dashboard', assessments: '#assessments', results: '#results',
            leaderboard: '#leaderboard', scholarships: '#scholarships',
            certificates: '#certificates', achievements: '#achievements',
            notifications: '#notifications', profile: '#profile', settings: '#settings',
        };
        if (routes[tabId]) window.location.hash = routes[tabId];
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!subject.trim() || !message.trim()) return;
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setSubject('');
            setMessage('');
        }, 3000);
    };

    return (
        <div className="hs-layout">
            <StudentSidebar activeTab="help" onSelectTab={handleSelectSidebarTab} />

            <main className="hs-main">
                {/* TOPBAR */}
                <header className="hs-topbar">
                    <div className="hs-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="hs-search-input"
                            placeholder="Search assessments, ranks, scholars..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="hs-search-kbd">⌘K</span>
                    </div>
                    <div className="hs-topbar-right">
                        <div className="hs-live-badge">
                            <span className="hs-live-dot"></span>
                            Mock Olympiad live
                        </div>
                        <div className="hs-topbar-icon-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="hs-notif-dot"></span>
                        </div>
                        <div className="hs-user-pill">
                            <div className="hs-avatar">A</div>
                            <div className="hs-user-info">
                                <span className="hs-user-name">Aarav Mehta</span>
                                <span className="hs-user-rank">Rank 847 · National</span>
                            </div>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </div>
                    </div>
                </header>

                {/* PAGE HEADER */}
                <div className="hs-page-header">
                    <h1 className="hs-page-title">Help &amp; Support</h1>
                    <p className="hs-page-desc">Answers, guides, and a way to reach the team.</p>
                </div>

                {/* MAIN BODY: 2-column */}
                <div className="hs-body-grid">

                    {/* LEFT COLUMN */}
                    <div className="hs-left-col">

                        {/* FAQ CARD */}
                        <div className="hs-card">
                            <div className="hs-faq-header-row">
                                <div className="hs-support-tag">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                                        <line x1="12" y1="17" x2="12.01" y2="17" />
                                    </svg>
                                    Support
                                </div>
                            </div>
                            <h2 className="hs-faq-title">Frequently asked</h2>

                            <div className="hs-faq-list">
                                {faqs.map((faq) => (
                                    <div key={faq.id} className="hs-faq-item">
                                        <button
                                            className={`hs-faq-question ${openFaq === faq.id ? 'open' : ''}`}
                                            onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                                        >
                                            <span>{faq.question}</span>
                                            <svg
                                                width="16" height="16" viewBox="0 0 24 24" fill="none"
                                                stroke="currentColor" strokeWidth="2"
                                                className={`hs-faq-chevron ${openFaq === faq.id ? 'rotated' : ''}`}
                                            >
                                                <polyline points="6 9 12 15 18 9" />
                                            </svg>
                                        </button>
                                        {openFaq === faq.id && (
                                            <div className="hs-faq-answer">
                                                {faq.answer}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CONTACT US CARD */}
                        <div className="hs-card hs-contact-card">
                            <h3 className="hs-contact-title">Contact us</h3>
                            <p className="hs-contact-desc">Response within 12 hours on weekdays.</p>

                            {submitted ? (
                                <div className="hs-success-banner">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Message sent! We'll get back to you within 12 hours.
                                </div>
                            ) : (
                                <form onSubmit={handleSendMessage}>
                                    <div className="hs-form-field">
                                        <label className="hs-field-label">Subject</label>
                                        <input
                                            type="text"
                                            className="hs-input"
                                            placeholder="What's this about?"
                                            value={subject}
                                            onChange={(e) => setSubject(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="hs-form-field">
                                        <label className="hs-field-label">Message</label>
                                        <textarea
                                            className="hs-textarea"
                                            placeholder="Describe your issue..."
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            rows={5}
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="hs-send-btn">
                                        Send message
                                    </button>
                                </form>
                            )}
                        </div>

                    </div>

                    {/* RIGHT COLUMN — Quick links */}
                    <div className="hs-right-col">

                        {/* Live chat card */}
                        <div className="hs-quick-card">
                            <div className="hs-quick-icon-wrap" style={{ backgroundColor: '#fff7ed' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ff7b00" strokeWidth="2">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                </svg>
                            </div>
                            <div className="hs-quick-info">
                                <h4 className="hs-quick-title">Live chat</h4>
                                <p className="hs-quick-sub">Mon–Sat, 9am–9pm IST</p>
                            </div>
                            <button
                                type="button"
                                className="hs-quick-action-btn"
                                onClick={() => alert('Opening live chat...')}
                            >
                                Start chat
                            </button>
                        </div>

                        {/* Guides card */}
                        <div className="hs-quick-card">
                            <div className="hs-quick-icon-wrap" style={{ backgroundColor: '#f0fdf4' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
                                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                                </svg>
                            </div>
                            <div className="hs-quick-info">
                                <h4 className="hs-quick-title">Guides</h4>
                                <p className="hs-quick-sub">How-tos and best practices</p>
                            </div>
                            <a href="#" className="hs-quick-link-btn" onClick={(e) => e.preventDefault()}>
                                Browse all screens →
                            </a>
                        </div>

                        {/* Email card */}
                        <div className="hs-quick-card">
                            <div className="hs-quick-icon-wrap" style={{ backgroundColor: '#eff6ff' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                            </div>
                            <div className="hs-quick-info">
                                <h4 className="hs-quick-title">Email</h4>
                                <p className="hs-quick-sub">help@truescholar.ai</p>
                            </div>
                        </div>

                    </div>

                </div>
            </main>
        </div>
    );
};

export default HelpSupportScreen;
