import { useNavigate } from "react-router-dom";

export default function Footer({className}) {
  const navigate = useNavigate();

  return (
    <footer className={className}>

      <div className="footer-inner">

        {/* BRAND */}
        <div className="footer-brand">
          <h3>MSN Nexus</h3>

          <p>
            AI-powered workspace system designed for adaptive digital workflows.
          </p>

          <div className="footer-location">
            Developed in Comacchio, Italy
          </div>

          <div className="footer-immagine-logo"> 
            <img src="/logo_msn.png" className="immagine-logo" />
          </div>
        </div>

        {/* NAV */}
        <div className="footer-nav">
          <button onClick={() => navigate("/tech")}>Tech</button>
          <button onClick={() => navigate("/demo")}>Demo</button>
          <button onClick={() => navigate("/investors")}>Investors</button>
        </div>

        {/* CTA */}
        <div className="footer-cta-block">

          <div className="cta-text">
            <h4>Early access program</h4>
            <p>
              Join the private access flow for investors and beta users.
            </p>
          </div>

          <button
            className="footer-cta"
            onClick={() => navigate("/form")}
          >
            Request Access →
          </button>

          <button
            className="footer-secondary"
            onClick={() => navigate("/pitchdeck")}
          >
            View Pitch Deck →
          </button>

        </div>

      </div>

      <div className="footer-bottom">
        © 2026 MSN Nexus — All systems operational
      </div>

    </footer>
  );
}