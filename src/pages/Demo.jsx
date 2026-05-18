import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";

export default function Demo() {

  const navigate = useNavigate();

  return (
    <section className="demo-page">

      <motion.div
        className="demo-box"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >

        <div className="sold-badge">
          FULLY BOOKED
        </div>

        <h1>
          Demo Sessions Completed
        </h1>

        <p>
          All demonstration slots
          for the launch phase
          have been successfully reserved.
        </p>

        <div className="slots">
          <span>250 / 250</span>
        </div>

        <div className="progress-container">
          <motion.div
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5 }}
          />
        </div>

        {/* JOIN WAITLIST BUTTON */}
        <button
          className="experience-btn"
          onClick={() => navigate("/form")}
        >
          Join Waitlist
        </button>

        <Link
          to="/experience"
          className="experience-btn"
        >
          Try Live Experience
        </Link>

        <small className="demo-note">
          Next access window: Q2 2026
        </small>

      </motion.div>

    </section>
  );
}