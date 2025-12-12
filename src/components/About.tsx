export default function About() {
    return (
        <section className="section" id="about" style={{ background: '#0f0f0f' }}>
            <div className="container">
                <h2 style={{
                    fontSize: 'clamp(2rem, 5vw, 3rem)',
                    marginBottom: '2rem',
                    textAlign: 'center'
                }}>
                    About Me
                </h2>
                <div style={{
                    maxWidth: '800px',
                    margin: '0 auto',
                    lineHeight: 1.8,
                    fontSize: '1.2rem',
                    color: '#d4d4d8'
                }}>
                    <p style={{ marginBottom: '1.5rem' }}>
                        I am a passionate developer with a keen eye for design. I specialize in building performant,
                        accessible, and beautiful web applications. My journey started with a curiosity for how things work on the internet,
                        and it has evolved into a career of crafting digital solutions.
                    </p>
                    <p>
                        When I'm not coding, I'm exploring new technologies, contributing to open source, or enjoying a good cup of coffee.
                    </p>
                </div>
            </div>
        </section>
    );
}
