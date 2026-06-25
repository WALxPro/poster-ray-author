import { useEffect, useRef } from "react";

export default function BookCarousel({ books }) {
  const stageRef = useRef(null);
  const rotationRef = useRef(0);
  const rafRef = useRef(null);

  const count = books.length;
  const radius = 280;
  const step = 360 / count;

  useEffect(() => {
    let last = performance.now();
    const speed = 0.02;

    const tick = (now) => {
      const dt = now - last;
      last = now;

      rotationRef.current += dt * speed;

      if (stageRef.current) {
        stageRef.current.style.transform =
          `rotateY(${rotationRef.current}deg)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      className="relative mx-auto "
      style={{ height: "380px", perspective: "1400px" }}
    >
      <div
        ref={stageRef}
        className="absolute inset-0"
        style={{
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {books.map((book, i) => {
          const angle = i * step;

          return (
            <div
              key={book.id}
              className="absolute left-1/2 top-1/2 w-[200px] h-[280px] -ml-[100px] -mt-[140px] rounded-md border border-gold/30 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
              style={{
                transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                backfaceVisibility: "hidden",
              }}
            >
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
          );
        })}
      </div>
    </div>
  );
}