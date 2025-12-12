export default function Contact() {
    return (
        <section className="section" id="contact" style={{ background: '#0f0f0f' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h2 style={{
                    fontSize: 'clamp(2rem, 5vw, 3rem)',
                    marginBottom: '1.5rem'
                }}>
                    Let's Work Together
                </h2>
                <p style={{
                    fontSize: '1.2rem',
                    color: '#a1a1aa',
                    marginBottom: '3rem',
                    maxWidth: '600px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    Have a project in mind? I'd love to hear about it. Send me a message and let's create something specific.
                </p>

                <a href="mailto:hello@example.com" style={{
                    display: 'inline-block',
                    padding: '1rem 3rem',
                    background: 'linear-gradient(to right, var(--primary), var(--secondary))',
                    color: 'white',
                    fontWeight: 600,
                    borderRadius: '9999px',
                    fontSize: '1.2rem',
                    boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.5)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}>
                    Say Hello
                </a>
            </div>
        </section>
    );
}
