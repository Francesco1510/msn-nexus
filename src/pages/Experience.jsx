import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Experience() {

  return (
    <div className="experience-page">

      <Link
        to="/"
        className="back-button"
      >
        ← Back
      </Link>


      <div className="desk-container">

        <div className="desk-title">

          MSN Nexus Desk OS

        </div>


        <DraggableCard
          title="Notes"
          x={50}
          y={80}
        >
          Product meeting
          <br />
          Investor call
        </DraggableCard>


        <DraggableCard
          title="Timer"
          x={420}
          y={70}
        >
          24:32
        </DraggableCard>


        <DraggableCard
          title="Posture"
          x={120}
          y={300}
        >
          ✓ Good posture
        </DraggableCard>


        <DraggableCard
          title="AI Assistant"
          x={520}
          y={260}
        >
          Focus 92%
          <br />
          Break in 6 min
        </DraggableCard>


        <DraggableCard
          title="Calendar"
          x={900}
          y={100}
        >
          Demo — 16:30
        </DraggableCard>

      </div>

    </div>
  );
}


function DraggableCard({
  title,
  children,
  x,
  y
}) {

  return (
    <motion.div

      drag

      dragConstraints={{
        left:0,
        right:900,
        top:0,
        bottom:400
      }}

      dragMomentum={false}

      initial={{
        x,
        y
      }}

      whileDrag={{
        scale:1.03
      }}

      className="desk-window"
    >

      <h3>{title}</h3>

      <p>{children}</p>

    </motion.div>
  );
}