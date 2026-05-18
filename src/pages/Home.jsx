import { Link } from "react-router-dom";

export default function Home() {

  return (
    <section className="hero">

      <h1>
        The Future
        <br />
        of Work
      </h1>


      <p>
        La prima postazione intelligente
        che unisce scrivania touch,
        sedia smart e AI.
      </p>


      <div className="hero-buttons">

        <Link to="/tech">
          Technology
        </Link>


        <Link to="/investors">
          Investors
        </Link>


        <Link to="/demo">
          Request Demo
        </Link>

      </div>


      <video
  className="hero-video"
  autoPlay
  muted
  loop
  playsInline
>
  <source
    src="/demo.mp4"
    type="video/mp4"
  />
</video>

    </section>
  );
}