import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('')

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id)
                    }
                })
            },
            { rootMargin: '-40% 0px -55% 0px' }
        )

        navLinks.forEach(({ href }) => {
            const el = document.querySelector(href)
            if (el) observer.observe(el)
        })

        return () => observer.disconnect()
    }, [])

    const handleNavClick = (e, href) => {
        e.preventDefault()
        setMenuOpen(false)
        const target = document.querySelector(href)
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.inner}`}>
                {/* Logo */}
                <a href="#hero" className={styles.logo} onClick={(e) => handleNavClick(e, '#hero')}>
                    <span className={styles.logoMark}>SMN</span>
                    <span className={styles.logoText}>Nawaid</span>
                </a>

                {/* Desktop Nav */}
                <nav className={styles.nav} aria-label="Main navigation">
                    {navLinks.map(({ label, href }) => (
                        <a
                            key={href}
                            href={href}
                            className={`${styles.navLink} ${activeSection === href.slice(1) ? styles.active : ''}`}
                            onClick={(e) => handleNavClick(e, href)}
                        >
                            {label}
                        </a>
                    ))}
                </nav>

                {/* CTA */}
                <a
                    href="#contact"
                    className={`btn btn-primary ${styles.ctaBtn}`}
                    onClick={(e) => handleNavClick(e, '#contact')}
                >
                    Hire Me
                </a>

                {/* Mobile Hamburger */}
                <button
                    className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}>
                {navLinks.map(({ label, href }) => (
                    <a
                        key={href}
                        href={href}
                        className={styles.mobileLink}
                        onClick={(e) => handleNavClick(e, href)}
                    >
                        {label}
                    </a>
                ))}
                <a
                    href="#contact"
                    className={`btn btn-primary ${styles.mobileCta}`}
                    onClick={(e) => handleNavClick(e, '#contact')}
                >
                    Hire Me
                </a>
            </div>
        </header>
    )
}
