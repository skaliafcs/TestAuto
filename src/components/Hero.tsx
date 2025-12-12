"use client";

import Link from 'next/link';

export default function Hero() {
    return (
        <section className="section" id="hero">
            <div className="container" style={{ textAlign: 'center' }}>
                <h1 style={{
                    fontSize: 'clamp(3rem, 8vw, 6rem)',
                    fontWeight: 800,
                    lineHeight: 1.1,
                    marginBottom: '1rem',
                    opacity: 0,
                    animation: 'fadeInUp 0.8s ease forwards'
                }}>
                    Hello, I'm <span className="gradient-text">Alex Doe</span>.
                </h1>
                <p style={{
                    fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
                    color: '#a1a1aa',
                    marginBottom: '2.5rem',
                    maxWidth: '600px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    opacity: 0,
                    animation: 'fadeInUp 0.8s ease 0.2s forwards'
                }}>
                    I build premium digital experiences.
                </p>
                <div style={{
                    opacity: 0,
                    animation: 'fadeInUp 0.8s ease 0.4s forwards'
                }}>
                    <Link href="#contact" style={{
                        display: 'inline-block',
                        padding: '1rem 2.5rem',
                        background: 'var(--foreground)',
                        color: 'var(--background)',
                        fontWeight: 600,
                        borderRadius: '9999px',
                        fontSize: '1.1rem',
                        transition: 'transform 0.2s ease',
                        cursor: 'pointer'
                    }}>
                        Get in Touch
                    </Link>
                </div>
            </div>

            <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </section>
    );
}
