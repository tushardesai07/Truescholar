import React, { useState } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import './CertificatesScreen.css';

const CertificatesScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const handleSelectSidebarTab = (tabId) => {
        if (tabId === 'dashboard') window.location.hash = '#dashboard';
        if (tabId === 'assessments') window.location.hash = '#assessments';
        if (tabId === 'results') window.location.hash = '#results';
        if (tabId === 'leaderboard') window.location.hash = '#leaderboard';
        if (tabId === 'scholarships') window.location.hash = '#scholarships';
        if (tabId === 'certificates') window.location.hash = '#certificates';
    };

    const certificatesData = [
        {
            id: 1,
            title: 'Physics Olympiad · Round 1',
            issuer: 'True Scholar × ISRO',
            grade: 'AA',
            rank: 'Top 5%',
            issued: 'Feb 14',
            hash: '0x8f4a...c19d',
            bannerColor: 'orange'
        },
        {
            id: 2,
            title: 'National Mathematics Merit',
            issuer: 'True Scholar × KVPY',
            grade: 'A+',
            rank: 'Rank 412',
            issued: 'Dec 08',
            hash: '0x23bc...6a44',
            bannerColor: 'dark'
        },
        {
            id: 3,
            title: 'Sprint Champion · Q4 2025',
            issuer: 'True Scholar',
            grade: 'AA',
            rank: 'Top 100',
            issued: 'Jan 02',
            hash: '0xec832...39cc',
            bannerColor: 'amber'
        },
        {
            id: 4,
            title: 'Chemistry International · India',
            issuer: 'True Scholar × HBCSE',
            grade: 'A',
            rank: 'Top 15%',
            issued: 'Nov 20',
            hash: '0x7fa0...2211',
            bannerColor: 'amber'
        }
    ];

    const filteredCertificates = certificatesData.filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.hash.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleVerifyCertificate = () => {
        alert("Navigating to cryptographic certificate verification portal...");
    };

    return (
        <div className="ce-layout">
            <StudentSidebar activeTab="certificates" onSelectTab={handleSelectSidebarTab} />

            <main className="ce-main-content">
                {/* TOPBAR */}
                <header className="ce-topbar">
                    <div className="ce-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="ce-search-input"
                            placeholder="Search assessments, ranks, scholars..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="ce-search-kbd">⌘K</span>
                    </div>

                    <div className="ce-topbar-right">
                        <div className="ce-live-badge">
                            <span className="ce-live-dot"></span>
                            Mock Olympiad live
                        </div>

                        <div className="ce-topbar-icon-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="ce-notif-unread-dot"></span>
                        </div>

                        <div className="ce-user-profile-pill">
                            <div className="ce-avatar">A</div>
                            <div className="ce-user-info">
                                <span className="ce-user-name">Aarav Mehta</span>
                                <span className="ce-user-rank">Rank 847 &middot; National</span>
                            </div>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </div>
                    </div>
                </header>

                {/* PAGE HEADER & ACTIONS */}
                <div className="ce-header-row">
                    <div>
                        <h1 className="ce-page-title">Certificates</h1>
                        <p className="ce-page-desc">Cryptographically signed, publicly verifiable, portable to any application.</p>
                    </div>
                    <div className="ce-header-actions">
                        <button type="button" className="ce-verify-btn" onClick={handleVerifyCertificate}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 6 }}>
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                            Verify a certificate
                        </button>
                        <button type="button" className="ce-filter-btn">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 6 }}>
                                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                            </svg>
                            Filter
                        </button>
                    </div>
                </div>

                {/* FEATURED HERO BANNER */}
                <div className="ce-hero-banner">
                    <div className="ce-hero-left">
                        <h2 className="ce-hero-title">
                            Physics Olympiad &middot; <span className="text-orange">Round 1</span>
                        </h2>
                        <p className="ce-hero-desc">
                            Grade AA &middot; Top 5% nationally &middot; Issued by True Scholar &times; ISRO on Feb 14, 2026.
                        </p>
                        <div className="ce-hero-actions">
                            <button type="button" className="ce-download-btn">
                                📥 Download PDF
                            </button>
                            <button type="button" className="ce-share-btn">
                                🔗 Share link
                            </button>
                        </div>
                    </div>

                    {/* Right Certificate Graphic Preview */}
                    <div className="ce-card-preview-mockup">
                        <div className="ce-mock-label">CERTIFICATE OF MERIT</div>
                        <div className="ce-mock-name">Aarav Mehta</div>
                        <div className="ce-mock-sub">has attained Grade AA in</div>
                        <div className="ce-mock-subject">Physics Olympiad - R1</div>
                        <div className="ce-mock-footer">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ff5e00" strokeWidth="2" style={{ marginRight: 4 }}>
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                            0x8f4a...c19d
                        </div>
                    </div>
                </div>

                {/* SEARCH BAR */}
                <div className="ce-search-row">
                    <div className="ce-inner-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="ce-inner-search-input"
                            placeholder="Search by title, issuer, hash..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* CERTIFICATES CARDS GRID (3 COLUMNS) */}
                <div className="ce-cards-grid">
                    {filteredCertificates.map((card) => (
                        <div key={card.id} className="ce-card">
                            
                            {/* Header Graphic Banner */}
                            <div className={`ce-card-banner ${card.bannerColor}`}>
                                <div className="ce-signed-pill">
                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" style={{ marginRight: 4 }}>
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    </svg>
                                    SIGNED
                                </div>

                                <div className="ce-medal-icon-center">
                                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8">
                                        <circle cx="12" cy="8" r="7" />
                                        <polyline points="8.21 13.89 7 21 12 18 17 21 15.79 13.88" />
                                    </svg>
                                </div>

                                <span className="ce-grade-pill">{card.grade}</span>
                            </div>

                            {/* Card Body */}
                            <div className="ce-card-body">
                                <h3 className="ce-card-title">{card.title}</h3>
                                <div className="ce-card-issuer">{card.issuer}</div>

                                {/* 2 Metrics Row */}
                                <div className="ce-card-metrics">
                                    <div className="ce-m-box">
                                        <span className="ce-m-lbl">RANK</span>
                                        <span className="ce-m-val">🏆 {card.rank}</span>
                                    </div>
                                    <div className="ce-m-box">
                                        <span className="ce-m-lbl">ISSUED</span>
                                        <span className="ce-m-val">📅 {card.issued}</span>
                                    </div>
                                </div>

                                {/* Card Footer */}
                                <div className="ce-card-footer">
                                    <span className="ce-hash-text">{card.hash}</span>
                                    <a href="#" className="ce-open-link" onClick={(e) => { e.preventDefault(); alert(`Opening certificate ${card.title}`); }}>
                                        Open &rarr;
                                    </a>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </main>
        </div>
    );
};

export default CertificatesScreen;
