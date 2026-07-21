import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './OlympicMetric.css';

const faqs = [
  {
    q: "Is True Scholar AI free for students?",
    a: "Yes. Students never pay. Assessments and certificates are fully funded by corporate sponsors and CSR partners."
  },
  {
    q: "How is my rank verified?",
    a: "Your rank is verified using our multi-modal AI proctoring that includes face, voice, gaze and keystroke analysis to ensure zero room for fraud. Every score is cryptographically signed."
  },
  {
    q: "Who funds the scholarships?",
    a: "Scholarships are funded by leading corporate CSR initiatives, educational sponsors, and philanthropic partners."
  },
  {
    q: "What grades can participate?",
    a: "Currently, our platform supports students from Class 8 through 12, as well as competitive exam aspirants."
  },
  {
    q: "How are colleges using these rankings?",
    a: "Top colleges use True Scholar rankings as a verified metric of merit, complementing traditional exam scores during admissions."
  }
];

const OlympicMetric = () => {
  const [openFaq, setOpenFaq] = React.useState(0);

  return (
    <div className="olympic-metric-screen">
      <Header />

      {/* Decorative Particles */}
      <div className="particle p1"></div>
      <div className="particle p2"></div>
      <div className="particle p3"></div>
      <div className="particle p4"></div>
      <div className="particle p5"></div>

      <main>
        <div className="hero-section">
          <h1 className="hero-title">
            <span className="text-gray">The</span><br />
            <span className="text-orange">Olympics</span><br />
            <span className="text-gray">of Academic Merit.</span>
          </h1>

          <p className="hero-subtitle">
            India's most rigorous AI-verified merit platform. Compete nationally on <strong>speed + accuracy</strong>, earn cryptographically signed certificates, and unlock scholarships funded by leading institutions.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Claim your rank <span className="arrow">→</span>
            </button>
            <button className="secondary-btn" onClick={() => window.location.href = '#leaderboard'}>
              See live leaderboard
            </button>
          </div>

          <div className="hero-badges">
            <span className="badge">
              <span className="badge-icon">✓</span> AI-proctored
            </span>
            <span className="badge">
              <span className="badge-icon">✓</span> Verified credentials
            </span>
            <span className="badge">
              <span className="badge-icon">✓</span> ₹14.2 Cr disbursed
            </span>
          </div>

          <hr className="divider" />

          <div className="trusted-section">
            <p className="trusted-text">Trusted by 1,200+ schools, IITs, AIIMS aspirants & national sponsors</p>
            <div className="trusted-logos">
              <span>IIT Bombay</span>
              <span>AIIMS</span>
              <span>ISRO</span>
              <span>NTSE</span>
              <span>KVPY</span>
              <span>Olympiad Trust</span>
            </div>
          </div>

          <div className="medal-icon-container">
            <div className="medal-icon-wrapper">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" stroke="#ff7b00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8.21 13.89L7 21L12 18.5L17 21L15.79 13.88" stroke="#ff7b00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section className="features-section">
          <div className="features-container">
            <div className="features-header">
              <div className="features-badge">
                <span className="badge-icon-orange">✦</span> Why True Scholar AI
              </div>
              <h2 className="features-title">
                Built like a sport.<br />
                Verified like a credential.
              </h2>
            </div>

            <div className="features-grid">
              {/* Card 1 */}
              <div className="feature-card">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 22S4 18 4 10V5L12 2L20 5V10C20 18 12 22 12 22Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9 12L11 14L15 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>Verified, not gamed</h3>
                <p>Multi-modal AI proctoring with face, voice, gaze and keystroke analysis. Every score is cryptographically signed.</p>
              </div>

              {/* Card 2 */}
              <div className="feature-card">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>Speed + Accuracy scoring</h3>
                <p>We don't just measure if you're right — we measure how fast. Real merit, dual-axis.</p>
              </div>

              {/* Card 3 */}
              <div className="feature-card">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 21H16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 17V21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M7 4H17V10C17 12.7614 14.7614 15 12 15C9.23858 15 7 12.7614 7 10V4Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M7 6H3V8C3 10.2091 4.79086 12 7 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M17 6H21V8C21 10.2091 19.2091 12 17 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>National rank, public proof</h3>
                <p>Your rank is publicly verifiable. Shareable to colleges, employers, and scholarship boards.</p>
              </div>

              {/* Card 4 */}
              <div className="feature-card">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 14L22 9L12 4L2 9L12 14Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M22 9V15C22 15 22 19 12 19C2 19 2 15 2 15V9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M6 11V16C6 17.6569 8.68629 19 12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>Scholarships, not subscriptions</h3>
                <p>Top performers receive cash scholarships funded by sponsors — no fees, no paywalls.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Steps Section */}
        <section id="how-it-works" className="steps-section">
          <div className="steps-container">
            <div className="features-header">
              <div className="features-badge steps-badge">
                <span className="badge-icon-orange">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 4" />
                    <circle cx="12" cy="12" r="3" fill="currentColor" />
                  </svg>
                </span> How merit works
              </div>
              <h2 className="features-title">
                Four steps from <span className="text-orange">unknown</span> to<br />
                <span className="text-orange">undeniable.</span>
              </h2>
            </div>

            <div className="steps-wrapper">
              {/* Step 1 */}
              <div className="step-card">
                <h3>Take a verified<br />assessment</h3>
                <p>AI-proctored, time-bound. Identity verified via Aadhaar + biometric.</p>
              </div>

              <div className="step-arrow">→</div>

              {/* Step 2 */}
              <div className="step-card">
                <h3>Score on speed +<br />accuracy</h3>
                <p>Dual-axis merit. We measure correctness AND the time taken per question.</p>
              </div>

              <div className="step-arrow">→</div>

              {/* Step 3 */}
              <div className="step-card">
                <h3>Earn a national rank</h3>
                <p>Live percentile across state, district, school and national pools.</p>
              </div>

              <div className="step-arrow">→</div>

              {/* Step 4 */}
              <div className="step-card">
                <h3>Unlock scholarships &<br />badges</h3>
                <p>Verified credentials, cash scholarships, and shareable digital achievements.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Scholarship Model Section */}
        <section id="scholarships" className="scholarship-section">
          <div className="scholarship-container">

            {/* Left Content */}
            <div className="scholarship-content">
              <div className="features-badge">
                <span className="badge-icon-orange">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span> Scholarship model
              </div>

              <h2 className="scholarship-title">
                Merit pays.<br />Literally.
              </h2>

              <p className="scholarship-desc">
                Funded by corporate CSR and educational sponsors. Every rupee is tied to verified performance — not applications, essays, or quotas.
              </p>

              <div className="scholarship-stats">
                <div className="stat-item">
                  <div className="stat-value">₹14.2 Cr</div>
                  <div className="stat-label">Disbursed in 2025</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">4,823</div>
                  <div className="stat-label">Scholars funded</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">142</div>
                  <div className="stat-label">Sponsors</div>
                </div>
              </div>
            </div>

            {/* Right Content - Cards Grid */}
            <div className="scholarship-cards">

              {/* Platinum Card */}
              <div className="tier-card card-platinum">
                <div className="tier-top">TOP 1%</div>
                <div className="tier-prize">₹1,00,000</div>
                <div className="tier-label">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg> Platinum Scholar
                </div>
              </div>

              {/* Gold Card */}
              <div className="tier-card card-gold">
                <div className="tier-top">TOP 5%</div>
                <div className="tier-prize">₹50,000</div>
                <div className="tier-label">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg> Gold Scholar
                </div>
              </div>

              {/* Silver Card */}
              <div className="tier-card card-silver">
                <div className="tier-top">TOP 10%</div>
                <div className="tier-prize">₹25,000</div>
                <div className="tier-label">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg> Silver Scholar
                </div>
              </div>

              {/* Bronze Card */}
              <div className="tier-card card-bronze">
                <div className="tier-top">TOP 25%</div>
                <div className="tier-prize">Certificate +<br />Internships</div>
                <div className="tier-label">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg> Bronze Scholar
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Leaderboard Section */}
        <section id="leaderboard" className="leaderboard-section">
          <div className="leaderboard-container">

            <div className="leaderboard-header-row">
              <div className="leaderboard-header-left">
                <div className="features-badge leaderboard-badge">
                  <span className="live-dot"></span> Live - updates every 12s
                </div>
                <h2 className="features-title">The national leaderboard.</h2>
              </div>

              <div className="leaderboard-tabs">
                <button className="tab-btn active">National</button>
                <button className="tab-btn">State</button>
                <button className="tab-btn">District</button>
                <button className="tab-btn">School</button>
              </div>
            </div>

            <div className="leaderboard-card">
              <div className="leaderboard-table-header">
                <div className="col-rank">RANK</div>
                <div className="col-student">STUDENT</div>
                <div className="col-score">SCORE</div>
                <div className="col-accuracy">ACCURACY</div>
                <div className="col-time">TIME</div>
                <div className="col-badge"></div>
              </div>

              {/* Row 1 */}
              <div className="leaderboard-row">
                <div className="col-rank rank-num">1</div>
                <div className="col-student student-info">
                  <div className="student-avatar">AM</div>
                  <div>
                    <div className="student-name">Aarav Mehta</div>
                    <div className="student-school">DPS RK Puram</div>
                  </div>
                </div>
                <div className="col-score score-val">2987</div>
                <div className="col-accuracy accuracy-val">
                  <div className="accuracy-bar"><div className="accuracy-fill" style={{ width: '99%' }}></div></div>
                  99.4%
                </div>
                <div className="col-time time-val">42:11</div>
                <div className="col-badge medal-icon">🥇</div>
              </div>

              {/* Row 2 */}
              <div className="leaderboard-row">
                <div className="col-rank rank-num">2</div>
                <div className="col-student student-info">
                  <div className="student-avatar">DK</div>
                  <div>
                    <div className="student-name">Diya Krishnan</div>
                    <div className="student-school">NPS Indiranagar</div>
                  </div>
                </div>
                <div className="col-score score-val">2964</div>
                <div className="col-accuracy accuracy-val">
                  <div className="accuracy-bar"><div className="accuracy-fill" style={{ width: '98%' }}></div></div>
                  98.8%
                </div>
                <div className="col-time time-val">44:02</div>
                <div className="col-badge medal-icon">🥈</div>
              </div>

              {/* Row 3 */}
              <div className="leaderboard-row">
                <div className="col-rank rank-num">3</div>
                <div className="col-student student-info">
                  <div className="student-avatar">VI</div>
                  <div>
                    <div className="student-name">Vihaan Iyer</div>
                    <div className="student-school">PSBB Chennai</div>
                  </div>
                </div>
                <div className="col-score score-val">2941</div>
                <div className="col-accuracy accuracy-val">
                  <div className="accuracy-bar"><div className="accuracy-fill" style={{ width: '98%' }}></div></div>
                  98.2%
                </div>
                <div className="col-time time-val">43:58</div>
                <div className="col-badge medal-icon">🥉</div>
              </div>

              {/* Row 4 */}
              <div className="leaderboard-row">
                <div className="col-rank rank-num">4</div>
                <div className="col-student student-info">
                  <div className="student-avatar">AR</div>
                  <div>
                    <div className="student-name">Anaya Reddy</div>
                    <div className="student-school">Oakridge Hyderabad</div>
                  </div>
                </div>
                <div className="col-score score-val">2918</div>
                <div className="col-accuracy accuracy-val">
                  <div className="accuracy-bar"><div className="accuracy-fill" style={{ width: '97%' }}></div></div>
                  97.9%
                </div>
                <div className="col-time time-val">45:11</div>
                <div className="col-badge medal-icon">⭐</div>
              </div>

              {/* Row 5 */}
              <div className="leaderboard-row">
                <div className="col-rank rank-num">5</div>
                <div className="col-student student-info">
                  <div className="student-avatar">KS</div>
                  <div>
                    <div className="student-name">Kabir Sharma</div>
                    <div className="student-school">Pathways Gurgaon</div>
                  </div>
                </div>
                <div className="col-score score-val">2901</div>
                <div className="col-accuracy accuracy-val">
                  <div className="accuracy-bar"><div className="accuracy-fill" style={{ width: '97%' }}></div></div>
                  97.5%
                </div>
                <div className="col-time time-val">45:30</div>
                <div className="col-badge medal-icon">⭐</div>
              </div>

            </div>
          </div>
        </section>

        {/* Arenas Section */}
        <section className="arenas-section">
          <div className="arenas-container">
            <div className="features-header">
              <div className="features-badge arenas-badge">
                <span className="badge-icon-orange">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="2" rx="1" />
                    <rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="2" rx="1" />
                    <rect x="14" y="14" width="7" height="7" stroke="currentColor" strokeWidth="2" rx="1" />
                    <rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="2" rx="1" />
                  </svg>
                </span> Assessment categories
              </div>
              <h2 className="features-title">
                Six arenas.<br />One ranking.
              </h2>
            </div>

            <div className="arenas-grid">

              {/* Arena 1 */}
              <div className="arena-card">
                <div className="arena-card-top">
                  <div className="arena-icon icon-red-orange">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="white" strokeWidth="2" />
                      <path d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" stroke="white" strokeWidth="2" />
                      <path d="M2 12H8M16 12H22M12 2V8M12 16V22" stroke="white" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="arena-arrow">→</div>
                </div>
                <h3 className="arena-title">Physics & Math</h3>
                <p className="arena-count">12 assessments</p>
              </div>

              {/* Arena 2 */}
              <div className="arena-card">
                <div className="arena-card-top">
                  <div className="arena-icon icon-orange">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9.5 20C9.5 20 10.5 17 8 15C5.5 13 4 10 5.5 7.5C7 5 10.5 4.5 12 6.5C13.5 4.5 17 5 18.5 7.5C20 10 18.5 13 16 15C13.5 17 14.5 20 14.5 20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 6.5V20" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="arena-arrow">→</div>
                </div>
                <h3 className="arena-title">Logical Reasoning</h3>
                <p className="arena-count">8 assessments</p>
              </div>

              {/* Arena 3 */}
              <div className="arena-card">
                <div className="arena-card-top">
                  <div className="arena-icon icon-dark-blue">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 3H8C9.06087 3 10.0783 3.42143 10.8284 4.17157C11.5786 4.92172 12 5.93913 12 7V21C12 20.2044 11.6839 19.4413 11.1213 18.8787C10.5587 18.3161 9.79565 18 9 18H2V3Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M22 3H16C14.9391 3 13.9217 3.42143 13.1716 4.17157C12.4214 4.92172 12 5.93913 12 7V21C12 20.2044 12.3161 19.4413 12.8787 18.8787C13.4413 18.3161 14.2044 18 15 18H22V3Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="arena-arrow">→</div>
                </div>
                <h3 className="arena-title">Verbal & Language</h3>
                <p className="arena-count">10 assessments</p>
              </div>

              {/* Arena 4 */}
              <div className="arena-card">
                <div className="arena-card-top">
                  <div className="arena-icon icon-red">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 18L22 12L16 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M8 6L2 12L8 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M14 4L10 20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="arena-arrow">→</div>
                </div>
                <h3 className="arena-title">Computer Science</h3>
                <p className="arena-count">9 assessments</p>
              </div>

              {/* Arena 5 */}
              <div className="arena-card">
                <div className="arena-card-top">
                  <div className="arena-icon icon-orange">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" />
                      <path d="M2 12H22" stroke="white" strokeWidth="2" />
                      <path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z" stroke="white" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="arena-arrow">→</div>
                </div>
                <h3 className="arena-title">General Aptitude</h3>
                <p className="arena-count">14 assessments</p>
              </div>

              {/* Arena 6 */}
              <div className="arena-card">
                <div className="arena-card-top">
                  <div className="arena-icon icon-brown">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 10L12 5L2 10L12 15L22 10Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M6 12V17C6 17 9 20 12 20C15 20 18 17 18 17V12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M22 10V20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="arena-arrow">→</div>
                </div>
                <h3 className="arena-title">Subject Olympiads</h3>
                <p className="arena-count">20+ assessments</p>
              </div>

            </div>
          </div>
        </section>

        {/* AI Features Section */}
        <section id="features" className="ai-features-section">
          <div className="ai-features-container">

            <div className="features-header">
              <div className="features-badge">
                <span className="badge-icon-orange">✦</span> Features
              </div>
              <h2 className="features-title">
                Powered by AI. Verified by<br />design.
              </h2>
            </div>

            <div className="ai-features-grid">

              {/* Card 1 - AI Proctoring (Dark) */}
              <div className="ai-card ai-card-dark ai-card-1">
                <div className="ai-card-header">
                  <div className="features-badge dark-badge">
                    <span className="live-dot"></span> AI Proctoring
                  </div>
                </div>
                <h3 className="ai-card-title">Five layers of integrity. Zero room for fraud.</h3>
                <p className="ai-card-desc">Face, voice, gaze, keystroke and screen anomaly detection — all running in real-time. Every assessment is tamper-evident.</p>

                <div className="proctor-features">
                  <div className="proctor-feat"><span className="proctor-check">✓</span> Face match</div>
                  <div className="proctor-feat"><span className="proctor-check">✓</span> Voice analysis</div>
                  <div className="proctor-feat"><span className="proctor-check">✓</span> Gaze tracking</div>
                  <div className="proctor-feat"><span className="proctor-check">✓</span> Keystroke ID</div>
                  <div className="proctor-feat"><span className="proctor-check">✓</span> Screen lock</div>
                  <div className="proctor-feat"><span className="proctor-check">✓</span> Identity match</div>
                </div>

                <div className="scan-visual">
                  <div className="scan-label">LIVE SCAN</div>
                  <div className="scan-circle">
                    <div className="scan-ring"></div>
                  </div>
                </div>
              </div>

              {/* Card 2 - Blockchain Certificates */}
              <div className="ai-card ai-card-light ai-card-2">
                <div className="ai-card-header">
                  <div className="features-badge">
                    <span className="badge-icon-orange">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span> Blockchain certificates
                  </div>
                </div>
                <h3 className="ai-card-title-sm">Cryptographically signed,<br />publicly verifiable.</h3>
                <div className="cert-card">
                  <div className="cert-trophy">🏆</div>
                  <div className="cert-body">
                    <div className="cert-label">CERTIFICATE OF MERIT</div>
                    <div className="cert-name">National Rank #847</div>
                    <div className="cert-id">Verified · TS-2026-4847F</div>
                  </div>
                </div>
              </div>

              {/* Card 3 - AI Insights */}
              <div className="ai-card ai-card-light ai-card-3">
                <div className="ai-card-header">
                  <div className="features-badge">
                    <span className="badge-icon-orange">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M21 16V8a2 2 0 00-1-1.73L13 2.27a2 2 0 00-2 0L4 6.27A2 2 0 003 8v8a2 2 0 001 1.73L11 21.73a2 2 0 002 0L20 17.73A2 2 0 0021 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span> AI Insights
                  </div>
                </div>
                <h3 className="ai-card-title-sm">Personalized weak-spot maps.</h3>
                <div className="insight-bars">
                  <div className="insight-bar-row">
                    <div className="insight-bar-label">Accuracy</div>
                    <div className="insight-bar-track"><div className="insight-bar-fill green" style={{ width: '94%' }}></div></div>
                    <div className="insight-bar-pct">94%</div>
                  </div>
                  <div className="insight-bar-row">
                    <div className="insight-bar-label">Speed</div>
                    <div className="insight-bar-track"><div className="insight-bar-fill orange" style={{ width: '82%' }}></div></div>
                    <div className="insight-bar-pct">82%</div>
                  </div>
                  <div className="insight-bar-row">
                    <div className="insight-bar-label">Consistency</div>
                    <div className="insight-bar-track"><div className="insight-bar-fill yellow" style={{ width: '76%' }}></div></div>
                    <div className="insight-bar-pct">76%</div>
                  </div>
                </div>
              </div>

              {/* Card 4 - Scholarship Vault */}
              <div className="ai-card ai-card-light ai-card-4">
                <div className="ai-card-header">
                  <div className="features-badge">
                    <span className="badge-icon-orange">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="currentColor" strokeWidth="2" /><path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                    </span> Scholarship vault
                  </div>
                </div>
                <h3 className="ai-card-title-sm">Your scholarship wallet.</h3>
                <p className="ai-card-desc-sm">Track earned, pending, and paid scholarships. Withdraw directly to bank or fee accounts.</p>
                <div className="wallet-card">
                  <div className="wallet-total-label">TOTAL EARNED</div>
                  <div className="wallet-total">₹75,000</div>
                  <div className="wallet-row">
                    <div className="wallet-item">
                      <div className="wallet-item-label">Paid</div>
                      <div className="wallet-item-val">₹50,000</div>
                    </div>
                    <div className="wallet-item pending-item">
                      <div className="wallet-item-label">Pending</div>
                      <div className="wallet-item-val">₹25,000</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Sponsors Section */}
        <section className="sponsors-section">
          <div className="sponsors-container">
            <h4 className="sponsors-label">SCHOLARSHIPS FUNDED BY</h4>
            <div className="sponsors-list">
              <span className="sponsor-name">TATA Trust</span>
              <span className="sponsor-name">Infosys Foundation</span>
              <span className="sponsor-name">Wipro Cares</span>
              <span className="sponsor-name">Reliance F.</span>
              <span className="sponsor-name">Adani CSR</span>
              <span className="sponsor-name">Mahindra Rise</span>
              <span className="sponsor-name">Bharti Foundation</span>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials-section">
          <div className="testimonials-container">
            <div className="features-header">
              <div className="features-badge testimonials-badge">
                <span className="badge-icon-orange">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span> Student stories
              </div>
              <h2 className="features-title">
                Real students. Verified<br />rankings.
              </h2>
            </div>

            <div className="testimonials-grid">

              {/* Card 1 */}
              <div className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar bg-orange">RS</div>
                  <div className="testimonial-author">
                    <div className="author-name">Riya Singh</div>
                    <div className="author-details">Class 11 &middot; Lucknow</div>
                  </div>
                </div>
                <p className="testimonial-quote">
                  "I went from being unknown in my district to being recognized nationally. The scholarship paid my entire JEE coaching."
                </p>
                <div className="testimonial-footer">
                  <div className="footer-stat">
                    <div className="stat-label">National Rank</div>
                    <div className="stat-val">AIR 12</div>
                  </div>
                  <div className="footer-stat text-right">
                    <div className="stat-label">Reward</div>
                    <div className="stat-val text-orange">₹1,00,000</div>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar bg-orange">AP</div>
                  <div className="testimonial-author">
                    <div className="author-name">Arjun Patel</div>
                    <div className="author-details">Class 12 &middot; Ahmedabad</div>
                  </div>
                </div>
                <p className="testimonial-quote">
                  "True Scholar gave me proof &mdash; a verified rank I could show to colleges. It changed how admissions saw me."
                </p>
                <div className="testimonial-footer">
                  <div className="footer-stat">
                    <div className="stat-label">National Rank</div>
                    <div className="stat-val">AIR 47</div>
                  </div>
                  <div className="footer-stat text-right">
                    <div className="stat-label">Reward</div>
                    <div className="stat-val text-orange">₹50,000</div>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar bg-orange">SI</div>
                  <div className="testimonial-author">
                    <div className="author-name">Sneha Iyer</div>
                    <div className="author-details">Class 10 &middot; Bangalore</div>
                  </div>
                </div>
                <p className="testimonial-quote">
                  "The AI proctoring made me trust the rank. I knew I beat everyone fair and square."
                </p>
                <div className="testimonial-footer">
                  <div className="footer-stat">
                    <div className="stat-label">National Rank</div>
                    <div className="stat-val">AIR 8</div>
                  </div>
                  <div className="footer-stat text-right">
                    <div className="stat-label">Reward</div>
                    <div className="stat-val text-orange">₹1,00,000</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="faq-section">
          <div className="faq-container">
            <div className="features-header faq-header">
              <div className="features-badge faq-badge">
                <span className="badge-icon-orange">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9.09009 9.00002C9.32511 8.33169 9.78915 7.76813 10.4 7.40915C11.0108 7.05018 11.7289 6.91896 12.4272 7.03873C13.1255 7.15851 13.7588 7.52154 14.2151 8.06355C14.6713 8.60555 14.9211 9.29154 14.9201 10C14.9201 12 11.9201 13 11.9201 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 17H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span> FAQ
              </div>
              <h2 className="features-title">
                Questions, answered.
              </h2>
            </div>

            <div className="faq-list">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className={`faq-item ${openFaq === idx ? 'open' : ''}`}
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  <div className="faq-question">
                    <span>{faq.q}</span>
                    <span className="faq-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                  <div className="faq-answer">
                    <div className="faq-answer-inner">
                      {faq.a}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-container">
            {/* Particles */}
            <div className="cta-particle cp1"></div>
            <div className="cta-particle cp2"></div>
            <div className="cta-particle cp3"></div>
            <div className="cta-particle cp4"></div>
            <div className="cta-particle cp5"></div>
            <div className="cta-particle cp6"></div>

            <div className="cta-badge">
              <span className="badge-icon-gold">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span> The next national assessment opens in 12 days
            </div>

            <h2 className="cta-title">
              <span className="text-white">Stop being unranked.</span><br />
              <span className="text-orange">Start being undeniable.</span>
            </h2>

            <p className="cta-subtitle">
              Join 284,000+ students competing for ₹14 Cr in merit-based scholarships.
            </p>

            <div className="cta-buttons">
              <button className="primary-btn pulse-glow">
                Register free <span className="arrow">→</span>
              </button>
              <button className="dark-secondary-btn">
                Talk to admissions
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default OlympicMetric;
