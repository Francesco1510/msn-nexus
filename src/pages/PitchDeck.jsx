import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function PitchDeck() {
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  function handleUnlock() {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setUnlocked(true);
    }, 1500);
  }

  return (
    <div className="pitch-page">
      <motion.div
        className="pitch-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>Investor Pitch Deck</h1>

        <p>
          Documento riservato con accesso controllato per partner e investitori.
        </p>

        {!unlocked && (
            <div className="locked-box">

                <div className="status-chip">
                    <span className="dot"></span>
                    SECURE ACCESS REQUIRED
                </div>

                <h2>Accesso riservato</h2>

                <p>
                Il pitch deck è disponibile solo su richiesta per investitori verificati.
                </p>

                {!loading ? (
                <button onClick={handleUnlock}>
                    Request Access
                </button>
                ) : (
                <div className="loading">Verifica accesso...</div>
                )}

            </div>
            )}

        <AnimatePresence>
          {unlocked && (
            <motion.div
                className="fake-preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: 20 }}
            >
                <div className="preview-card">

                    <h3>MSN Nexus Desk — Pitch Overview</h3>

                    <p className="preview-sub">
                        Confidential investor material • Preview mode
                    </p>

                    <div className="preview-slides">

                        <div className="slide">
                            <strong>01. Vision</strong>
                            <span>Smart workspace ecosystem powered by AI</span>
                        </div>

                        <div className="slide">
                            <strong>02. Market</strong>
                            <span>$40B+ growing productivity tech sector</span>
                        </div>

                        <div className="slide">
                            <strong>03. Product</strong>
                            <span>Desk + Chair + AI real-time system</span>
                        </div>

                        <div className="slide">
                            <strong>04. Traction</strong>
                            <span>Early validation from students & creators</span>
                        </div>

                    </div>

                    <div className="preview-blur-overlay">
                        FULL DECK CONTENT LOCKED
                    </div>

                </div>

                <button
                    className="primary-btn"
                    onClick={() => navigate("/form")}
                >
                    Unlock Full Pitch Deck
                </button>

                <small>
                    Access granted after investor verification
                </small>
            </motion.div>
        )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}