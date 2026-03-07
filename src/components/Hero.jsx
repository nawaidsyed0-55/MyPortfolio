import { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

export default function Hero() {
    const canvasRef = useRef(null)

    // Animated particle canvas
    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')

        const resize = () => {
            canvas.width = canvas.offsetWidth
            canvas.height = canvas.offsetHeight
        }
        resize()
        window.addEventListener('resize', resize)

        const particles = []
        const count = 60

        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                size: Math.random() * 1.5 + 0.5,
                alpha: Math.random() * 0.4 + 0.1,
                color: Math.random() > 0.6 ? '99, 179, 237' : '159, 122, 234',
            })
        }

        let animId
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            particles.forEach((p) => {
                p.x += p.vx
                p.y += p.vy

                if (p.x < 0) p.x = canvas.width
                if (p.x > canvas.width) p.x = 0
                if (p.y < 0) p.y = canvas.height
                if (p.y > canvas.height) p.y = 0

                ctx.beginPath()
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`
                ctx.fill()
            })

            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x
                    const dy = particles[i].y - particles[j].y
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    if (dist < 120) {
                        ctx.beginPath()
                        ctx.moveTo(particles[i].x, particles[i].y)
                        ctx.lineTo(particles[j].x, particles[j].y)
                        ctx.strokeStyle = `rgba(99, 179, 237, ${0.06 * (1 - dist / 120)})`
                        ctx.lineWidth = 0.5
                        ctx.stroke()
                    }
                }
            }

            animId = requestAnimationFrame(animate)
        }

        animate()
        return () => {
            cancelAnimationFrame(animId)
            window.removeEventListener('resize', resize)
        }
    }, [])

    const handleDownload = () => {
        // Google Drive direct download link
        const fileId = '1c5SMB6DOgivjbedgBXgI6jj1s0DSHmgU'
        const url = `https://drive.google.com/uc?export=download&id=${fileId}`
        const a = document.createElement('a')
        a.href = url
        a.download = 'Nawaid_Syed_Resume.pdf'
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
    }

    const handleContact = (e) => {
        e.preventDefault()
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section id="hero" className={styles.hero}>
            {/* Animated canvas background */}
            <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

            {/* Gradient orbs */}
            <div className={styles.orb1} aria-hidden="true" />
            <div className={styles.orb2} aria-hidden="true" />
            <div className={styles.orb3} aria-hidden="true" />

            <div className={`container ${styles.content}`}>
                {/* Badge */}
                <div className={styles.badge}>
                    <span className={styles.badgeDot} />
                    Available for Opportunities
                </div>

                {/* Headline */}
                <h1 className={styles.heading}>
                    <span className={styles.greeting}>Hi, I&apos;m</span>
                    <span className={`gradient-text ${styles.name}`}>
                        Syed Mohammed Nawaid
                    </span>
                </h1>

                {/* Title */}
                <div className={styles.titleRow}>
                    <span className={styles.titleLine} />
                    <p className={styles.title}>Oracle Fusion Technical Consultant</p>
                    <span className={styles.titleLine} />
                </div>

                {/* Summary */}
                <p className={styles.summary}>
                    Detail-oriented B.Tech graduate specializing in Oracle SQL, PL/SQL &amp; AI/ML.
                    Passionate about building scalable data solutions, operational excellence,
                    and continuous learning in emerging technologies.
                </p>

                {/* Stats row */}
                <div className={styles.stats}>
                    <div className={styles.stat}>
                        <span className={styles.statNum}>7.6</span>
                        <span className={styles.statLabel}>CGPA</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                        <span className={styles.statNum}>3+</span>
                        <span className={styles.statLabel}>Certifications</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                        <span className={styles.statNum}>40%</span>
                        <span className={styles.statLabel}>Review Time Saved</span>
                    </div>
                </div>

                {/* CTA Buttons */}
                <div className={styles.ctas}>
                    <button onClick={handleDownload} className={`btn btn-primary ${styles.btnHero}`}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        Download Resume
                    </button>
                    <a href="#contact" onClick={handleContact} className={`btn btn-secondary ${styles.btnHero}`}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                        </svg>
                        Contact Me
                    </a>
                </div>

                {/* Tech pills */}
                <div className={styles.techRow}>
                    {['Oracle SQL', 'PL/SQL', 'React JS', 'AI & ML', 'BI Publisher', 'OTBI'].map((tech) => (
                        <span key={tech} className={styles.techPill}>{tech}</span>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className={styles.scrollIndicator} aria-hidden="true">
                <span className={styles.scrollLine} />
                <span className={styles.scrollText}>Scroll</span>
            </div>
        </section>
    )
}
