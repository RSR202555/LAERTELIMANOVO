import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  index?: string;
  align?: "left" | "center";
  tone?: "dark" | "light" | "brand";
  className?: string;
  divider?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  index,
  align = "left",
  tone = "dark",
  className,
  divider = true,
}: SectionHeadingProps) {
  const isLight = tone === "light";
  const isBrand = tone === "brand";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <div
        className={cn(
          "relative flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.22em]",
          isLight
            ? "text-white/60"
            : isBrand
            ? "text-brand"
            : "text-brand",
        )}
      >
        {index ? (
          <span
            className={cn(
              "tabular-nums font-bold",
              isLight ? "text-white/40" : "text-ink/40",
            )}
            aria-hidden="true"
          >
            {index}
          </span>
        ) : null}
        {divider && (
          <span
            className={cn(
              "h-px w-10",
              isLight ? "bg-white/30" : "bg-brand/30",
            )}
            aria-hidden="true"
          />
        )}
        <span>{eyebrow}</span>
      </div>

      <h2
        className={cn(
          "section-title max-w-2xl",
          isLight ? "text-white" : isBrand ? "text-ink" : "text-ink",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "lead max-w-xl",
            isLight ? "text-white/70" : "text-muted",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}