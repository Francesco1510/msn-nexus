import { useEffect, useRef, useState } from "react";

export default function Tech() {
  const videoRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );

    if (videoRef.current) observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page tech-page">

      {/* HERO */}
      <section className="tech-hero">
        <h1>
          An adaptive workspace system<br />
          powered by intelligence
        </h1>

        <p>
          MSN Nexus non è una collezione di dispositivi.
          È un sistema unico che collega postura, interazione e AI in tempo reale.
        </p>
      </section>

      {/* SYSTEM OVERVIEW */}
      <section className="tech-section system-overview">
        <h2>System Overview</h2>

        <p>
          Hardware e software non sono separati. Ogni componente è un nodo
          dello stesso sistema adattivo.
        </p>

        <div className="tech-grid">
          <div className="card">
            <h3>Input Layer</h3>
            <p>Sensori di postura, pressione e interazione.</p>
          </div>

          <div className="card">
            <h3>AI Processing</h3>
            <p>Analisi comportamentale in tempo reale.</p>
          </div>

          <div className="card">
            <h3>Adaptive Output</h3>
            <p>Risposta dinamica di desk e chair.</p>
          </div>
        </div>

        <div className="system-diagram">
          <div className="node">Input</div>
          <div className="arrow">→</div>
          <div className="node">AI Engine</div>
          <div className="arrow">→</div>
          <div className="node">Output</div>
        </div>
      </section>

      {/* SYSTEM BEHAVIOR */}
      <section className="tech-section system-behavior">
        <h2>System Behavior</h2>

        <p className="behavior-subtitle">
          The system reacts continuously to human behavior in real time.
        </p>

        <div className="behavior-flow">

          <div className="behavior-step left">
            <div>
              <h4>Posture Tracking</h4>
              <p>Detects micro-movements and seating posture changes.</p>
            </div>
          </div>

          <div className="flow-arrow">↓</div>

          <div className="behavior-step right">
            <div>
              <h4>Context Analysis</h4>
              <p>AI interprets workload, attention and interaction patterns.</p>
            </div>
          </div>

          <div className="flow-arrow">↓</div>

          <div className="behavior-step left">
            <div>
              <h4>Adaptive Response</h4>
              <p>Desk and chair adjust in real time to optimize performance.</p>
            </div>
          </div>

        </div>
      </section>

      {/* VIDEO */}
      <section className="tech-visual">
        <div className="video-label">
          <h2>Real-time adaptive system simulation.</h2>
        </div><br></br>

      {/* INSIGHT */}
          <section className="tech-insight">
            <p>
              The environment is no longer static. It becomes reactive,
              continuously adapting to human behavior.
            </p>
          </section>

        <video
          ref={videoRef}
          className={`tech-video ${visible ? "show" : ""}`}
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/video_tech.mp4" type="video/mp4" />
        </video>
      </section>

      

    </div>
  );
}