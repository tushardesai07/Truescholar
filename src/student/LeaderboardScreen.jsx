import React, { useState } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import './LeaderboardScreen.css';

const LeaderboardScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [scopeTab, setScopeTab] = useState('national');

    const handleSelectSidebarTab = (tabId) => {
        if (tabId === 'dashboard') window.location.hash = '#dashboard';
        if (tabId === 'assessments') window.location.hash = '#assessments';
        if (tabId === 'results') window.location.hash = '#results';
        if (tabId === 'leaderboard') window.location.hash = '#leaderboard';
    };

    const leaderboardRows = [
        {
            rank: 1,
            rankBadge: '🥇 #1',
            avatar: 'AM',
            name: 'Aarav Mehta',
            school: 'DPS R.K. Puram',
            state: 'DL',
            accuracy: '99.6%',
            time: '41:11',
            score: '2989',
            delta: '+12',
            deltaType: 'up'
        },
        {
            rank: 2,
            rankBadge: '🥈 #2',
            avatar: 'DK',
            name: 'Diya Krishnan',
            school: 'NPS Indiranagar',
            state: 'KA',
            accuracy: '99.2%',
            time: '42:48',
            score: '2982',
            delta: '+4',
            deltaType: 'up'
        },
        {
            rank: 3,
            rankBadge: '🥉 #3',
            avatar: 'VI',
            name: 'Vihaan Iyer',
            school: 'PSBB Chennai',
            state: 'TN',
            accuracy: '98.8%',
            time: '43:02',
            score: '2974',
            delta: '-1',
            deltaType: 'down'
        },
        {
            rank: 4,
            rankBadge: '#4',
            avatar: 'AR',
            name: 'Anaya Reddy',
            school: 'Oakridge Hyderabad',
            state: 'TS',
            accuracy: '98.4%',
            time: '44:11',
            score: '2961',
            delta: '+7',
            deltaType: 'up'
        },
        {
            rank: 5,
            rankBadge: '#5',
            avatar: 'KS',
            name: 'Kabir Shah',
            school: 'FIITJEE Punjabi Bagh',
            state: 'DL',
            accuracy: '98%',
            time: '44:38',
            score: '2954',
            delta: '-2',
            deltaType: 'down'
        },
        {
            rank: 6,
            rankBadge: '#6',
            avatar: 'IV',
            name: 'Ishaan Verma',
            school: 'Bombay Scottish',
            state: 'MH',
            accuracy: '97.6%',
            time: '45:09',
            score: '2941',
            delta: '+11',
            deltaType: 'up'
        },
        {
            rank: 7,
            rankBadge: '#7',
            avatar: 'RS',
            name: 'Riya Sen',
            school: 'La Martiniere Kolkata',
            state: 'WB',
            accuracy: '97.1%',
            time: '45:42',
            score: '2932',
            delta: '+3',
            deltaType: 'up'
        },
        {
            rank: 8,
            rankBadge: '#8',
            avatar: 'AR',
            name: 'Aditya Rao',
            school: "St. Xavier's Mumbai",
            state: 'MH',
            accuracy: '96.8%',
            time: '46:14',
            score: '2920',
            delta: '-5',
            deltaType: 'down'
        },
        {
            rank: 9,
            rankBadge: '#9',
            avatar: 'MJ',
            name: 'Meera Joshi',
            school: 'DAV Public School',
            state: 'PB',
            accuracy: '96.4%',
            time: '46:58',
            score: '2911',
            delta: '+2',
            deltaType: 'up'
        },
        {
            rank: 10,
            rankBadge: '#10',
            avatar: 'AP',
            name: 'Arjun Patel',
            school: 'Sanskriti Valley',
            state: 'MP',
            accuracy: '96%',
            time: '47:21',
            score: '2902',
            delta: '+8',
            deltaType: 'up'
        }
    ];

    const currentUserRow = {
        rankBadge: '🏆 #23',
        avatar: 'A',
        name: 'You',
        isYou: true,
        school: 'DPS R.K. Puram',
        state: 'DL',
        accuracy: '96.7%',
        time: '76:48',
        score: '2787',
        delta: '+213',
        deltaType: 'up'
    };

    const filteredRows = leaderboardRows.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.school.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="lb-layout">
            <StudentSidebar activeTab="leaderboard" onSelectTab={handleSelectSidebarTab} />

            <main className="lb-main-content">
                {/* TOPBAR */}
                <header className="lb-topbar">
                    <div className="lb-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="lb-search-input"
                            placeholder="Search assessments, ranks, scholars..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="lb-search-kbd">⌘K</span>
                    </div>

                    <div className="lb-topbar-right">
                        <div className="lb-live-badge">
                            <span className="lb-live-dot"></span>
                            Mock Olympiad live
                        </div>

                        <div className="lb-topbar-icon-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="lb-notif-unread-dot"></span>
                        </div>

                        <div className="lb-user-profile-pill">
                            <div className="lb-avatar">A</div>
                            <div className="lb-user-info">
                                <span className="lb-user-name">Aarav Mehta</span>
                                <span className="lb-user-rank">Rank 847 &middot; National</span>
                            </div>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </div>
                    </div>
                </header>

                {/* PAGE HEADER & ACTIONS */}
                <div className="lb-header-row">
                    <div>
                        <h1 className="lb-page-title">Leaderboard</h1>
                        <p className="lb-page-desc">Live national rankings. Updated as scholars submit.</p>
                    </div>
                    <div className="lb-header-actions">
                        <button type="button" className="lb-filter-btn">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 6 }}>
                                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                            </svg>
                            Filters
                        </button>
                        <button type="button" className="lb-peer-btn">
                            My peer group
                        </button>
                    </div>
                </div>

                {/* PODIUM HERO BANNER */}
                <div className="lb-podium-banner">
                    <div className="lb-podium-top-row">
                        <span className="lb-live-tag">⚡ Physics Olympiad - Round 2 - Live</span>
                        <span className="lb-live-meta">👥 12,847 scholars &middot; 6 finalists updated 12s ago</span>
                    </div>

                    <h2 className="lb-podium-title">
                        The <span className="text-orange">top 3</span> nationally
                    </h2>

                    {/* 3 Pedestals */}
                    <div className="lb-pedestals-container">
                        
                        {/* 2nd Place (Left) */}
                        <div className="lb-pedestal-group rank-2">
                            <div className="lb-scholar-badge">
                                <div className="lb-medal-circle silver">🥈</div>
                                <span className="lb-scholar-name">Diya K.</span>
                                <span className="lb-scholar-pts">2982 pts</span>
                            </div>
                            <div className="lb-pedestal-block rank-2-block">
                                <span className="lb-pedestal-num">2</span>
                            </div>
                        </div>

                        {/* 1st Place (Center) */}
                        <div className="lb-pedestal-group rank-1">
                            <div className="lb-scholar-badge">
                                <div className="lb-medal-circle gold">🥇</div>
                                <span className="lb-scholar-name">Aarav M.</span>
                                <span className="lb-scholar-pts">2989 pts</span>
                            </div>
                            <div className="lb-pedestal-block rank-1-block">
                                <span className="lb-pedestal-num">1</span>
                            </div>
                        </div>

                        {/* 3rd Place (Right) */}
                        <div className="lb-pedestal-group rank-3">
                            <div className="lb-scholar-badge">
                                <div className="lb-medal-circle bronze">🥉</div>
                                <span className="lb-scholar-name">Vihaan I.</span>
                                <span className="lb-scholar-pts">2974 pts</span>
                            </div>
                            <div className="lb-pedestal-block rank-3-block">
                                <span className="lb-pedestal-num">3</span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* FILTER SCOPE TABS & SEARCH BAR */}
                <div className="lb-scope-filter-row">
                    <div className="lb-scope-tabs">
                        <button
                            type="button"
                            className={`lb-scope-btn ${scopeTab === 'national' ? 'active' : ''}`}
                            onClick={() => setScopeTab('national')}
                        >
                            👑 National
                        </button>
                        <button
                            type="button"
                            className={`lb-scope-btn ${scopeTab === 'state' ? 'active' : ''}`}
                            onClick={() => setScopeTab('state')}
                        >
                            📍 State - Delhi
                        </button>
                        <button
                            type="button"
                            className={`lb-scope-btn ${scopeTab === 'district' ? 'active' : ''}`}
                            onClick={() => setScopeTab('district')}
                        >
                            🏛 District
                        </button>
                        <button
                            type="button"
                            className={`lb-scope-btn ${scopeTab === 'school' ? 'active' : ''}`}
                            onClick={() => setScopeTab('school')}
                        >
                            🏫 School
                        </button>
                        <button
                            type="button"
                            className={`lb-scope-btn ${scopeTab === 'friends' ? 'active' : ''}`}
                            onClick={() => setScopeTab('friends')}
                        >
                            👥 Friends
                        </button>
                    </div>

                    <div className="lb-inner-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="lb-inner-search-input"
                            placeholder="Search by name or school..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* LEADERBOARD TABLE */}
                <div className="lb-table-card">
                    <table className="lb-table">
                        <thead>
                            <tr>
                                <th className="th-rank">RANK</th>
                                <th className="th-scholar">SCHOLAR</th>
                                <th className="th-state">STATE</th>
                                <th className="th-accuracy">ACCURACY</th>
                                <th className="th-time">TIME</th>
                                <th className="th-score">SCORE</th>
                                <th className="th-delta">24H &Delta;</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRows.map((row) => (
                                <tr key={row.rank} className="lb-table-row">
                                    <td className="td-rank">
                                        <span className="lb-rank-text">{row.rankBadge}</span>
                                    </td>
                                    <td className="td-scholar">
                                        <div className="lb-scholar-cell">
                                            <div className="lb-scholar-avatar">{row.avatar}</div>
                                            <div className="lb-scholar-info">
                                                <div className="lb-scholar-name-text">{row.name}</div>
                                                <div className="lb-scholar-school">{row.school}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="td-state">
                                        <span className="lb-state-pill">{row.state}</span>
                                    </td>
                                    <td className="td-accuracy">{row.accuracy}</td>
                                    <td className="td-time">{row.time}</td>
                                    <td className="td-score">
                                        <strong>{row.score}</strong>
                                    </td>
                                    <td className="td-delta">
                                        <span className={`lb-delta-val ${row.deltaType}`}>
                                            {row.deltaType === 'up' ? '↗ ' : '↘ '}
                                            {row.delta}
                                        </span>
                                    </td>
                                </tr>
                            ))}

                            {/* HIGHLIGHTED CURRENT USER ROW */}
                            <tr className="lb-table-row user-highlight-row">
                                <td className="td-rank">
                                    <span className="lb-rank-text">{currentUserRow.rankBadge}</span>
                                </td>
                                <td className="td-scholar">
                                    <div className="lb-scholar-cell">
                                        <div className="lb-scholar-avatar dark">{currentUserRow.avatar}</div>
                                        <div className="lb-scholar-info">
                                            <div className="lb-scholar-name-text">
                                                {currentUserRow.name} <span className="lb-you-tag">YOU</span>
                                            </div>
                                            <div className="lb-scholar-school">{currentUserRow.school}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="td-state">
                                    <span className="lb-state-pill">{currentUserRow.state}</span>
                                </td>
                                <td className="td-accuracy">{currentUserRow.accuracy}</td>
                                <td className="td-time">{currentUserRow.time}</td>
                                <td className="td-score">
                                    <strong>{currentUserRow.score}</strong>
                                </td>
                                <td className="td-delta">
                                    <span className="lb-delta-val up bold">↗ {currentUserRow.delta}</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    {/* TABLE FOOTER */}
                    <div className="lb-table-footer">
                        <span className="lb-footer-text">Showing 10 of 12,847 &middot; Updated 12s ago</span>
                        <div className="lb-pagination-btns">
                            <button type="button" className="lb-page-btn">Previous</button>
                            <button type="button" className="lb-page-btn">Next</button>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default LeaderboardScreen;
