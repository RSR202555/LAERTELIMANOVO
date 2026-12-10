import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { clinic, getWhatsAppUrl } from "../config/clinic";
import { Reveal } from "./reveal";
import { Button } from "./ui/button";
import { WhatsAppGlyph } from "./whatsapp-glyph";

export function Location() {
  const presencialUrl = getWhatsAppUrl("presencial") ?? "#";

  return (
    <section
      id="localizacao"
      className="section-space relative overflow-hidden bg-[#05173E] text-white"
    >
      {/* Plano de fundo espelhado e focado na parte superior esquerda */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/bg-pattern.webp"
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="h-full w-full -scale-x-100 select-none object-cover object-[20%_15%] opacity-60"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,20,56,0.9)_0%,rgba(6,27,73,0.62)_50%,rgba(5,23,62,0.92)_100%)]" />
      </div>

      <div className="container-page relative z-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-7 bg-[#38BDF8]" aria-hidden="true" />
                <span className="eyebrow">Localização · Atendimento Presencial</span>
              </div>
              <h2 className="section-title">
                Onde acontece o{"\n"}atendimento presencial
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-[0.9375rem]">
                As consultas presenciais em {clinic.city} acontecem na{" "}
                <strong className="font-semibold text-white">
                  {clinic.address.clinicName}
                </strong>
                , em localização central e de fácil acesso.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                size="md"
                pill
                href={clinic.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#38BDF8] px-6 font-bold text-[#061B49] shadow-[0_10px_24px_-6px_rgba(56,189,248,0.5)] hover:bg-[#7DD3FC] focus-visible:ring-[#38BDF8] focus-visible:ring-offset-[#05173E]"
              >
                <Navigation className="size-4" aria-hidden="true" />
                Traçar rota no Maps
              </Button>
              <Button
                variant="outline"
                size="md"
                pill
                href={presencialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-[#38BDF8]/40 bg-white/[0.08] px-6 font-semibold text-white backdrop-blur-md hover:border-[#38BDF8] hover:bg-white/15 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-[#05173E]"
              >
                <WhatsAppGlyph className="size-4 text-[#38BDF8]" />
                Agendar presencial
              </Button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[340px_1fr] xl:grid-cols-[360px_1fr]">
          {/* Foto do local */}
          <Reveal delay={0.06} className="flex justify-center lg:justify-start">
            <div className="w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#061D4F]/75 p-2 shadow-[0_24px_60px_-14px_rgba(2,10,32,0.8)] backdrop-blur-xl">
              <div className="overflow-hidden rounded-xl bg-white">
                <img
                  src={clinic.clinicPhoto}
                  alt={`Fachada da ${clinic.address.clinicName} — ${clinic.address.street}, ${clinic.address.city}`}
                  width={932}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full select-none"
                />
              </div>
            </div>
          </Reveal>

          {/* Mapa interativo + cartão de endereço */}
          <Reveal delay={0.12} className="flex">
            <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#061D4F]/75 p-2.5 shadow-[0_24px_60px_-14px_rgba(2,10,32,0.8)] backdrop-blur-xl sm:p-3">
              <div className="flex flex-wrap items-center justify-between gap-3 px-2.5 pb-3 pt-1">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-[#38BDF8]/15 text-[#38BDF8] ring-1 ring-[#38BDF8]/30">
                    <MapPin className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">
                      {clinic.address.clinicName}
                    </p>
                    <p className="text-xs text-white/75">
                      {clinic.address.street} — {clinic.address.district},{" "}
                      {clinic.address.city} — {clinic.address.stateCode},{" "}
                      {clinic.address.zip}
                    </p>
                  </div>
                </div>

                <a
                  href={clinic.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-1.5 text-xs font-semibold text-[#7DD3FC] transition-colors hover:bg-[#38BDF8] hover:text-[#061B49]"
                >
                  Abrir no Maps
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="relative flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#041438]">
                <iframe
                  title={`Mapa — ${clinic.address.clinicName}, ${clinic.address.street}`}
                  src={clinic.address.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-full min-h-[380px] w-full border-0 lg:min-h-[460px]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
