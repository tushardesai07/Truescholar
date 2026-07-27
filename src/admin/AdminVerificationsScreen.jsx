import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminVerificationsScreen.css';

const students = [
    {
        id: 1, initials: 'AS', avatarBg: '#0d9488', name: 'Ananya Sharma',
        school: 'La Martiniere · WB', match: 97, time: '12m', status: 'pending',
        idCode: 'TSA-2026-001204', className: 'Class XI',
        documents: [
            { label: 'Aadhaar Card', sub: '••••• 8420' },
            { label: 'Student ID', sub: 'LM/10A/042' },
            { label: 'Live Selfie', sub: 'captured 12m ago' },
        ],
        ai: { overall: 97, faceMatch: 99, docAuth: 99, liveness: 99, dataExtraction: 94 },
        timeline: [
            { icon: 'check', label: 'Documents uploaded', time: '12hr', done: true },
            { icon: 'check', label: 'AI face-match completed', time: '1hr', done: true },
            { icon: 'check', label: 'Liveness passed', time: '1hr', done: true },
            { icon: 'pending', label: 'Awaiting human review', time: 'just now', done: false },
        ]
    },
    {
        id: 2, initials: 'VS', avatarBg: '#22c55e', name: 'Vihaan Singh',
        school: 'Army Public · PB', match: 82, time: '34m', status: 'pending',
        idCode: 'TSA-2026-001198', className: 'Class XII',
        documents: [
            { label: 'Aadhaar Card', sub: '••••• 3391' },
            { label: 'Student ID', sub: 'APS/12B/017' },
            { label: 'Live Selfie', sub: 'captured 34m ago' },
        ],
        ai: { overall: 82, faceMatch: 88, docAuth: 91, liveness: 85, dataExtraction: 80 },
        timeline: [
            { icon: 'check', label: 'Documents uploaded', time: '35hr', done: true },
            { icon: 'check', label: 'AI face-match completed', time: '2hr', done: true },
            { icon: 'pending', label: 'Liveness check', time: 'in progress', done: false },
            { icon: 'pending', label: 'Awaiting human review', time: '', done: false },
        ]
    },
    {
        id: 3, initials: 'IK', avatarBg: '#6d28d9', name: 'Isha Kapoor',
        school: 'Bombay Scottish · MH', match: 84, time: '45m', status: 'pending',
        idCode: 'TSA-2026-001187', className: 'Class X',
        documents: [
            { label: 'Aadhaar Card', sub: '••••• 9982' },
            { label: 'Student ID', sub: 'BS/10A/033' },
            { label: 'Live Selfie', sub: 'captured 45m ago' },
        ],
        ai: { overall: 84, faceMatch: 86, docAuth: 90, liveness: 88, dataExtraction: 78 },
        timeline: [
            { icon: 'check', label: 'Documents uploaded', time: '1hr', done: true },
            { icon: 'pending', label: 'AI face-match', time: 'in progress', done: false },
            { icon: 'pending', label: 'Liveness check', time: '', done: false },
            { icon: 'pending', label: 'Awaiting human review', time: '', done: false },
        ]
    },
    {
        id: 4, initials: 'RS', avatarBg: '#f59e0b', name: 'Rahul Sen',
        school: 'St Xavier · WB', match: 74, time: '1hr', status: 'flagged',
        idCode: 'TSA-2026-001165', className: 'Class XI',
        documents: [
            { label: 'Aadhaar Card', sub: '••••• 7741' },
            { label: 'Student ID', sub: 'SX/11C/009' },
            { label: 'Live Selfie', sub: 'captured 1hr ago' },
        ],
        ai: { overall: 74, faceMatch: 70, docAuth: 78, liveness: 71, dataExtraction: 69 },
        timeline: [
            { icon: 'check', label: 'Documents uploaded', time: '2hr', done: true },
            { icon: 'check', label: 'AI face-match completed', time: '1hr', done: true },
            { icon: 'warn', label: 'Flagged - Low confidence', time: '45m', done: false },
            { icon: 'pending', label: 'Awaiting human review', time: 'just now', done: false },
        ]
    },
    {
        id: 5, initials: 'PM', avatarBg: '#3b82f6', name: 'Priya Menon',
        school: 'PSBB · TN', match: 96, time: '2hr', status: 'pending',
        idCode: 'TSA-2026-001142', className: 'Class XII',
        documents: [
            { label: 'Aadhaar Card', sub: '••••• 5514' },
            { label: 'Student ID', sub: 'PSBB/12A/022' },
            { label: 'Live Selfie', sub: 'captured 2hr ago' },
        ],
        ai: { overall: 96, faceMatch: 98, docAuth: 97, liveness: 96, dataExtraction: 95 },
        timeline: [
            { icon: 'check', label: 'Documents uploaded', time: '3hr', done: true },
            { icon: 'check', label: 'AI face-match completed', time: '2hr', done: true },
            { icon: 'check', label: 'Liveness passed', time: '2hr', done: true },
            { icon: 'pending', label: 'Awaiting human review', time: 'just now', done: false },
        ]
    },
];

const AdminVerificationsScreen = () => {
    const [activeTab, setActiveTab] = useState('verifications');
    const [activeFilter, setActiveFilter] = useState('pending');
    const [selectedStudent, setSelectedStudent] = useState(students[0]);
    const [approvedIds, setApprovedIds] = useState([]);
    const [rejectedIds, setRejectedIds] = useState([]);

    const handleSelectSidebarTab = (tabId) => {
        setActiveTab(tabId);
        if (tabId === 'dashboard') window.location.href = '/admin/dashboard#admin-dashboard';
        if (tabId === 'students') window.location.href = '/admin/students#admin-students';
    };

    const handleApprove = (id) => {
        setApprovedIds((prev) => [...prev, id]);
        const next = students.find((s) => !approvedIds.includes(s.id) && !rejectedIds.includes(s.id) && s.id !== id);
        if (next) setSelectedStudent(next);
    };

    const handleReject = (id) => {
        setRejectedIds((prev) => [...prev, id]);
        const next = students.find((s) => !approvedIds.includes(s.id) && !rejectedIds.includes(s.id) && s.id !== id);
        if (next) setSelectedStudent(next);
    };

    const visibleStudents = students.filter((s) => {
        if (activeFilter === 'pending') return s.status === 'pending' && !approvedIds.includes(s.id) && !rejectedIds.includes(s.id);
        if (activeFilter === 'flagged') return s.status === 'flagged' && !approvedIds.includes(s.id) && !rejectedIds.includes(s.id);
        if (activeFilter === 'approved') return approvedIds.includes(s.id);
        return true;
    });

    const getMatchColor = (match) => {
        if (match >= 90) return '#22c55e';
        if (match >= 80) return '#f59e0b';
        return '#ef4444';
    };

    const getDonutDash = (pct, r = 36) => {
        const circ = 2 * Math.PI * r;
        return `${(pct / 100) * circ} ${circ}`;
    };

    return (
        <div className="adm-verif-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="adm-verif-main">

                {/* TOPBAR */}
                <header className="adm-verif-topbar">
                    <div className="adm-verif-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input className="adm-verif-search-input" placeholder="Search students, assessments, sponsors, IDs..." />
                        <span className="adm-verif-kbd">⌘K</span>
                    </div>
                    <div className="adm-verif-topbar-right">
                        <div className="adm-verif-sys-status">
                            <span className="adm-verif-green-dot" />
                            All systems operational
                        </div>
                        <button className="adm-verif-impersonate-btn">⚡ Impersonate</button>
                        <div className="adm-verif-notif-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="adm-verif-notif-dot" />
                        </div>
                    </div>
                </header>

                {/* BREADCRUMB */}
                <div className="adm-verif-breadcrumb">
                    <span className="adm-bc-link" onClick={() => window.location.href = '/admin/dashboard#admin-dashboard'}>Admin</span>
                    <span className="adm-bc-sep">/</span>
                    <span className="adm-bc-current">Verifications</span>
                </div>

                {/* PAGE HEADER */}
                <div className="adm-verif-page-header">
                    <div>
                        <h1 className="adm-verif-page-title">Identity Verifications</h1>
                        <p className="adm-verif-page-sub">64 pending &nbsp;·&nbsp; Median review time 3m 12s &nbsp;·&nbsp; AI first-pass 91%</p>
                    </div>
                </div>

                {/* TWO-COLUMN CONTENT */}
                <div className="adm-verif-content">

                    {/* LEFT: STUDENT LIST */}
                    <div className="adm-verif-list-panel">
                        <div className="adm-verif-filter-tabs">
                            {[
                                { key: 'pending', label: 'Pending', count: 64 },
                                { key: 'flagged', label: 'Flagged', count: 12 },
                                { key: 'approved', label: 'Approved', count: 2162 },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    className={`adm-verif-tab ${activeFilter === tab.key ? 'active' : ''}`}
                                    onClick={() => setActiveFilter(tab.key)}
                                >
                                    {tab.label} <span className="adm-verif-tab-count">{tab.count}</span>
                                </button>
                            ))}
                        </div>

                        <div className="adm-verif-student-list">
                            {visibleStudents.length === 0 && (
                                <div className="adm-verif-empty">No students in this filter.</div>
                            )}
                            {visibleStudents.map((s) => (
                                <div
                                    key={s.id}
                                    className={`adm-verif-student-row ${selectedStudent?.id === s.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedStudent(s)}
                                >
                                    <div className="adm-verif-stu-avatar" style={{ background: s.avatarBg }}>{s.initials}</div>
                                    <div className="adm-verif-stu-info">
                                        <div className="adm-verif-stu-name">{s.name}</div>
                                        <div className="adm-verif-stu-school">{s.school}</div>
                                    </div>
                                    <div className="adm-verif-stu-right">
                                        <span className="adm-verif-match" style={{ color: getMatchColor(s.match) }}>{s.match}%</span>
                                        <span className="adm-verif-time">{s.time}</span>
                                    </div>
                                    <svg className="adm-verif-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT: DETAIL PANEL */}
                    {selectedStudent && (
                        <div className="adm-verif-detail-panel">

                            {/* STUDENT HEADER */}
                            <div className="adm-verif-detail-header">
                                <div className="adm-verif-detail-avatar" style={{ background: selectedStudent.avatarBg }}>
                                    {selectedStudent.initials}
                                </div>
                                <div className="adm-verif-detail-info">
                                    <div className="adm-verif-detail-name">{selectedStudent.name}</div>
                                    <div className="adm-verif-detail-meta">
                                        {selectedStudent.idCode} &nbsp;·&nbsp; {selectedStudent.school} &nbsp;·&nbsp; {selectedStudent.className}
                                    </div>
                                </div>
                                <div className="adm-verif-action-row">
                                    <button className="adm-act-reupload">
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" />
                                            <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                                        </svg>
                                        Request re-upload
                                    </button>
                                    <button className="adm-act-reject" onClick={() => handleReject(selectedStudent.id)}>
                                        ✕ Reject
                                    </button>
                                    <button className="adm-act-approve" onClick={() => handleApprove(selectedStudent.id)}>
                                        ✓ Approve
                                    </button>
                                </div>
                            </div>

                            {/* DOCUMENTS */}
                            <div className="adm-verif-docs-row">
                                {selectedStudent.documents.map((doc, i) => (
                                    <div key={i} className="adm-verif-doc-card">
                                        <div className="adm-verif-doc-preview">
                                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="1.5">
                                                <rect x="3" y="3" width="18" height="18" rx="3" />
                                                <circle cx="8.5" cy="8.5" r="1.5" />
                                                <polyline points="21 15 16 10 5 21" />
                                            </svg>
                                            <span className="adm-doc-preview-label">Preview</span>
                                        </div>
                                        <div className="adm-verif-doc-label">{doc.label}</div>
                                        <div className="adm-verif-doc-sub">{doc.sub}</div>
                                    </div>
                                ))}
                            </div>

                            {/* AI CONFIDENCE + TIMELINE */}
                            <div className="adm-verif-bottom-row">

                                {/* AI CONFIDENCE CARD */}
                                <div className="adm-verif-ai-card">
                                    <div className="adm-verif-ai-header">
                                        <span className="adm-verif-ai-title">AI confidence</span>
                                        <span className="adm-verif-auto-cleared">● Auto-cleared</span>
                                    </div>
                                    <div className="adm-verif-ai-body">
                                        {/* Donut */}
                                        <div className="adm-verif-donut-wrap">
                                            <svg viewBox="0 0 92 92" width="92" height="92">
                                                <circle cx="46" cy="46" r="36" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                                                <circle
                                                    cx="46" cy="46" r="36" fill="none"
                                                    stroke="#ff7b00" strokeWidth="10"
                                                    strokeDasharray={getDonutDash(selectedStudent.ai.overall)}
                                                    strokeDashoffset={2 * Math.PI * 36 * 0.25}
                                                    strokeLinecap="round"
                                                    style={{ transition: 'stroke-dasharray 0.6s ease' }}
                                                />
                                                <text x="46" y="43" textAnchor="middle" fill="#111827" fontSize="14" fontWeight="700">{selectedStudent.ai.overall}%</text>
                                                <text x="46" y="56" textAnchor="middle" fill="#9ca3af" fontSize="7">overall</text>
                                            </svg>
                                        </div>

                                        {/* Breakdown */}
                                        <div className="adm-verif-ai-breakdown">
                                            {[
                                                { label: 'Face match', val: selectedStudent.ai.faceMatch },
                                                { label: 'Doc authenticity', val: selectedStudent.ai.docAuth },
                                                { label: 'Liveness', val: selectedStudent.ai.liveness },
                                                { label: 'Data extraction', val: selectedStudent.ai.dataExtraction },
                                            ].map((item, i) => (
                                                <div key={i} className="adm-ai-row">
                                                    <span className="adm-ai-label">{item.label}</span>
                                                    <div className="adm-ai-bar-wrap">
                                                        <div className="adm-ai-bar" style={{ width: `${item.val}%`, background: getMatchColor(item.val) }} />
                                                    </div>
                                                    <span className="adm-ai-val">{item.val}%</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* VERIFICATION TIMELINE CARD */}
                                <div className="adm-verif-timeline-card">
                                    <div className="adm-verif-timeline-title">Verification timeline</div>
                                    <div className="adm-verif-timeline">
                                        {selectedStudent.timeline.map((step, i) => (
                                            <div key={i} className="adm-timeline-step">
                                                <div className={`adm-timeline-icon ${step.done ? 'done' : step.icon === 'warn' ? 'warn' : 'pending'}`}>
                                                    {step.done ? '✓' : step.icon === 'warn' ? '!' : '○'}
                                                </div>
                                                <div className="adm-timeline-connector" style={{ visibility: i < selectedStudent.timeline.length - 1 ? 'visible' : 'hidden' }} />
                                                <div className="adm-timeline-content">
                                                    <div className="adm-timeline-label">{step.label}</div>
                                                    {step.time && <div className="adm-timeline-time">{step.time}</div>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

            </main>
        </div>
    );
};

export default AdminVerificationsScreen;
