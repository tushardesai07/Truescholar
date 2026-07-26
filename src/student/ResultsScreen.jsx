import React, { useState } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import './ResultsScreen.css';

const ResultsScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterTab, setFilterTab] = useState('all');

    const handleSelectSidebarTab = (tabId) => {
        if (tabId === 'dashboard') window.location.hash = '#dashboard';
        if (tabId === 'assessments') window.location.hash = '#assessments';
        if (tabId === 'results') window.location.hash = '#results';
        if (tabId === 'leaderboard') window.location.hash = '#leaderboard';
    };

    const resultsData = [
        {
            id: 1,
            type: 'national',
            typeLabel: 'NATIONAL',
            title: 'Physics Olympiad — Round 2',
            date: '14 Mar 2026',
            rank: '#23',
            totalParticipants: '12,847',
            percentile: '99.82%',
            accuracy: '96.7%',
            speed: '38.4s/q',
            delta: '+213',
            deltaType: 'up'
        },
        {
            id: 2,
            type: 'sprints',
            typeLabel: 'SPRINT',
            title: 'Calculus Lightning Round',
            date: '9 Mar 2026',
            rank: '#12',
            totalParticipants: '4,231',
            percentile: '99.7%',
            accuracy: '100%',
            speed: '8.2s/q',
            delta: '+5',
            deltaType: 'up'
        },
        {
            id: 3,
            type: 'practice',
            typeLabel: 'PRACTICE',
            title: 'Organic Chemistry · Reactions',
            date: '5 Mar 2026',
            rank: '#412',
            totalParticipants: '2,891',
            percentile: '85.7%',
            accuracy: '78%',
            speed: '52.1s/q',
            delta: '-34',
            deltaType: 'down'
        },
        {
            id: 4,
            type: 'practice',
            typeLabel: 'PRACTICE',
            title: 'Cell Biology · Membrane Transport',
            date: '2 Mar 2026',
            rank: '#87',
            totalParticipants: '1,873',
            percentile: '95.4%',
            accuracy: '88.9%',
            speed: '41s/q',
            delta: '+19',
            deltaType: 'up'
        }
    ];

    const filteredResults = resultsData.filter((item) => {
        const matchesFilter = filterTab === 'all' || item.type === filterTab;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const handleExportCSV = () => {
        alert("Exporting cryptographically signed results as CSV...");
    };

    return (
        <div className="rs-layout">

            {/* SIDEBAR */}
            <StudentSidebar activeTab="results" onSelectTab={handleSelectSidebarTab} />

            {/* MAIN CONTENT AREA */}
            <main className="rs-main-content">

                {/* TOPBAR */}
                <header className="rs-topbar">
                    <div className="rs-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="rs-search-input"
                            placeholder="Search assessments, ranks, scholars..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="rs-search-kbd">⌘K</span>
                    </div>

                    <div className="rs-topbar-right">
                        <div className="rs-live-badge">
                            <span className="rs-live-dot"></span>
                            Mock Olympiad live
                        </div>

                        <div className="rs-topbar-icon-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="rs-notif-unread-dot"></span>
                        </div>

                        {/* Profile Pill */}
                        <div className="rs-user-profile-pill">
                            <div className="rs-avatar">A</div>
                            <div className="rs-user-info">
                                <span className="rs-user-name">Aarav Mehta</span>
                                <span className="rs-user-rank">Rank 847 &middot; National</span>
                            </div>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </div>
                    </div>
                </header>

                {/* PAGE HEADER & EXPORT ACTION */}
                <div className="rs-header-row">
                    <div>
                        <h1 className="rs-page-title">Results</h1>
                        <p className="rs-page-desc">Every assessment you've taken, cryptographically signed and timestamped.</p>
                    </div>
                    <button type="button" className="rs-export-btn" onClick={handleExportCSV}>
                        Export CSV
                    </button>
                </div>

                {/* 4 SUMMARY STAT CARDS ROW */}
                <div className="rs-stats-grid">
                    
                    {/* CARD 1: AVERAGE ACCURACY */}
                    <div className="rs-stat-card">
                        <div className="rs-stat-head">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#777" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <circle cx="12" cy="12" r="3" />
                            </svg>
                            <span>AVERAGE ACCURACY</span>
                        </div>
                        <div className="rs-stat-val">94.2<span className="unit">%</span></div>
                        <div className="rs-stat-delta green">+2.4</div>
                    </div>

                    {/* CARD 2: AVERAGE SPEED */}
                    <div className="rs-stat-card">
                        <div className="rs-stat-head">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#777" strokeWidth="2">
                                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                            </svg>
                            <span>AVERAGE SPEED</span>
                        </div>
                        <div className="rs-stat-val">42.6s</div>
                        <div className="rs-stat-delta green">-3.1s</div>
                    </div>

                    {/* CARD 3: BEST RANK */}
                    <div className="rs-stat-card">
                        <div className="rs-stat-head">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#777" strokeWidth="2">
                                <path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" />
                                <path d="M8.21 13.89L7 21L12 18.5L17 21L15.79 13.88" />
                            </svg>
                            <span>BEST RANK</span>
                        </div>
                        <div className="rs-stat-val">#12</div>
                        <div className="rs-stat-sub">Calc Sprint</div>
                    </div>

                    {/* CARD 4: TIME COMPETED */}
                    <div className="rs-stat-card">
                        <div className="rs-stat-head">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#777" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                            <span>TIME COMPETED</span>
                        </div>
                        <div className="rs-stat-val">14h 22m</div>
                        <div className="rs-stat-sub">lifetime</div>
                    </div>

                </div>

                {/* SEARCH & FILTER BAR */}
                <div className="rs-search-filter-row">
                    <div className="rs-inner-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="rs-inner-search-input"
                            placeholder="Search results..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Category Tabs */}
                    <div className="rs-category-tabs">
                        <button
                            type="button"
                            className={`rs-cat-tab ${filterTab === 'all' ? 'active' : ''}`}
                            onClick={() => setFilterTab('all')}
                        >
                            All
                        </button>
                        <button
                            type="button"
                            className={`rs-cat-tab ${filterTab === 'national' ? 'active' : ''}`}
                            onClick={() => setFilterTab('national')}
                        >
                            National
                        </button>
                        <button
                            type="button"
                            className={`rs-cat-tab ${filterTab === 'sprints' ? 'active' : ''}`}
                            onClick={() => setFilterTab('sprints')}
                        >
                            Sprints
                        </button>
                        <button
                            type="button"
                            className={`rs-cat-tab ${filterTab === 'practice' ? 'active' : ''}`}
                            onClick={() => setFilterTab('practice')}
                        >
                            Practice
                        </button>
                    </div>
                </div>

                {/* RESULTS TABLE */}
                <div className="rs-table-card">
                    <table className="rs-table">
                        <thead>
                            <tr>
                                <th className="th-assessment">ASSESSMENT</th>
                                <th className="th-rank">RANK</th>
                                <th className="th-percentile">PERCENTILE</th>
                                <th className="th-accuracy">ACCURACY</th>
                                <th className="th-speed">SPEED</th>
                                <th className="th-delta">&Delta;</th>
                                <th className="th-action"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredResults.map((row) => (
                                <tr key={row.id} className="rs-table-row">
                                    
                                    {/* Assessment Info */}
                                    <td className="td-assessment">
                                        <div className="rs-ass-cell">
                                            <div className="rs-trophy-disc">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2">
                                                    <path d="M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                                    <path d="M18 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-4" />
                                                    <path d="M4 22h16" />
                                                    <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" />
                                                </svg>
                                            </div>
                                            <div className="rs-ass-text">
                                                <span className={`rs-type-pill ${row.type}`}>{row.typeLabel}</span>
                                                <div className="rs-row-title">{row.title}</div>
                                                <div className="rs-row-date">{row.date}</div>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Rank */}
                                    <td className="td-rank">
                                        <div className="rs-rank-val">{row.rank}</div>
                                        <div className="rs-rank-sub">of {row.totalParticipants}</div>
                                    </td>

                                    {/* Percentile */}
                                    <td className="td-percentile">
                                        <span className="rs-bold-val">{row.percentile}</span>
                                    </td>

                                    {/* Accuracy */}
                                    <td className="td-accuracy">
                                        <span className="rs-accuracy-val">{row.accuracy}</span>
                                    </td>

                                    {/* Speed */}
                                    <td className="td-speed">
                                        <span className="rs-bold-val">{row.speed}</span>
                                    </td>

                                    {/* Delta */}
                                    <td className="td-delta">
                                        <span className={`rs-delta-val ${row.deltaType}`}>
                                            {row.deltaType === 'up' ? '↗ ' : '↘ '}
                                            {row.delta}
                                        </span>
                                    </td>

                                    {/* Chevron Right Action */}
                                    <td className="td-action">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                            <polyline points="9 18 15 12 9 6" />
                                        </svg>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </main>
        </div>
    );
};

export default ResultsScreen;
