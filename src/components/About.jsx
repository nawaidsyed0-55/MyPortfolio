import styles from './About.module.css'

const highlights = [
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
        ),
        label: 'Problem Solver',
        desc: 'Structured analytical thinking applied to complex data and system challenges',
    },
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        ),
        label: 'Tech Explorer',
        desc: 'Continuously learning Oracle Fusion, AI/ML, and modern web technologies',
    },
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
            </svg>
        ),
        label: 'Team Player',
        desc: 'Collaborative mindset with strong communication and adaptability skills',
    },
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
            </svg>
        ),
        label: 'Fast Learner',
        desc: 'Rapid adoption of new tools and frameworks in fast-paced environments',
    },
]

const coreValues = [
    { label: 'Oracle SQL & PL/SQL', pct: 80 },
    { label: 'AI & Machine Learning', pct: 72 },
    { label: 'React JS', pct: 68 },
    { label: 'BI Publisher / OTBI', pct: 70 },
    { label: 'Data Analysis', pct: 75 },
]

export default function About() {
    return (
        <section id="about" className={styles.about}>
            <div className="container">
                <div className={styles.grid}>
                    {/* Left column */}
                    <div className={styles.left}>
                        <span className="section-label">About Me</span>
                        <h2 className={`section-title ${styles.title}`}>
                            Turning Data Into{' '}
                            <span className="gradient-text">Decisions</span>
                        </h2>
                        <p className={styles.bio}>
                            I&apos;m a detail-oriented Computer Science graduate specializing in{' '}
                            <strong>AI &amp; Machine Learning</strong> with a solid foundation in Oracle Fusion
                            technologies. I thrive at the intersection of data engineering and intelligent
                            automation—designing solutions that are both technically sound and business-impactful.
                        </p>
                        <p className={styles.bio}>
                            My journey spans academic AI research, hands-on internships in ML, and practical
                            exposure to Oracle tools like BI Publisher and OTBI. I hold a CGPA of 7.6 from SV
                            College of Engineering and actively pursue certifications to stay ahead in this rapidly
                            evolving landscape.
                        </p>

                        {/* Skill bars */}
                        <div className={styles.skillBars}>
                            <h3 className={styles.skillTitle}>Core Proficiency</h3>
                            {coreValues.map(({ label, pct }) => (
                                <div key={label} className={styles.skillBar}>
                                    <div className={styles.skillBarMeta}>
                                        <span>{label}</span>
                                        <span className={styles.skillPct}>{pct}%</span>
                                    </div>
                                    <div className={styles.barTrack}>
                                        <div
                                            className={styles.barFill}
                                            style={{ '--pct': `${pct}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right column */}
                    <div className={styles.right}>
                        {/* Profile card */}
                        <div className={styles.profileCard}>
                            <div className={styles.avatar}>
                                <span className={styles.avatarText}>SMN</span>
                            </div>
                            <div className={styles.profileInfo}>
                                <h3 className={styles.profileName}>Syed Mohammed Nawaid</h3>
                                <p className={styles.profileTitle}>Oracle Fusion Consultant · AI/ML Developer</p>
                                <div className={styles.profileMeta}>
                                    <span>
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                        Kadapa, India
                                    </span>
                                    <span>
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                            <polyline points="22,6 12,13 2,6" />
                                        </svg>
                                        nawidsyed0@gmail.com
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Highlight cards */}
                        <div className={styles.highlights}>
                            {highlights.map(({ icon, label, desc }) => (
                                <div key={label} className={`glass-card ${styles.highlight}`}>
                                    <div className={styles.highlightIcon}>{icon}</div>
                                    <div>
                                        <h4 className={styles.highlightLabel}>{label}</h4>
                                        <p className={styles.highlightDesc}>{desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
