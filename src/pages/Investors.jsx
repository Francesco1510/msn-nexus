import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* ---------------- LIVE COUNTERS ---------------- */

function useLiveNumber(base, variance = 5, speed = 1200) {
  const [value, setValue] = useState(base);

  useEffect(() => {
    const interval = setInterval(() => {
      const change = Math.random() * variance;
      const direction = Math.random() > 0.5 ? 1 : -1;
      setValue((v) => Math.max(0, v + direction * change));
    }, speed);

    return () => clearInterval(interval);
  }, [base, variance, speed]);

  return value.toFixed(1);
}

/* ---------------- SPARKLINE ---------------- */

function useSparkData(initial = [12, 18, 15, 22, 30, 25, 35], min = 10, max = 50, speed = 1400) {
  const [data, setData] = useState(initial);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const next = [...prev.slice(1)];
        next.push(Math.random() * (max - min) + min);
        return next;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [min, max, speed]);

  return data;
}

function Sparkline({ data }) {
  const max = Math.max(...data);
  const min = Math.min(...data);

  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 100 - ((v - min) / (max - min || 1)) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 100 100" className="sparkline">
      <polyline
        points={points}
        fill="none"
        stroke="#3b82f6"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ---------------- MAIN PAGE ---------------- */

export default function Investors() {
  const market = useLiveNumber(40, 0.4);
  const users = useLiveNumber(1200, 12);
  const growth = useLiveNumber(12, 0.3);
  const spark1 = useSparkData([12, 18, 15, 22, 30, 25, 35], 10, 60);
  const spark2 = useSparkData([5, 10, 8, 12, 18, 20, 28], 5, 40);
  const spark3 = useSparkData([20, 25, 22, 30, 35, 40, 50], 15, 70);

  return (
    <div className="page-investors">

      {/* HERO */}
      <section className="section">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Investor Vision
        </motion.h1>

        <motion.p>
          MSN Nexus Desk si posiziona nel futuro dello smart workspace:
          un ecosistema hardware + AI per produttività avanzata.
        </motion.p>
      </section>

      {/* METRICS */}
      <div className="grid grid-metrics">

        <div className="card metric">
          <div className="status">
            <span className="dot"></span>
            Live Market
          </div>

          <h2 className="metric-value">€{market}B</h2>

          <p className="metric-desc">
            Global smart workspace & productivity sector size
          </p>

          <Sparkline data={spark1} />
        </div>

        <div className="card metric">
          <div className="status">
            <span className="dot"></span>
            Active Users
          </div>

          <h2 className="metric-value">{Math.floor(users)}+</h2>

          <p className="metric-desc">
            Simulated early adopters & validation signals
          </p>

          <Sparkline data={spark2} />
        </div>

        <div className="card metric">
          <div className="status">
            <span className="dot"></span>
            Growth Rate
          </div>

          <h2 className="metric-value">{growth}%</h2>

          <p className="metric-desc">
            Projected annual expansion of AI workspace market
          </p>

          <Sparkline data={spark3} />
        </div>

      </div>

      {/* GROWTH GRAPH */}
      <section className="section">

        <h2>Market Growth</h2>

        <motion.div
          className="card"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >

          <svg viewBox="0 0 600 220" width="100%" height="220">
            <line x1="40" y1="200" x2="580" y2="200" stroke="#444" />
            <line x1="40" y1="20" x2="40" y2="200" stroke="#444" />

            <motion.polyline
              points="40,180 120,160 200,140 280,120 360,90 440,60 520,30"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2 }}
            />
          </svg>

        </motion.div>

      </section>

      {/* PROBLEMA/WHY NOW? */}
      <section className="problema">

        <h2>Contesto</h2>

        <div className="grid grid-context">

          <div className="card context-card">
            <div className="tag">PROBLEMA</div>

            <h3>
              Gli spazi di lavoro sono frammentati e inefficaci
            </h3>

            <p>
              La maggior parte degli utenti utilizza troppi strumenti, schede e piattaforme diverse.
              La concentrazione viene interrotta continuamente e la produttività diventa reattiva invece che strutturata.
            </p>
          </div>

          <div className="card context-card">
            <div className="tag">PERCHÉ ORA</div>

            <h3>
              AI e lavoro ibrido hanno cambiato tutto
            </h3>

            <p>
              L’arrivo degli strumenti di intelligenza artificiale e del lavoro remoto ha creato un vuoto:
              non esiste ancora un sistema unico che colleghi spazio fisico e produttività digitale in tempo reale.
            </p>
          </div>

        </div>

        <div className="card summary-card">

          <h3>Opportunità</h3>

          <p>
            MSN Nexus Desk si posiziona all’intersezione tra AI, produttività e ambienti intelligenti —
            una categoria che solo ora sta diventando realmente possibile a livello tecnologico.
          </p>

        </div>

      </section>

      {/* ROADMAP */}
      <section className="section">

        <h2>Roadmap</h2>

        <div className="roadmap-container">

          <div className="roadmap-line"></div>

            {/* PHASE 1 */}
            <div className="roadmap-step completed">

              <div className="roadmap-node"></div>

                <div className="roadmap-card">

                  <div className="roadmap-status completed-status">
                    Completed
                  </div>

                  <small>Q1 2025</small>

                  <h3>Prototype</h3>

                  <p>
                    UI system, interactive desk
                    simulation and product concept.
                  </p>

              </div>

            </div>


            {/* PHASE 2 */}
          <div className="roadmap-step active">

            <div className="roadmap-node"></div>

            <div className="roadmap-card">

              <div className="roadmap-status active-status">
                In Progress
              </div>

              <small>Q3 2025</small>

              <h3>Beta Testing</h3>

              <p>
                Early users, feedback loops,
                waitlist and UX validation.
              </p>

            </div>

          </div>


          {/* PHASE 3 */}
          <div className="roadmap-step">

            <div className="roadmap-node"></div>

            <div className="roadmap-card">

              <div className="roadmap-status next-status">
                Next
              </div>

              <small>2026+</small>

              <h3>Market Launch</h3>

              <p>
                Production, strategic partners
                and market expansion.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* TRACTION */}
      <section className="section">

        <h2>Traction</h2>

        <div className="traction-timeline">

        {/* LINEA VERTICALE */}
        <div className="traction-line"></div>

        {/* ITEM 1 */}
        <div className="traction-item">
          <div className="traction-dot active"></div>
            <div className="traction-card">
              <div className="status">
                <span className="pulse-dot"></span>
                  Live
              </div>
              <h3>Product</h3>
              <p>Fully interactive prototype completed</p>

              <div className="mini-spark">
                <svg viewBox="0 0 100 30">
                  <polyline
                    points="0,25 15,20 30,22 45,10 60,15 75,8 100,5"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
          </div>

        {/* ITEM 2 */}
        <div className="traction-item">
          <div className="traction-dot active"></div>
            <div className="traction-card">
              <div className="status">
                <span className="pulse-dot"></span>
                  Growing
              </div>
              <h3>Interest</h3>
              <p>Early validation from students & creators</p>

              <div className="mini-spark">
                <svg viewBox="0 0 100 30">
                  <polyline
                    points="0,20 20,18 40,14 60,10 80,6 100,4"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
          </div>

        {/* ITEM 3 */}
        <div className="traction-item">
          <div className="traction-dot"></div>
            <div className="traction-card">
              <div className="status">
                <span className="pulse-dot gray"></span>
                  Future
              </div>
              <h3>Vision</h3>
              <p>AI-driven productivity ecosystem</p>

              <div className="mini-spark">
                <svg viewBox="0 0 100 30">
                  <polyline
                    points="0,22 20,21 40,18 60,12 80,7 100,3"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* CTA */}
      <section className="investor-cta">

        <div className="investor-cta-box">

          <div className="cta-badge">
            PRIVATE ACCESS
          </div>

          <h2>
            Ready to build the future
            of productivity?
          </h2>

          <p>
            MSN Nexus Desk is opening strategic conversations
            with investors, advisors and early partners
            ready to shape the next generation of smart workspaces.
          </p>


          <div className="cta-buttons">

            <button>
              <Link to="/InvestorForm" className="cta-button-1">
                Access Investor Briefing
              </Link>
            </button>

            <button>
              <Link to="/PitchDeck" className="cta-button-2">
                Request Pitch Deck
              </Link>
            </button>

          </div>

        </div>

      </section>

    </div>
  );
}