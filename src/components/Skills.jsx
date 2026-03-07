import styles from './Skills.module.css'

const skillCategories = [
    {
        id: 'programming',
        label: 'Programming',
        color: 'blue',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        ),
        skills: ['Oracle SQL', 'PL/SQL', 'React JS', 'JavaScript', 'HTML5', 'CSS3'],
    },
    {
        id: 'ai-ml',
        label: 'AI & Machine Learning',
        color: 'purple',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
        ),
        skills: ['Supervised Learning', 'Unsupervised Learning', 'NLP', 'RNN', 'LSTM', 'Reinforcement Learning', 'Classification', 'Regression'],
    },
    {
        id: 'oracle',
        label: 'Oracle Tools',
        color: 'orange',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14" />
            </svg>
        ),
        skills: ['BI Publisher', 'OTBI Analysis', 'OTBI Dashboards', 'Table & Views', 'Joins', 'Subqueries', 'Oracle Fusion'],
    },
    {
        id: 'tools',
        label: 'Developer Tools',
        color: 'green',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
            </svg>
        ),
        skills: ['Git', 'VS Code', 'Jupyter Notebook', 'React Dev Tools', 'npm', 'REST APIs'],
    },
]

const colorMap = {
    blue: {
        bg: 'rgba(99,179,237,0.08)',
        border: 'rgba(99,179,237,0.2)',
        icon: 'rgba(99,179,237,0.12)',
        text: '#63b3ed',
        tag: 'rgba(99,179,237,0.1)',
        tagBorder: 'rgba(99,179,237,0.25)',
        tagText: '#a8d5f5',
    },
    purple: {
        bg: 'rgba(159,122,234,0.07)',
        border: 'rgba(159,122,234,0.2)',
        icon: 'rgba(159,122,234,0.12)',
        text: '#9f7aea',
        tag: 'rgba(159,122,234,0.1)',
        tagBorder: 'rgba(159,122,234,0.25)',
        tagText: '#c4b0f7',
    },
    orange: {
        bg: 'rgba(246,173,85,0.07)',
        border: 'rgba(246,173,85,0.2)',
        icon: 'rgba(246,173,85,0.12)',
        text: '#f6ad55',
        tag: 'rgba(246,173,85,0.1)',
        tagBorder: 'rgba(246,173,85,0.25)',
        tagText: '#fad09a',
    },
    green: {
        bg: 'rgba(104,211,145,0.07)',
        border: 'rgba(104,211,145,0.2)',
        icon: 'rgba(104,211,145,0.12)',
        text: '#68d391',
        tag: 'rgba(104,211,145,0.1)',
        tagBorder: 'rgba(104,211,145,0.25)',
        tagText: '#9ee8bc',
    },
}

export default function Skills() {
    return (
        <section id="skills" className={styles.skills}>
            <div className="container">
                <div className={styles.header}>
                    <span className="section-label">Expertise</span>
                    <h2 className="section-title">
                        Skills &amp; <span className="gradient-text">Technologies</span>
                    </h2>
                    <p className="section-subtitle">
                        A curated set of technical capabilities across Oracle, AI/ML, and modern web development.
                    </p>
                </div>

                <div className={styles.grid}>
                    {skillCategories.map(({ id, label, color, icon, skills }) => {
                        const c = colorMap[color]
                        return (
                            <div
                                key={id}
                                className={styles.card}
                                style={{
                                    background: c.bg,
                                    borderColor: c.border,
                                }}
                            >
                                <div className={styles.cardHeader}>
                                    <div className={styles.cardIcon} style={{ background: c.icon, color: c.text }}>
                                        {icon}
                                    </div>
                                    <h3 className={styles.cardLabel} style={{ color: c.text }}>{label}</h3>
                                </div>
                                <div className={styles.tags}>
                                    {skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className={styles.tag}
                                            style={{
                                                background: c.tag,
                                                borderColor: c.tagBorder,
                                                color: c.tagText,
                                            }}
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
