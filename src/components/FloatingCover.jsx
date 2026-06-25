import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function FloatingCover({ book }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 20 };

  const rotateX = useSpring(
    useTransform(y, [-100, 100], [12, -12]),
    springConfig,
  );

  const rotateY = useSpring(
    useTransform(x, [-100, 100], [-12, 12]),
    springConfig,
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const xPos = e.clientX - rect.left - rect.width / 2;
    const yPos = e.clientY - rect.top - rect.height / 2;

    x.set(xPos);
    y.set(yPos);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="relative flex justify-center items-center">
      {/* glow */}
      <div className="absolute -inset-8 bg-gold/10 blur-3xl opacity-60 " />

      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={reset}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1200,
        }}
        className="relative"
      >
        <motion.div
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.4 }}
          className={`relative aspect-[3/4.4] w-[320px] md:w-[360px]
    rounded-md overflow-hidden border border-gold/40
    shadow-[0_35px_90px_-25px_rgba(0,0,0,0.6)]
    bg-gradient-to-br ${book.gradient}
    will-change-transform glow-pulse`}
        >
          {/* IMAGE */}
          <img
            src={book.image}
            alt={book.title}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* optional dark overlay for glow/readability */}
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
      </motion.div>
    </div>
  );
}
