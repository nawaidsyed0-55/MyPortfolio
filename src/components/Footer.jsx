import styles from './Footer.module.css'

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
]

const socials = [
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/nawaid-syed-435596258/',
        icon: (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
            </svg>
        ),
    },
    {
        label: 'GitHub',
        href: 'https://github.com/nawaidsyed0-55',
        icon: (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
            </svg>
        ),
    },
    {
        label: 'Email',
        href: 'mailto:nawidsyed0@gmail.com',
        icon: (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
            </svg>
        ),
    },
]

export default function Footer() {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
    const handleNavClick = (e, href) => {
        e.preventDefault()
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <footer className={styles.footer}>
            {/* Divider */}
            <div className={styles.divider} />

            <div className={`container ${styles.inner}`}>
                {/* Brand */}
                <div className={styles.brand}>
                    <div className={styles.logoMark}>SMN</div>
                    <div>
                        <h3 className={styles.name}>Syed Mohammed Nawaid</h3>
                        <p className={styles.title}>Oracle Fusion Consultant · AI/ML Developer</p>
                    </div>
                </div>

                {/* Nav Links */}
                <nav className={styles.nav} aria-label="Footer navigation">
                    {navLinks.map(({ label, href }) => (
                        <a
                            key={href}
                            href={href}
                            className={styles.navLink}
                            onClick={(e) => handleNavClick(e, href)}
                        >
                            {label}
                        </a>
                    ))}
                </nav>

                {/* Socials */}
                <div className={styles.socials}>
                    {socials.map(({ label, href, icon }) => (
                        <a
                            key={label}
                            href={href}
                            className={styles.socialLink}
                            aria-label={label}
                            target={href.startsWith('http') ? '_blank' : undefined}
                            rel="noopener noreferrer"
                        >
                            {icon}
                        </a>
                    ))}
                </div>
            </div>

            {/* Bottom bar */}
            <div className={styles.bottom}>
                <div className="container">
                    <div className={styles.bottomInner}>
                        <p className={styles.copy}>
                            © {new Date().getFullYear()} Syed Mohammed Nawaid. All rights reserved.
                        </p>
                        <button className={styles.scrollTop} onClick={scrollToTop} aria-label="Back to top">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <polyline points="18 15 12 9 6 15" />
                            </svg>
                            Back to top
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    )
}
