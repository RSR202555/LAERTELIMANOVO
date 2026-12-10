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
 * Wrapper de seção/bloco sem ocultar conteúdo em opacity: 0 durante o scroll,
 * garantindo leitura imediata e responsiva em toda a página.
 */
export function Reveal({
  children,
  className,
  variant: _variant,
  delay: _delay,
  stagger: _stagger,
  staggerDelay: _staggerDelay,
  ...props
}: RevealProps) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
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
