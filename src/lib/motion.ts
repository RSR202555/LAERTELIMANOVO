/** Motion tokens centralizados — física premium para toda a aplicação */

export const MOTION_TOKENS = {
  /** Curvas de easing */
  easing: {
    premium: [0.16, 1, 0.3, 1] as const,
    springGentle: [0.34, 1.56, 0.64, 1] as const,
    springFirm: [0.22, 1, 0.36, 1] as const,
    inOutPremium: [0.4, 0, 0.2, 1] as const,
  },

  /** Durações padronizadas */
  duration: {
    instant: 0.075,
    fast: 0.15,
    normal: 0.25,
    slow: 0.35,
    page: 0.5,
    reveal: 0.7,
    stagger: 0.06,
  },

  /** Distâncias para revelação */
  distance: {
    sm: 12,
    md: 20,
    lg: 32,
    xl: 48,
  },

  /** Viewport thresholds */
  viewport: {
    reveal: { once: true, amount: 0.15, margin: "0px 0px -100px 0px" },
    revealEarly: { once: true, amount: 0.1, margin: "0px 0px -50px 0px" },
    stagger: { once: true, amount: 0.2, margin: "0px 0px -80px 0px" },
  },
} as const;

/** Variantes de animação reutilizáveis para Framer Motion */
export const motionVariants = {
  /** Revelação padrão — fade + slide up */
  reveal: {
    initial: { opacity: 0, y: MOTION_TOKENS.distance.md },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: MOTION_TOKENS.duration.reveal,
      ease: MOTION_TOKENS.easing.premium,
    },
  },

  /** Revelação suave — apenas fade */
  revealSoft: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: {
      duration: MOTION_TOKENS.duration.normal,
      ease: MOTION_TOKENS.easing.premium,
    },
  },

  /** Revelação dramática — fade + scale + slide */
  revealDramatic: {
    initial: { opacity: 0, y: MOTION_TOKENS.distance.lg, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: {
      duration: MOTION_TOKENS.duration.reveal,
      ease: MOTION_TOKENS.easing.springGentle,
    },
  },

  /** Stagger container para listas */
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: MOTION_TOKENS.duration.stagger,
        delayChildren: 0.1,
      },
    },
  },

  /** Item de stagger */
  staggerItem: {
    initial: { opacity: 0, y: MOTION_TOKENS.distance.sm },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: MOTION_TOKENS.duration.reveal,
      ease: MOTION_TOKENS.easing.springGentle,
    },
  },

  /** Botão — hover/tap com spring */
  button: {
    whileHover: { scale: 1.02, y: -2 },
    whileTap: { scale: 0.97, y: 0 },
    transition: { type: "spring", stiffness: 400, damping: 17 },
  },

  /** Botão dramático — maior resposta */
  buttonDramatic: {
    whileHover: { scale: 1.03, y: -3, boxShadow: "0 20px 40px -12px rgba(14,14,85,0.3)" },
    whileTap: { scale: 0.96, y: 0 },
    transition: { type: "spring", stiffness: 500, damping: 20 },
  },

  /** Card hover — elevação */
  card: {
    whileHover: { y: -8, boxShadow: "0 32px 64px -16px rgba(14,14,85,0.2)" },
    transition: { duration: MOTION_TOKENS.duration.normal, ease: MOTION_TOKENS.easing.premium },
  },

  /** Card lift — elevação mais dramática */
  cardLift: {
    whileHover: { y: -12, boxShadow: "0 40px 80px -20px rgba(14,14,85,0.25)" },
    transition: { duration: MOTION_TOKENS.duration.slow, ease: MOTION_TOKENS.easing.springGentle },
  },

  /** Modal/Dialog */
  modal: {
    initial: { opacity: 0, y: 16, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: 8, scale: 0.98 },
    transition: { duration: 0.35, ease: MOTION_TOKENS.easing.springGentle },
  },

  /** Overlay */
  overlay: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.25, ease: MOTION_TOKENS.easing.premium },
  },

  /** Sheet lateral */
  sheet: {
    initial: { x: "100%" },
    animate: { x: 0 },
    exit: { x: "100%" },
    transition: { duration: 0.4, ease: MOTION_TOKENS.easing.springGentle },
  },

  /** FAQ accordion */
  accordion: {
    open: { height: "auto", opacity: 1 },
    closed: { height: 0, opacity: 0 },
    transition: { duration: 0.3, ease: MOTION_TOKENS.easing.premium },
  },

  /** Tooltip/popover */
  tooltip: {
    initial: { opacity: 0, y: 8, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: 4, scale: 0.95 },
    transition: { duration: 0.2, ease: MOTION_TOKENS.easing.premium },
  },

  /** Badge/pill */
  badge: {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
    transition: { type: "spring", stiffness: 500, damping: 25 },
  },

  /* ── Variantes de revelação direcional ── */

  /** Slide da esquerda */
  slideLeft: {
    initial: { opacity: 0, x: -MOTION_TOKENS.distance.lg },
    animate: { opacity: 1, x: 0 },
    transition: {
      duration: MOTION_TOKENS.duration.reveal,
      ease: MOTION_TOKENS.easing.premium,
    },
  },

  /** Slide da direita */
  slideRight: {
    initial: { opacity: 0, x: MOTION_TOKENS.distance.lg },
    animate: { opacity: 1, x: 0 },
    transition: {
      duration: MOTION_TOKENS.duration.reveal,
      ease: MOTION_TOKENS.easing.premium,
    },
  },

  /** Escala com fade */
  scaleUp: {
    initial: { opacity: 0, scale: 0.85 },
    animate: { opacity: 1, scale: 1 },
    transition: {
      duration: MOTION_TOKENS.duration.reveal,
      ease: MOTION_TOKENS.easing.springGentle,
    },
  },

  /** Blur com fade */
  blur: {
    initial: { opacity: 0, filter: "blur(8px)" },
    animate: { opacity: 1, filter: "blur(0px)" },
    transition: {
      duration: MOTION_TOKENS.duration.reveal,
      ease: MOTION_TOKENS.easing.premium,
    },
  },
} as const;

/** Cria variante de revelação com delay customizado */
export function createRevealVariant(delay: number, distance = MOTION_TOKENS.distance.md) {
  return {
    initial: { opacity: 0, y: distance },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: MOTION_TOKENS.duration.reveal,
      delay,
      ease: MOTION_TOKENS.easing.premium,
    },
  };
}

/** Cria variante de stagger para filhos */
export function createStaggerVariant(staggerDelay = MOTION_TOKENS.duration.stagger, delayChildren = 0.1) {
  return {
    animate: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };
}