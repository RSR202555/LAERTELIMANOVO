import { CameraOff } from "lucide-react";
import { useState } from "react";
import { clinic } from "../config/clinic";
import { cn } from "../lib/utils";

interface DoctorPortraitProps {
  priority?: boolean;
  className?: string;
  showPlaceholderNote?: boolean;
  objectPosition?: string;
  src?: string;
}

/**
 * Retrato oficial do médico.
 * Enquanto o arquivo real não estiver disponível, exibe um placeholder
 * institucional — nunca uma fotografia genérica apresentada como sendo dele.
 */
export function DoctorPortrait({
  priority = false,
  className,
  showPlaceholderNote = true,
  objectPosition = "center 20%",
  src,
}: DoctorPortraitProps) {
  const [hasError, setHasError] = useState(false);
  const photoUrl = src || clinic.doctorPhoto;

  if (photoUrl && !hasError) {
    return (
      <img
        src={photoUrl}
        alt={`Retrato do ${clinic.doctorName}`}
        width={880}
        height={1100}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={cn("h-full w-full object-cover", className)}
        style={{ objectPosition }}
        onError={(e) => {
          console.error("Erro ao carregar a foto:", photoUrl, e);
          setHasError(true);
        }}
      />
    );
  }

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden bg-[linear-gradient(158deg,#f1f4fb_0%,#e8eef8_46%,#d9e3f4_100%)]",
        className,
      )}
      role="img"
      aria-label={`Espaço reservado para o retrato oficial do ${clinic.doctorName}`}
    >
      <div className="absolute inset-0 bg-dots text-ink/[0.055]" aria-hidden="true" />
      <div
        className="absolute -left-20 top-1/4 size-72 rounded-full bg-white/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-10 bottom-10 size-48 rounded-full bg-brand/10 blur-2xl"
        aria-hidden="true"
      />

      <div className="absolute inset-0 grid place-items-center">
        <span
          className="select-none text-[clamp(4.5rem,15vw,7.5rem)] font-semibold leading-none tracking-[0.12em] text-ink/[0.13]"
          aria-hidden="true"
        >
          LL
        </span>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-mist/95 to-transparent"
        aria-hidden="true"
      />

      {showPlaceholderNote ? (
        <p className="absolute left-4 top-4 flex w-fit items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-2 text-[0.6875rem] font-medium text-ink/60 backdrop-blur-sm">
          <CameraOff className="size-3.5 shrink-0" aria-hidden="true" />
          Fotografia oficial em breve
        </p>
      ) : null}
    </div>
  );
}
