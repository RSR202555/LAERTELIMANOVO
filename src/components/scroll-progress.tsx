import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * Indicador de progresso de rolagem — barra fina no topo da viewport.
 * Usa spring physics para suavizar o avanço e respeita prefers-reduced-motion.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return (
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px]"
        style={{
          scaleX: scrollYProgress,
          transformOrigin: "left",
          background:
            "linear-gradient(90deg, var(--color-accent), var(--color-brand-glow))",
        }}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px]"
      style={{
        scaleX,
        transformOrigin: "left",
        background:
          "linear-gradient(90deg, var(--color-brand), var(--color-accent))",
      }}
    />
  );
}
