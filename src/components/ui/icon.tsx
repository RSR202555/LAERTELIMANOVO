import {
  Activity,
  CalendarCheck,
  ClipboardCheck,
  Ear,
  HeartHandshake,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Video,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { IconKey } from "../../config/clinic";
import { motion } from "framer-motion";
import { motionVariants } from "../../lib/motion";

const ICONS: Record<IconKey, LucideIcon> = {
  stethoscope: Stethoscope,
  "clipboard-check": ClipboardCheck,
  "map-pin": MapPin,
  video: Video,
  "message-circle": MessageCircle,
  "calendar-check": CalendarCheck,
  "shield-check": ShieldCheck,
  ear: Ear,
  "heart-handshake": HeartHandshake,
  "user-round": UserRound,
  activity: Activity,
  zap: Zap,
};

interface IconProps extends React.SVGAttributes<SVGSVGElement> {
  name?: IconKey;
  size?: number | string;
  strokeWidth?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Ícone decorativo — sempre oculto para leitores de tela.
 * Suporta animação sutil de hover via Framer Motion.
 */
export function Icon({
  name = "stethoscope",
  size = 24,
  strokeWidth = 1.5,
  className,
  animated = false,
  ...props
}: IconProps) {
  const Component = ICONS[name];

  if (!animated) {
    return (
      <Component
        size={size}
        strokeWidth={strokeWidth}
        className={className}
        aria-hidden="true"
        focusable="false"
        {...props}
      />
    );
  }

  return (
    <motion.span
      variants={motionVariants.badge}
      whileHover="whileHover"
      whileTap="whileTap"
      style={{ display: "inline-flex" }}
      aria-hidden="true"
    >
      <Component
        size={size}
        strokeWidth={strokeWidth}
        className={className}
        aria-hidden="true"
        focusable="false"
        {...props}
      />
    </motion.span>
  );
}

/** Ícones específicos para uso semântico */
export const Icons = {
  Stethoscope: (props?: IconProps) => <Icon name="stethoscope" {...props} />,
  ClipboardCheck: (props?: IconProps) => <Icon name="clipboard-check" {...props} />,
  MapPin: (props?: IconProps) => <Icon name="map-pin" {...props} />,
  Video: (props?: IconProps) => <Icon name="video" {...props} />,
  MessageCircle: (props?: IconProps) => <Icon name="message-circle" {...props} />,
  CalendarCheck: (props?: IconProps) => <Icon name="calendar-check" {...props} />,
  ShieldCheck: (props?: IconProps) => <Icon name="shield-check" {...props} />,
  Ear: (props?: IconProps) => <Icon name="ear" {...props} />,
  HeartHandshake: (props?: IconProps) => <Icon name="heart-handshake" {...props} />,
  UserRound: (props?: IconProps) => <Icon name="user-round" {...props} />,
};