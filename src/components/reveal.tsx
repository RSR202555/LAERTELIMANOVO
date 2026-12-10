import { motion, useReducedMotion } from "framer-motion";
import React from "react";
import type { ReactNode, HTMLAttributes } from "react";
import { MOTION_TOKENS, motionVariants } from "../lib/motion";

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "soft" | "dramatic" | "slideLeft" | "slideRight" | "scaleUp" | "blur";
  delay?: number;
  stagger?: boolean;
  staggerDelay?: number;
  className?: string;
}

/**
 * Componente de revelação premium com Framer Motion.
 * Respeita prefers-reduced-motion e suporta variantes dramáticas.
 */
export function Reveal({
  children,
  variant = "default",
  delay = 0,
  stagger = false,
  staggerDelay = MOTION_TOKENS.duration.stagger,
  className,
  ...props
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  const baseVariants = {
    default: motionVariants.reveal,
    soft: motionVariants.revealSoft,
    dramatic: motionVariants.revealDramatic,
    slideLeft: motionVariants.slideLeft,
    slideRight: motionVariants.slideRight,
    scaleUp: motionVariants.scaleUp,
    blur: motionVariants.blur,
  }[variant];

  const neutralState = { opacity: 1, y: 0, x: 0, scale: 1, filter: "blur(0px)" };
  const initial = shouldReduceMotion ? neutralState : baseVariants.initial;
  const animate = shouldReduceMotion ? neutralState : baseVariants.animate;
  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { ...baseVariants.transition, delay };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={MOTION_TOKENS.viewport.reveal}
      transition={transition}
      {...(props as any)}
    >
      {stagger ? (
        <motion.div
          variants={motionVariants.staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={MOTION_TOKENS.viewport.stagger}
        >
          {React.Children.map(children, (child, _index) =>
            React.isValidElement(child)
              ? React.cloneElement(child as React.ReactElement<any>, {
                  custom: _index,
                  variants: motionVariants.staggerItem,
                })
              : child
          )}
        </motion.div>
      ) : (
        children
      )}
    </motion.div>
  );
}

/** Reveal para hero — mais dramático */
export function HeroReveal({
  children,
  delay = 0,
  className,
  ...props
}: Omit<RevealProps, "variant" | "stagger">) {
  return (
    <Reveal variant="dramatic" delay={delay} className={className} {...props}>
      {children}
    </Reveal>
  );
}

/** Reveal suave para conteúdo denso */
export function SoftReveal({
  children,
  delay = 0,
  className,
  ...props
}: Omit<RevealProps, "variant" | "stagger">) {
  return (
    <Reveal variant="soft" delay={delay} className={className} {...props}>
      {children}
    </Reveal>
  );
}

/** Container com stagger automático para listas/grids */
export function StaggerContainer({
  children,
  delay = 0,
  staggerDelay = MOTION_TOKENS.duration.stagger,
  className,
  ...props
}: Omit<RevealProps, "variant">) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="initial"
      whileInView="animate"
      viewport={MOTION_TOKENS.viewport.stagger}
      variants={{
        initial: { opacity: 1 },
        animate: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
            delayChildren: shouldReduceMotion ? 0 : delay,
          },
        },
      }}
      {...(props as any)}
    >
      {React.Children.map(children, (child, _index) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<any>, {
              variants: motionVariants.staggerItem,
              style: { ...(child.props && typeof child.props === "object" && "style" in child.props ? (child.props.style as any) : {}), willChange: "transform, opacity" },
            })
          : child
      )}
    </motion.div>
  );
}
