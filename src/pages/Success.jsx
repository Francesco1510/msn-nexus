import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Success() {

  const navigate = useNavigate();

  const [show, setShow] = useState(false);
  const [text, setText] = useState("");

  const message = "Registrazione completata con successo";

  useEffect(() => {

    setShow(true);

    let i = 0;

    const interval = setInterval(() => {

      setText(message.slice(0, i));

      i++;

      if (i > message.length) {
        clearInterval(interval);
      }

    }, 40);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className={`success-page ${show ? "show" : ""}`}>

      <div className="success-card">

        <div className="check-circle">
          ✓
        </div>

        <h1>
          {text}
          <span className="cursor">|</span>
        </h1>

        <p>
          Sei entrato nella waitlist. Ti aggiorneremo non appena sarà disponibile un nuovo accesso.
        </p>

        <div className="loader-bar">
          <div className="loader-fill"></div>
        </div>

        {/* BOTTONI */}
        <button
          onClick={() => navigate("/")}
          className="home-button"
        >
          Torna alla Home
        </button>

      </div>

    </div>
  );
}