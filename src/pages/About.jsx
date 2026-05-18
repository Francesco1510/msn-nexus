export default function About() {
  return (
    <div className="page manifesto-page">

      {/* HERO MANIFESTO */}
      <section className="manifesto-hero">
        <h1>
          We are not building products.<br />
          We are redefining environments.
        </h1>

        <p>
          MSN Nexus nasce da una semplice idea:
          lo spazio di lavoro non dovrebbe essere statico,
          ma adattivo, intelligente e vivo.
        </p>
      </section>

      {/* PRINCIPLE */}
      <section className="manifesto-section">
        <h2>Principle</h2>

        <p>
          L’interazione tra essere umano e tecnologia è sempre stata passiva.
          Noi stiamo costruendo il primo sistema in cui l’ambiente risponde.
        </p>
      </section>

      {/* STATEMENT BLOCKS */}
      <section className="manifesto-grid">

        <div className="manifesto-card">
          <h3>01 — Environment</h3>
          <p>
            Lo spazio fisico diventa un sistema computazionale sensibile al comportamento umano.
          </p>
        </div>

        <div className="manifesto-card">
          <h3>02 — Intelligence</h3>
          <p>
            L’AI non assiste. Interpreta, anticipa e adatta il sistema in tempo reale.
          </p>
        </div>

        <div className="manifesto-card">
          <h3>03 — Adaptation</h3>
          <p>
            Ogni azione dell’utente modifica il comportamento dell’ambiente.
          </p>
        </div>

      </section>

      {/* CORE STATEMENT */}
      <section className="manifesto-core">
        <p>
          A system that reacts is not software.<br />
          It is infrastructure.
        </p>
      </section>

      {/* CREATORS */}
        <section className="manifesto-team">

            <h2>Creators</h2>

            <p className="team-subtitle">
                MSN Nexus è sviluppato da un piccolo team indipendente
                focalizzato su AI systems, interaction design e hardware integration.
            </p>

            <div className="team-grid">

                <div className="team-card">
                    <div className="avatar">MG</div>
                    <h3>Marcello Ghisoni</h3>
                    <p>Product & Vision</p>
                </div>

                <div className="team-card">
                    <div className="avatar">LB</div>
                    <h3>Lorenzo Buzzi</h3>
                    <p>Design & Interaction</p>
                </div>

                <div className="team-card">
                    <div className="avatar">FZ</div>
                    <h3>Francesco Zanni</h3>
                    <p>Engineering & Systems</p>
                </div>

            </div>

            <div className="team-image-wrapper">
                <img src="la_pistacchiosa.jpg" alt="MSN Nexus Team" />
            </div>

        </section>

      {/* FINAL MANIFESTO */}
      <section className="manifesto-final">
        <h2>
          We are building the first adaptive workspace system.
        </h2>

        <p>
          Not to improve productivity.<br />
          But to redefine presence.
        </p>
      </section>

    </div>
  );
}