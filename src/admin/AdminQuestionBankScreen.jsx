import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminQuestionBankScreen.css';

const subjects = [
    { key: 'all', label: 'All subjects', count: 24820 },
    { key: 'physics', label: 'Physics', count: 6420 },
    { key: 'chemistry', label: 'Chemistry', count: 5280 },
    { key: 'maths', label: 'Maths', count: 8420 },
    { key: 'biology', label: 'Biology', count: 3210 },
    { key: 'cs', label: 'Computer Science', count: 1490 },
];

const difficulties = ['Beginner', 'Intermediate', 'Advanced', 'Olympiad-tier'];

const questions = [
    {
        id: 1,
        text: 'Which of the following best describes a quantum superposition state in a two-level system?',
        subject: 'Physics',
        topic: 'Quantum',
        difficulty: 'ADVANCED',
        type: 'MCQ',
        uses: 24,
        subjectKey: 'physics',
    },
    {
        id: 2,
        text: 'A block slides down a 30° incline with coefficient of friction μ = 0.3. Find acceleration.',
        subject: 'Physics',
        topic: 'Mechanics',
        difficulty: 'INTERMEDIATE',
        type: 'Numerical',
        uses: 42,
        subjectKey: 'physics',
    },
    {
        id: 3,
        text: 'In an RLC circuit at resonance, calculate the impedance and phase angle.',
        subject: 'Physics',
        topic: 'AC Circuits',
        difficulty: 'ADVANCED',
        type: 'MCQ',
        uses: 13,
        subjectKey: 'physics',
    },
    {
        id: 4,
        text: 'Balance the redox: MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ in acidic medium.',
        subject: 'Chemistry',
        topic: 'Redox',
        difficulty: 'INTERMEDIATE',
        type: 'Numerical',
        uses: 18,
        subjectKey: 'chemistry',
    },
    {
        id: 5,
        text: 'Prove that √2 is irrational using proof by contradiction.',
        subject: 'Maths',
        topic: 'Number Theory',
        difficulty: 'BEGINNER',
        type: 'Proof',
        uses: 8,
        subjectKey: 'maths',
    },
    {
        id: 6,
        text: 'State and prove the Rank-Nullity theorem for linear transformations.',
        subject: 'Maths',
        topic: 'Linear Algebra',
        difficulty: 'ADVANCED',
        type: 'Proof',
        uses: 8,
        subjectKey: 'maths',
    },
    {
        id: 7,
        text: 'Derive the Henderson-Hasselbalch equation and apply to a buffer problem.',
        subject: 'Chemistry',
        topic: 'Acid-Base',
        difficulty: 'ADVANCED',
        type: 'Numerical',
        uses: 21,
        subjectKey: 'chemistry',
    },
    {
        id: 8,
        text: 'Implement a binary search tree and write an in-order traversal algorithm.',
        subject: 'Computer Science',
        topic: 'Data Structures',
        difficulty: 'INTERMEDIATE',
        type: 'Match',
        uses: 35,
        subjectKey: 'cs',
    },
    {
        id: 9,
        text: 'Describe the process of DNA replication, including key enzymes involved.',
        subject: 'Biology',
        topic: 'Molecular Biology',
        difficulty: 'INTERMEDIATE',
        type: 'MCQ',
        uses: 28,
        subjectKey: 'biology',
    },
    {
        id: 10,
        text: 'Calculate the wavelength of light emitted in a hydrogen atom n=3 to n=2 transition.',
        subject: 'Physics',
        topic: 'Atomic Physics',
        difficulty: 'ADVANCED',
        type: 'Numerical',
        uses: 16,
        subjectKey: 'physics',
    },
];

const difficultyMeta = {
    ADVANCED: 'diff-advanced',
    INTERMEDIATE: 'diff-intermediate',
    BEGINNER: 'diff-beginner',
    'OLYMPIAD-TIER': 'diff-olympiad',
};

const AdminQuestionBankScreen = () => {
    const [activeTab, setActiveTab] = useState('questionbank');
    const [activeSubject, setActiveSubject] = useState('all');
    const [activeType, setActiveType] = useState('all');
    const [activeDiff, setActiveDiff] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSelectSidebarTab = (tabId) => {
        setActiveTab(tabId);
        if (tabId === 'dashboard') window.location.href = '/admin/dashboard#admin-dashboard';
        if (tabId === 'students') window.location.href = '/admin/students#admin-students';
        if (tabId === 'verifications') window.location.href = '/admin/verifications#admin-verifications';
        if (tabId === 'assessments') window.location.href = '/admin/assessments#admin-assessments';
    };

    const filtered = questions.filter((q) => {
        const matchSubject = activeSubject === 'all' || q.subjectKey === activeSubject;
        const matchType = activeType === 'all' || q.type.toLowerCase() === activeType.toLowerCase();
        const matchDiff = !activeDiff || q.difficulty.toUpperCase() === activeDiff.toUpperCase().replace('-', '-');
        const matchSearch =
            q.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
            q.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
            q.subject.toLowerCase().includes(searchQuery.toLowerCase());
        return matchSubject && matchType && matchDiff && matchSearch;
    });

    return (
        <div className="adm-qb-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="adm-qb-main">

                {/* TOPBAR */}
                <header className="adm-qb-topbar">
                    <div className="adm-qb-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input className="adm-qb-search-input" placeholder="Search students, assessments, sponsors, IDs..." />
                        <span className="adm-qb-kbd">⌘K</span>
                    </div>
                    <div className="adm-qb-topbar-right">
                        <div className="adm-qb-sys-status">
                            <span className="adm-qb-green-dot" />All systems operational
                        </div>
                        <button className="adm-qb-impersonate-btn">⚡ Impersonate</button>
                        <div className="adm-qb-notif-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="adm-qb-notif-dot" />
                        </div>
                    </div>
                </header>

                {/* BREADCRUMB */}
                <div className="adm-qb-breadcrumb">
                    <span className="adm-qb-bc-link" onClick={() => window.location.href = '/admin/dashboard#admin-dashboard'}>Admin</span>
                    <span className="adm-qb-bc-sep">/</span>
                    <span className="adm-qb-bc-current">Question Bank</span>
                </div>

                {/* PAGE HEADER */}
                <div className="adm-qb-page-header">
                    <div>
                        <h1 className="adm-qb-page-title">Question Bank</h1>
                        <p className="adm-qb-page-sub">24,820 questions &nbsp;·&nbsp; 6 subjects &nbsp;·&nbsp; reused across 128 assessments</p>
                    </div>
                    <div className="adm-qb-header-actions">
                        <button className="adm-qb-btn-outline">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            Export
                        </button>
                        <button className="adm-qb-btn-outline">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" />
                                <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                            </svg>
                            Bulk upload
                        </button>
                        <button className="adm-qb-btn-ai">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                            </svg>
                            AI generate
                        </button>
                        <button className="adm-qb-btn-new">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                            New question
                        </button>
                    </div>
                </div>

                {/* BODY: LEFT FILTERS + TABLE */}
                <div className="adm-qb-body">

                    {/* LEFT FILTER SIDEBAR */}
                    <aside className="adm-qb-filter-panel">
                        <div className="adm-qb-filter-section-title">SUBJECTS</div>
                        {subjects.map((s) => (
                            <button
                                key={s.key}
                                className={`adm-qb-subject-btn ${activeSubject === s.key ? 'active' : ''}`}
                                onClick={() => setActiveSubject(s.key)}
                            >
                                <span className="adm-qb-subject-label">{s.label}</span>
                                <span className="adm-qb-subject-count">{s.count.toLocaleString()}</span>
                            </button>
                        ))}

                        <div className="adm-qb-filter-divider" />

                        <div className="adm-qb-filter-section-title">DIFFICULTY</div>
                        {difficulties.map((d) => (
                            <button
                                key={d}
                                className={`adm-qb-diff-btn ${activeDiff === d ? 'active' : ''}`}
                                onClick={() => setActiveDiff(activeDiff === d ? null : d)}
                            >
                                {d}
                            </button>
                        ))}
                    </aside>

                    {/* RIGHT: TABLE AREA */}
                    <div className="adm-qb-table-card">

                        {/* FILTER ROW */}
                        <div className="adm-qb-filter-row">
                            <div className="adm-qb-inner-search">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                                <input
                                    className="adm-qb-inner-input"
                                    placeholder="Search them, topic, tag..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="adm-qb-type-chips">
                                {['all', 'MCQ', 'Numerical', 'Proof', 'Match'].map((t) => (
                                    <button
                                        key={t}
                                        className={`adm-qb-type-chip ${activeType === t ? 'active' : ''}`}
                                        onClick={() => setActiveType(t)}
                                    >
                                        {t === 'all' ? 'All types' : t}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* TABLE */}
                        <table className="adm-qb-table">
                            <thead>
                                <tr>
                                    <th>QUESTION</th>
                                    <th>SUBJECT</th>
                                    <th>TOPIC</th>
                                    <th>DIFFICULTY</th>
                                    <th>TYPE</th>
                                    <th>USES</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((q) => (
                                    <tr key={q.id} className="adm-qb-row">
                                        <td className="adm-qb-question-cell">
                                            <div className="adm-qb-question-text">{q.text}</div>
                                        </td>
                                        <td className="adm-qb-subject-td">{q.subject}</td>
                                        <td className="adm-qb-topic-td">{q.topic}</td>
                                        <td>
                                            <span className={`adm-diff-badge ${difficultyMeta[q.difficulty] || 'diff-intermediate'}`}>
                                                {q.difficulty}
                                            </span>
                                        </td>
                                        <td className="adm-qb-type-td">{q.type}</td>
                                        <td>
                                            <span className="adm-qb-uses">{q.uses}×</span>
                                        </td>
                                        <td>
                                            <div className="adm-qb-row-actions">
                                                <button className="adm-qb-icon-btn" title="Edit">
                                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                                    </svg>
                                                </button>
                                                <button className="adm-qb-dots-btn" title="More">···</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* FOOTER */}
                        <div className="adm-qb-table-footer">
                            <span className="adm-qb-footer-text">Showing 1–{filtered.length} of {questions.length}</span>
                            <div className="adm-qb-pagination">
                                <button className="adm-qb-page-btn" disabled>Prev</button>
                                <button className="adm-qb-page-btn active">1</button>
                                <button className="adm-qb-page-btn">2</button>
                                <button className="adm-qb-page-btn">3</button>
                                <span className="adm-qb-ellipsis">...</span>
                                <button className="adm-qb-page-btn">2482</button>
                                <button className="adm-qb-page-btn">Next</button>
                            </div>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default AdminQuestionBankScreen;
