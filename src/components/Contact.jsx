import { useState } from 'react'
import styles from './Contact.module.css'

// ─────────────────────────────────────────────────
// Web3Forms — https://web3forms.com
//   Access key linked to nawidsyed0@gmail.com
// ─────────────────────────────────────────────────
const WEB3FORMS_ACCESS_KEY = '8b417f2c-6a8b-472d-99fc-bacd1fd210d0'

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
    const [status, setStatus] = useState(null) // null | 'sending' | 'sent' | 'error'

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('sending')
        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    name: form.name,
                    email: form.email,
                    subject: form.subject,
                    message: form.message,
                    from_name: 'Nawaid Portfolio — Contact Form',
                }),
            })
            const data = await response.json()
            if (data.success) {
                setStatus('sent')
                setForm({ name: '', email: '', subject: '', message: '' })
            } else {
                console.error('Web3Forms error:', data)
                setStatus('error')
            }
        } catch (err) {
            console.error('Network error:', err)
            setStatus('error')
        }
    }

    const contactLinks = [
        {
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                </svg>
            ),
            label: 'Email',
            value: 'nawidsyed0@gmail.com',
            href: 'mailto:nawidsyed0@gmail.com',
            color: '#63b3ed',
        },
        {
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 .9h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
            ),
            label: 'Phone',
            value: '+91 9603076558',
            href: 'tel:+919603076558',
            color: '#68d391',
        },
        {
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                </svg>
            ),
            label: 'LinkedIn',
            value: 'nawaid-syed-435596258',
            href: 'https://www.linkedin.com/in/nawaid-syed-435596258/',
            color: '#9f7aea',
        },
        {
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
                </svg>
            ),
            label: 'GitHub',
            value: 'nawaidsyed0-55',
            href: 'https://github.com/nawaidsyed0-55',
            color: '#f6ad55',
        },
    ]

    return (
        <section id="contact" className={styles.contact}>
            <div className="container">
                <div className={styles.header}>
                    <span className="section-label">Get In Touch</span>
                    <h2 className="section-title">
                        Let&apos;s <span className="gradient-text">Work Together</span>
                    </h2>
                    <p className="section-subtitle">
                        Open to Oracle Fusion roles, AI/ML opportunities, and React projects.
                        I&apos;d love to hear from you!
                    </p>
                </div>

                <div className={styles.grid}>
                    {/* Left: Contact Links */}
                    <div className={styles.left}>
                        <div className={styles.contactLinks}>
                            {contactLinks.map(({ icon, label, value, href, color }) => (
                                <a
                                    key={label}
                                    href={href}
                                    className={styles.contactLink}
                                    style={{ '--link-color': color }}
                                    target={href.startsWith('http') ? '_blank' : undefined}
                                    rel="noopener noreferrer"
                                >
                                    <div className={styles.linkIcon} style={{ color, background: `${color}18` }}>
                                        {icon}
                                    </div>
                                    <div className={styles.linkBody}>
                                        <span className={styles.linkLabel}>{label}</span>
                                        <span className={styles.linkValue}>{value}</span>
                                    </div>
                                    <svg className={styles.linkArrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M7 17L17 7M17 7H7M17 7v10" />
                                    </svg>
                                </a>
                            ))}
                        </div>

                        {/* Availability card */}
                        <div className={styles.availability}>
                            <div className={styles.availDot} />
                            <div>
                                <h4 className={styles.availTitle}>Available for Opportunities</h4>
                                <p className={styles.availText}>
                                    Currently seeking Oracle Fusion Consultant roles or AI/ML positions in India or remote.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <div className={styles.formWrapper}>
                        {status === 'sent' ? (
                            <div className={styles.successMessage}>
                                <div className={styles.successIcon}>
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="9 12 11 14 15 10" />
                                    </svg>
                                </div>
                                <h3>Message Sent!</h3>
                                <p>Thank you for reaching out. I&apos;ll get back to you within 24 hours.</p>
                                <button className="btn btn-secondary" onClick={() => setStatus(null)}>
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <form className={styles.form} onSubmit={handleSubmit}>
                                <h3 className={styles.formTitle}>Send a Message</h3>

                                {status === 'error' && (
                                    <div style={{
                                        background: 'rgba(252,129,129,0.12)',
                                        border: '1px solid rgba(252,129,129,0.35)',
                                        borderRadius: '8px',
                                        padding: '10px 14px',
                                        marginBottom: '16px',
                                        color: '#fc8181',
                                        fontSize: '0.875rem'
                                    }}>
                                        ⚠️ Failed to send. Please email me directly at nawidsyed0@gmail.com
                                    </div>
                                )}

                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label} htmlFor="name">Your Name</label>
                                        <input
                                            id="name"
                                            type="text"
                                            name="name"
                                            className={styles.input}
                                            placeholder="John Doe"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label} htmlFor="email">Email Address</label>
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            className={styles.input}
                                            placeholder="john@company.com"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label} htmlFor="subject">Subject</label>
                                    <input
                                        id="subject"
                                        type="text"
                                        name="subject"
                                        className={styles.input}
                                        placeholder="Oracle Fusion Opportunity / Collaboration"
                                        value={form.subject}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label} htmlFor="message">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        className={`${styles.input} ${styles.textarea}`}
                                        placeholder="Share details about the opportunity or how I can help..."
                                        rows={5}
                                        value={form.message}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className={`btn btn-primary ${styles.submitBtn}`}
                                    disabled={status === 'sending'}
                                >
                                    {status === 'sending' ? (
                                        <>
                                            <span className={styles.spinner} />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                <line x1="22" y1="2" x2="11" y2="13" />
                                                <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                            </svg>
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
