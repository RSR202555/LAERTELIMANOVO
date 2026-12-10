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
      className={cn("group inline-flex items-center gap-3", className)}
    >
      {/* Emblema minimalista médico — inspirado na referência */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="size-10 shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <path
          d="M20 4C11.716 4 5 10.268 5 18C5 23.62 8.532 28.473 13.64 30.72L13.1 35.2C13.02 35.86 13.71 36.33 14.29 36.01L19.45 33.15C19.63 33.16 19.82 33.17 20 33.17C28.284 33.17 35 26.38 35 18.5C35 10.62 28.284 4 20 4Z"
          stroke={isLight ? "#38BDF8" : "#0869D8"}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-300"
        />
        <path
          d="M11.5 18.5H15.2L17.4 13.5L20.4 23.5L22.8 17L24.4 18.5H28.5"
          stroke={isLight ? "#FFFFFF" : "#061B49"}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-300"
        />
      </svg>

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
