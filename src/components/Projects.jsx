import styles from './Projects.module.css'

const projects = [
    {
        id: 1,
        number: '01',
        title: 'NLP-Based Legal & Financial Document Summarization',
        description:
            'Developed an AI-powered summarization engine that processes complex legal and financial documents to generate accurate, contextual summaries — drastically reducing manual review time.',
        role: 'AI/ML Developer',
        technologies: ['NLP', 'RNN', 'LSTM', 'Reinforcement Learning', 'Python', 'TensorFlow'],
        achievements: [
            'Reduced document review time by 40%',
            'Applied contextual summarization using RNN + LSTM',
            'Integrated Reinforcement Learning for adaptive summarization',
            'Handled domain-specific vocabulary in legal & financial text',
        ],
        outcome: '40% faster document review with high summarization accuracy in specialized domains.',
        color: 'blue',
    },
]

const colorMap = {
    blue: {
        accent: '#63b3ed',
        glow: 'rgba(99,179,237,0.12)',
        border: 'rgba(99,179,237,0.2)',
        number: 'rgba(99,179,237,0.1)',
        tag: 'rgba(99,179,237,0.1)',
        tagBorder: 'rgba(99,179,237,0.25)',
        tagText: '#a8d5f5',
    },
}

export default function Projects() {
    return (
        <section id="projects" className={styles.projects}>
            <div className="container">
                <div className={styles.header}>
                    <span className="section-label">Work</span>
                    <h2 className="section-title">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="section-subtitle">
                        Real-world applications of AI &amp; ML concepts, built with a focus on measurable business impact.
                    </p>
                </div>

                <div className={styles.list}>
                    {projects.map(({ id, number, title, description, role, technologies, achievements, outcome, color }) => {
                        const c = colorMap[color]
                        return (
                            <div key={id} className={styles.card} style={{ borderColor: c.border }}>
                                {/* Number */}
                                <div className={styles.cardNumber} style={{ color: c.accent, background: c.number }}>
                                    {number}
                                </div>

                                <div className={styles.cardBody}>
                                    {/* Header */}
                                    <div className={styles.cardHead}>
                                        <h3 className={styles.cardTitle}>{title}</h3>
                                        <span className={styles.roleTag} style={{ color: c.accent, background: c.glow, borderColor: c.border }}>
                                            {role}
                                        </span>
                                    </div>

                                    {/* Description */}
                                    <p className={styles.cardDesc}>{description}</p>

                                    {/* Technologies */}
                                    <div className={styles.techRow}>
                                        {technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className={styles.tech}
                                                style={{ background: c.tag, borderColor: c.tagBorder, color: c.tagText }}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className={styles.details}>
                                        {/* Achievements */}
                                        <div className={styles.achievements}>
                                            <h4 className={styles.detailsTitle}>Key Achievements</h4>
                                            <ul className={styles.achievementList}>
                                                {achievements.map((ach) => (
                                                    <li key={ach} className={styles.achievementItem}>
                                                        <span className={styles.achieveDot} style={{ background: c.accent }} />
                                                        {ach}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Outcome */}
                                        <div className={styles.outcome} style={{ background: c.glow, borderColor: c.border }}>
                                            <h4 className={styles.detailsTitle}>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                                    <polyline points="16 7 22 7 22 13" />
                                                </svg>
                                                Impact &amp; Outcome
                                            </h4>
                                            <p className={styles.outcomeText}>{outcome}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}

                    {/* Coming soon card */}
                    <div className={styles.comingSoon}>
                        <div className={styles.comingSoonInner}>
                            <div className={styles.comingSoonIcon}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="8" x2="12" y2="12" />
                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                </svg>
                            </div>
                            <h3 className={styles.comingSoonTitle}>More Projects Coming Soon</h3>
                            <p className={styles.comingSoonText}>
                                Currently working on Oracle Fusion integration projects and advanced ML pipelines.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
