import { useEffect, useRef } from "react";

export default function DataFlowCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    let mouse = { x: width / 2, y: height / 2 };

    const handleMouse = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", handleMouse);

    const nodes = Array.from({ length: 80 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0.3 + Math.random() * 0.4,
      vy: (Math.random() - 0.5) * 0.2,
    }));

    function draw() {
      ctx.fillStyle = "rgba(0,0,0,0.15)";
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        n.x += n.vx;
        n.y += n.vy;

        if (n.x > width) n.x = 0;
        if (n.y > height) n.y = 0;
        if (n.y < 0) n.y = height;

        const dxMouse = n.x - mouse.x;
        const dyMouse = n.y - mouse.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

        const radius = 240;

        let influence = 0;

        if (distMouse < radius) {
            influence = (radius - distMouse) / radius;

            const force = influence * influence;

            // repulsione forte e pulita
            n.x += dxMouse * force * 0.15;
            n.y += dyMouse * force * 0.15;

            // micro caos controllato (effetto energia)
            n.x += (Math.random() - 0.5) * force * 2;
            n.y += (Math.random() - 0.5) * force * 2;
        }

        const alpha =
          0.4 + Math.sin(Date.now() * 0.001 + i) * 0.2;

        ctx.fillStyle = `rgba(59,130,246,${alpha})`;

        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];

          const dx = n.x - n2.x;
            const dy = n.y - n2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            // distanza media dal mouse (influenza sulla linea)
            const midX = (n.x + n2.x) / 2;
            const midY = (n.y + n2.y) / 2;

            const dxm = midX - mouse.x;
            const dym = midY - mouse.y;
            const distMouse = Math.sqrt(dxm * dxm + dym * dym);

            let mouseInfluence = 1;

            if (distMouse < 240) {
                mouseInfluence = distMouse / 240;
            }

            const threshold = 140 * mouseInfluence;

            if (dist < threshold) {
                ctx.globalAlpha = (1 - dist / threshold) * (1 - (1 - mouseInfluence));

                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(n2.x, n2.y);
                ctx.strokeStyle = "rgba(59,130,246,0.15)";
                ctx.stroke();
            }
        }
      }

      ctx.globalAlpha = 1;

      requestAnimationFrame(draw);
    }

    draw();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -3,
        pointerEvents: "none",
      }}
    />
  );
}