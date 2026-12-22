import { motion, useScroll, useSpring } from "framer-motion";

// Thin line at the very top that grows as you scroll. Uses only transform, so it is cheap.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.2,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-foreground/70"
      style={{ scaleX }}
    />
  );
}
