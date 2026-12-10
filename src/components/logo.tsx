import { clinic } from "../config/clinic";
import { cn } from "../lib/utils";

interface LogoProps {
  tone?: "dark" | "light";
  className?: string;
}

export function Logo({ tone = "dark", className }: LogoProps) {
  const isLight = tone === "light";

  if (clinic.logo) {
    return (
      <a
        href="#inicio"
        aria-label={`${clinic.doctorName}, ${clinic.specialty} — início`}
        className={cn("inline-flex items-center", className)}
      >
        <img
          src={clinic.logo}
          alt={`${clinic.doctorName} — ${clinic.specialty}`}
          width={180}
          height={44}
          className="h-11 w-auto"
        />
      </a>
    );
  }

  return (
    <a
      href="#inicio"
      aria-label={`${clinic.doctorName}, ${clinic.specialty} — início`}
      className={cn("group inline-flex items-center", className)}
    >
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[1rem] font-semibold tracking-[-0.01em] transition-colors duration-300",
            isLight ? "text-white" : "text-brand",
          )}
        >
          {clinic.doctorName}
        </span>
        <span
          className={cn(
            "mt-1 text-[0.58rem] font-bold uppercase tracking-[0.2em] transition-colors duration-300",
            isLight ? "text-[#7DD3FC]" : "text-accent",
          )}
        >
          {clinic.specialty}
        </span>
        {clinic.crm ? (
          <span
            className={cn(
              "mt-0.5 text-[0.5625rem] font-medium tracking-[0.06em] transition-colors duration-300",
              isLight ? "text-white/60" : "text-muted",
            )}
          >
            CRM {clinic.crm}
          </span>
        ) : null}
      </span>
    </a>
  );
}
