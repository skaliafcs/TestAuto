"use client";

export default function Skills() {
    const skills = [
        { name: "Next.js", level: "Expert" },
        { name: "React", level: "Expert" },
        { name: "TypeScript", level: "Advanced" },
        { name: "Node.js", level: "Advanced" },
        { name: "Design Systems", level: "Intermediate" },
        { name: "Three.js", level: "Intermediate" },
    ];

    return (
        <section className="section" id="skills">
            <div className="container">
                <h2 style={{
                    fontSize: 'clamp(2rem, 5vw, 3rem)',
                    marginBottom: '3rem',
                    textAlign: 'center'
                }}>
                    Skills & Expertise
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '2rem',
                    padding: '1rem'
                }}>
                    {skills.map((skill) => (
                        <div key={skill.name} className="skill-card" style={{
                            background: 'var(--card-bg)',
                            border: '1px solid var(--border)',
                            padding: '2rem',
                            borderRadius: '1rem',
                            transition: 'transform 0.3s ease, background 0.3s ease',
                            cursor: 'default'
                        }}>
                            <h3 style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>{skill.name}</h3>
                            <p style={{ color: '#a1a1aa' }}>{skill.level}</p>
                        </div>
                    ))}
                </div>
            </div>
            <style jsx>{`
        .skill-card:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.1);
        }
      `}</style>
        </section>
    );
}
