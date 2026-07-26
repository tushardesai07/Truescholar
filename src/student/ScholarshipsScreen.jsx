import React, { useState } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import './ScholarshipsScreen.css';

const ScholarshipsScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterTab, setFilterTab] = useState('all');

    const handleSelectSidebarTab = (tabId) => {
        if (tabId === 'dashboard') window.location.hash = '#dashboard';
        if (tabId === 'assessments') window.location.hash = '#assessments';
        if (tabId === 'results') window.location.hash = '#results';
        if (tabId === 'leaderboard') window.location.hash = '#leaderboard';
        if (tabId === 'scholarships') window.location.hash = '#scholarships';
    };

    const scholarshipsData = [
        {
            id: 1,
            status: 'qualify',
            statusLabel: 'YOU QUALIFY',
            isFeatured: false,
            bannerColor: 'orange',
            subject: 'STEM',
            sponsor: 'ISRO',
            title: 'ISRO Merit Fellowship 2026',
            amount: '₹1,20,000',
            duration: '1 year',
            closes: 'Mar 28',
            applicants: '8,231',
            seats: '50 seats'
        },
        {
            id: 2,
            status: 'qualify',
            statusLabel: 'YOU QUALIFY',
            isFeatured: false,
            bannerColor: 'gold',
            subject: 'BIOLOGY',
            sponsor: 'AIIMS TRUST',
            title: 'Future Doctors Grant',
            amount: '₹80,000',
            duration: '6 months',
            closes: 'Apr 12',
            applicants: '4,102',
            seats: '100 seats'
        },
        {
            id: 3,
            status: 'locked',
            statusLabel: 'LOCKED',
            isFeatured: false,
            bannerColor: 'dark',
            subject: 'RESEARCH',
            sponsor: 'KVPY',
            title: 'KVPY Research Boost',
            amount: '₹60,000',
            duration: '3 months',
            closes: 'Apr 20',
            applicants: '12,408',
            seats: '200 seats'
        },
        {
            id: 4,
            status: 'qualify',
            statusLabel: 'YOU QUALIFY',
            isFeatured: true,
            featuredLabel: '⚡ FEATURED',
            bannerColor: 'orange',
            subject: 'STEM',
            sponsor: 'TATA TRUSTS',
            title: 'Tata Girls in STEM',
            amount: '₹1,00,000',
            duration: '1 year',
            closes: 'May 05',
            applicants: '6,740',
            seats: '75 seats'
        },
        {
            id: 5,
            status: 'qualify',
            statusLabel: 'YOU QUALIFY',
            isFeatured: false,
            bannerColor: 'dark',
            subject: 'RESEARCH',
            sponsor: 'IIT BOMBAY',
            title: 'Summer Research Fellowship',
            amount: '₹45,000',
            duration: '8 weeks',
            closes: 'May 30',
            applicants: '3,298',
            seats: '25 seats'
        },
        {
            id: 6,
            status: 'qualify',
            statusLabel: 'YOU QUALIFY',
            isFeatured: false,
            bannerColor: 'gold',
            subject: 'MERIT',
            sponsor: 'OLYMPIAD TRUST',
            title: 'Elite Olympiad Stipend',
            amount: '₹30,000',
            duration: '1 semester',
            closes: 'Jun 10',
            applicants: '5,211',
            seats: '150 seats'
        }
    ];

    const filteredScholarships = scholarshipsData.filter((item) => {
        const matchesFilter =
            filterTab === 'all' ||
            (filterTab === 'eligible' && item.status === 'qualify') ||
            (filterTab === 'closing' && (item.closes.includes('Mar') || item.closes.includes('Apr')));
        const matchesSearch =
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.sponsor.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.subject.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="sc-layout">
            <StudentSidebar activeTab="scholarships" onSelectTab={handleSelectSidebarTab} />

            <main className="sc-main-content">
                {/* TOPBAR */}
                <header className="sc-topbar">
                    <div className="sc-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="sc-search-input"
                            placeholder="Search assessments, ranks, scholars..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="sc-search-kbd">⌘K</span>
                    </div>

                    <div className="sc-topbar-right">
                        <div className="sc-live-badge">
                            <span className="sc-live-dot"></span>
                            Mock Olympiad live
                        </div>

                        <div className="sc-topbar-icon-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="sc-notif-unread-dot"></span>
                        </div>

                        <div className="sc-user-profile-pill">
                            <div className="sc-avatar">A</div>
                            <div className="sc-user-info">
                                <span className="sc-user-name">Aarav Mehta</span>
                                <span className="sc-user-rank">Rank 847 &middot; National</span>
                            </div>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </div>
                    </div>
                </header>

                {/* PAGE HEADER & ACTIONS */}
                <div className="sc-header-row">
                    <div>
                        <h1 className="sc-page-title">Scholarships</h1>
                        <p className="sc-page-desc">Merit-based grants and fellowships from India's top institutions.</p>
                    </div>
                    <div className="sc-header-actions">
                        <button type="button" className="sc-apps-btn">
                            My applications
                        </button>
                        <button type="button" className="sc-filter-btn">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 6 }}>
                                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                            </svg>
                            Filter
                        </button>
                    </div>
                </div>

                {/* HERO BANNER CARD */}
                <div className="sc-hero-banner">
                    <div className="sc-hero-left">
                        <h2 className="sc-hero-title">
                            You qualify for <span className="text-orange">5 open grants</span> right now.
                        </h2>
                        <p className="sc-hero-desc">
                            Your rank 847 unlocks ISRO, AIIMS, and Tata fellowships. Two close this week.
                        </p>
                        <div className="sc-hero-actions">
                            <button type="button" className="sc-apply-btn">
                                Apply now <span className="arrow">&rarr;</span>
                            </button>
                            <button type="button" className="sc-elig-btn">
                                See eligibility
                            </button>
                        </div>
                    </div>

                    {/* Summary 2x2 Grid Tiles */}
                    <div className="sc-hero-tiles-grid">
                        <div className="sc-hero-tile">
                            <div className="sc-tile-val-row">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2">
                                    <path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" />
                                    <path d="M8.21 13.89L7 21L12 18.5L17 21L15.79 13.88" />
                                </svg>
                                <span className="sc-tile-num">5</span>
                            </div>
                            <span className="sc-tile-lbl">ELIGIBLE</span>
                        </div>

                        <div className="sc-hero-tile">
                            <div className="sc-tile-val-row">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2">
                                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                                </svg>
                                <span className="sc-tile-num">2</span>
                            </div>
                            <span className="sc-tile-lbl">APPLIED</span>
                        </div>

                        <div className="sc-hero-tile">
                            <div className="sc-tile-val-row">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2">
                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                </svg>
                                <span className="sc-tile-num">1</span>
                            </div>
                            <span className="sc-tile-lbl">WON</span>
                        </div>

                        <div className="sc-hero-tile">
                            <div className="sc-tile-val-row">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <polyline points="12 6 12 12 16 14" />
                                </svg>
                                <span className="sc-tile-num">1</span>
                            </div>
                            <span className="sc-tile-lbl">PENDING</span>
                        </div>
                    </div>
                </div>

                {/* SEARCH & FILTER TABS */}
                <div className="sc-search-filter-row">
                    <div className="sc-inner-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="sc-inner-search-input"
                            placeholder="Search sponsors, subjects, amounts..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="sc-category-tabs">
                        <button
                            type="button"
                            className={`sc-cat-tab ${filterTab === 'all' ? 'active' : ''}`}
                            onClick={() => setFilterTab('all')}
                        >
                            All
                        </button>
                        <button
                            type="button"
                            className={`sc-cat-tab ${filterTab === 'eligible' ? 'active' : ''}`}
                            onClick={() => setFilterTab('eligible')}
                        >
                            Eligible for me
                        </button>
                        <button
                            type="button"
                            className={`sc-cat-tab ${filterTab === 'closing' ? 'active' : ''}`}
                            onClick={() => setFilterTab('closing')}
                        >
                            Closing soon
                        </button>
                    </div>
                </div>

                {/* SCHOLARSHIPS CARDS GRID (3 COLUMNS) */}
                <div className="sc-cards-grid">
                    {filteredScholarships.map((card) => (
                        <div key={card.id} className="sc-card">
                            
                            {/* Top Pill Status Row */}
                            <div className="sc-card-top-row">
                                <span className={`sc-status-tag ${card.status}`}>{card.statusLabel}</span>
                                {card.isFeatured && <span className="sc-featured-tag">{card.featuredLabel}</span>}
                            </div>

                            {/* Header Graphic Banner */}
                            <div className={`sc-card-banner ${card.bannerColor}`}>
                                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8">
                                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                                </svg>
                                <span className="sc-subject-tag">{card.subject}</span>
                            </div>

                            {/* Card Body */}
                            <div className="sc-card-body">
                                <div className="sc-sponsor-label">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" style={{ marginRight: 4 }}>
                                        <path d="M3 21h18M3 7v14M21 7v14M6 21V11M10 21V11M14 21V11M18 21V11M12 3l9 4H3l9-4z" />
                                    </svg>
                                    {card.sponsor}
                                </div>
                                <h3 className="sc-card-title">{card.title}</h3>

                                <div className="sc-amount-row">
                                    <span className="sc-amount-val">{card.amount}</span>
                                    <span className="sc-duration-text">&middot; {card.duration}</span>
                                </div>

                                {/* Footer Meta */}
                                <div className="sc-card-footer">
                                    <div className="sc-closes-text">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" style={{ marginRight: 4 }}>
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                            <line x1="16" y1="2" x2="16" y2="6" />
                                            <line x1="8" y1="2" x2="8" y2="6" />
                                            <line x1="3" y1="10" x2="21" y2="10" />
                                        </svg>
                                        Closes {card.closes}
                                    </div>
                                    <div className="sc-seats-text">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" style={{ marginRight: 4 }}>
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                            <circle cx="9" cy="7" r="4" />
                                        </svg>
                                        {card.applicants} &middot; {card.seats}
                                    </div>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </main>
        </div>
    );
};

export default ScholarshipsScreen;
