import styles from './Experience.module.css'

const experiences = [
    {
        id: 1,
        role: 'AI & Machine Learning Intern',
        company: 'ExcelR Edtech Pvt Ltd',
        type: 'Internship · Remote',
        duration: 'Dec 2024 – Apr 2025',
        durationShort: '5 months',
        color: 'blue',
        icon: '🤖',
        highlights: [
            'Completed intensive 8-week AI & ML program with hands-on projects',
            'Applied practical case-based problem-solving on real-world ML datasets',
            'Implemented supervised and unsupervised learning models from scratch',
            'Strengthened ML fundamentals including NLP, RNN, LSTM, and RL',
        ],
    },
]

const education = [
    {
        id: 1,
        degree: 'B.Tech – Computer Science (AI & ML)',
        institution: 'SV College of Engineering, Kadapa',
        duration: '2021 – 2025',
        cgpa: '7.6',
        icon: '🎓',
    },
]

const certifications = [
    {
        id: 1,
        name: 'Artificial Intelligence for Investments',
        issuer: 'NPTEL',
        year: '2024',
        icon: '📜',
        color: 'purple',
    },
    {
        id: 2,
        name: 'AI & ML Internship',
        issuer: 'ExcelR Edtech',
        year: '2024',
        icon: '🏆',
        color: 'blue',
    },
    {
        id: 3,
        name: 'React JS Internship',
        issuer: 'ExcelR Edtech',
        year: '2024–2025',
        icon: '⚛️',
        color: 'green',
    },
]

const colorAccent = {
    blue: '#63b3ed',
    purple: '#9f7aea',
    green: '#68d391',
}

export default function Experience() {
    return (
        <section id="experience" className={styles.experience}>
            <div className="container">
                <div className={styles.header}>
                    <span className="section-label">Journey</span>
                    <h2 className="section-title">
                        Experience &amp; <span className="gradient-text">Education</span>
                    </h2>
                    <p className="section-subtitle">
                        My professional journey through hands-on internships, academic excellence, and certified learning.
                    </p>
                </div>

                <div className={styles.grid}>
                    {/* Left: Work Experience & Education */}
                    <div className={styles.left}>
                        <h3 className={styles.columnTitle}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="2" y="7" width="20" height="14" rx="2" />
                                <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
                            </svg>
                            Work Experience
                        </h3>

                        {/* Timeline */}
                        <div className={styles.timeline}>
                            {experiences.map(({ id, role, company, type, duration, durationShort, icon, highlights }) => (
                                <div key={id} className={styles.timelineItem}>
                                    <div className={styles.timelineDot}>
                                        <span>{icon}</span>
                                    </div>
                                    <div className={styles.timelineContent}>
                                        <div className={styles.itemHeader}>
                                            <div>
                                                <h4 className={styles.itemRole}>{role}</h4>
                                                <p className={styles.itemCompany}>{company}</p>
                                            </div>
                                            <div className={styles.itemMeta}>
                                                <span className={styles.itemBadge}>{type}</span>
                                                <span className={styles.itemDuration}>{duration}</span>
                                                <span className={styles.itemLen}>{durationShort}</span>
                                            </div>
                                        </div>
                                        <ul className={styles.itemList}>
                                            {highlights.map((h) => (
                                                <li key={h} className={styles.itemListItem}>
                                                    <span className={styles.itemBullet} />
                                                    {h}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Education */}
                        <h3 className={`${styles.columnTitle} ${styles.columnTitleSpaced}`}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                                <path d="M6 12v5c3 3 9 3 12 0v-5" />
                            </svg>
                            Education
                        </h3>

                        {education.map(({ id, degree, institution, duration, cgpa, icon }) => (
                            <div key={id} className={styles.eduCard}>
                                <div className={styles.eduIcon}>{icon}</div>
                                <div className={styles.eduBody}>
                                    <h4 className={styles.eduDegree}>{degree}</h4>
                                    <p className={styles.eduInst}>{institution}</p>
                                    <div className={styles.eduMeta}>
                                        <span className={styles.eduDuration}>{duration}</span>
                                        <span className={styles.eduCgpa}>
                                            CGPA: <strong>{cgpa}</strong>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right: Certifications */}
                    <div className={styles.right}>
                        <h3 className={styles.columnTitle}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="8" r="6" />
                                <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                            </svg>
                            Certifications
                        </h3>

                        <div className={styles.certList}>
                            {certifications.map(({ id, name, issuer, year, icon, color }) => (
                                <div key={id} className={styles.certCard}>
                                    <div
                                        className={styles.certIcon}
                                        style={{ background: `rgba(${color === 'blue' ? '99,179,237' : color === 'purple' ? '159,122,234' : '104,211,145'},0.12)` }}
                                    >
                                        <span style={{ fontSize: '1.25rem' }}>{icon}</span>
                                    </div>
                                    <div className={styles.certBody}>
                                        <h4 className={styles.certName}>{name}</h4>
                                        <p className={styles.certIssuer}>{issuer} · {year}</p>
                                    </div>
                                    <div
                                        className={styles.certBadge}
                                        style={{ color: colorAccent[color], borderColor: `${colorAccent[color]}40`, background: `${colorAccent[color]}12` }}
                                    >
                                        Certified
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Achievements */}
                        <h3 className={`${styles.columnTitle} ${styles.columnTitleSpaced}`}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                            Achievements
                        </h3>

                        <div className={styles.achieveList}>
                            {[
                                'Built dynamic responsive web apps using React JS',
                                'Applied AI concepts in structured academic & internship projects',
                                'Demonstrated adaptability in emerging Oracle Fusion technologies',
                                'Reduced document review time by 40% through NLP summarization',
                            ].map((item) => (
                                <div key={item} className={styles.achieveItem}>
                                    <span className={styles.achieveCheckmark}>
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    </span>
                                    <p className={styles.achieveText}>{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
