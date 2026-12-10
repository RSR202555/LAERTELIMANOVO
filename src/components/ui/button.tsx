import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { motionVariants } from "../../lib/motion";
import { cn } from "../../lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        accent:
          "bg-accent text-white shadow-[0_4px_14px_-4px_rgba(8,105,216,0.45)] hover:bg-accent-deep hover:shadow-[0_8px_20px_-6px_rgba(8,105,216,0.55)] hover:-translate-y-0.5 active:scale-[0.98]",
        primary:
          "bg-brand text-white shadow-[0_6px_18px_-6px_rgba(6,27,73,0.45)] hover:bg-ink hover:-translate-y-0.5 active:scale-[0.98]",
        brand:
          "bg-brand text-white hover:bg-ink hover:-translate-y-0.5 active:scale-[0.98]",
        outline:
          "border border-brand/25 bg-paper text-brand hover:border-brand/50 hover:bg-mist/60 hover:-translate-y-0.5 active:scale-[0.98]",
        ghost: "text-brand/80 hover:bg-brand/5 hover:text-brand active:scale-[0.98]",
        light:
          "bg-paper text-brand shadow-[0_8px_24px_-10px_rgba(0,0,0,0.35)] hover:bg-mist hover:-translate-y-0.5 active:scale-[0.98]",
        whatsapp:
          "bg-accent text-white shadow-[0_4px_14px_-4px_rgba(8,105,216,0.45)] hover:bg-accent-deep hover:shadow-[0_8px_20px_-6px_rgba(8,105,216,0.55)] hover:-translate-y-0.5 active:scale-[0.98]",
        subtle:
          "bg-mist text-brand hover:bg-mist-soft hover:text-ink active:scale-[0.98]",
      },
      size: {
        sm: "h-10 px-5 text-[0.8125rem]",
        md: "h-11 px-6 text-[0.875rem]",
        lg: "h-12 px-7 text-[0.9375rem]",
        xl: "h-14 px-8 text-base",
      },
      full: {
        true: "w-full",
        false: "",
      },
      pill: {
        true: "rounded-full",
        false: "rounded-[6px]",
      },
    },
    defaultVariants: {
      variant: "accent",
      size: "md",
      full: false,
      pill: false,
    },
  },
);

export type ButtonProps = VariantProps<typeof buttonVariants> &
  ButtonHTMLAttributes<HTMLButtonElement> &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    asChild?: boolean;
    magnetic?: boolean;
    href?: string;
  };

export function Button({
  variant,
  size,
  full,
  pill,
  className,
  children,
  magnetic = true,
  href,
  ...props
}: ButtonProps) {
  const shouldReduceMotion = useReducedMotion();
  const baseClass = cn(buttonVariants({ variant, size, full, pill }), className);

  if (href) {
    return (
      <a href={href} className={baseClass} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  if (!magnetic || shouldReduceMotion) {
    return (
      <button className={baseClass} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
        {children}
      </button>
    );
  }

  return (
    <motion.button
      className={baseClass}
      variants={motionVariants.button}
      whileHover="whileHover"
      whileTap="whileTap"
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}

export function DramaticButton({
  variant = "accent",
  size = "lg",
  full,
  pill = false,
  className,
  children,
  magnetic = true,
  href,
  ...props
}: ButtonProps) {
  return (
    <Button
      variant={variant}
      size={size}
      full={full}
      pill={pill}
      className={className}
      magnetic={magnetic}
      href={href}
      {...props}
    >
      {children}
    </Button>
  );
}
