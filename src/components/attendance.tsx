import { clinic, getWhatsAppUrl, modalities } from "../config/clinic";
import { cn } from "../lib/utils";
import { Reveal } from "./reveal";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { WhatsAppGlyph } from "./whatsapp-glyph";

export function Attendance() {

  return (
    <section id="atendimentos" className="section-space relative overflow-hidden bg-[#041438] text-white">
      {/* Plano de fundo deslocado para a esquerda inferior, criando composição diferente */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/bg-pattern.webp"
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="h-full w-full select-none object-cover object-[18%_82%] opacity-65"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,20,56,0.88)_0%,rgba(6,27,73,0.56)_50%,rgba(4,20,56,0.9)_100%)]" />
      </div>

      <div className="container-page relative z-10">
        {/* Heading */}
        <Reveal>
          <div className="max-w-xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-7 bg-[#38BDF8]" aria-hidden="true" />
              <span className="eyebrow">Atendimentos</span>
            </div>
            <h2 className="section-title">
              Como Funciona o{"\n"}Nosso Atendimento
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-[0.9375rem]">
              Escolha entre consulta presencial em Alagoinhas ou consultoria
              online, com agendamento direto pelo WhatsApp.
            </p>
          </div>
        </Reveal>

        {/* Modalidades — Presencial e Online lado a lado */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {modalities.map((modality, index) => {
            const isDark = modality.tone === "dark";

            return (
              <Reveal key={modality.id} delay={index * 0.07}>
                <article
                  className={cn(
                    "relative h-full overflow-hidden rounded-2xl p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1",
                    isDark
                      ? "border border-[#38BDF8]/35 bg-[linear-gradient(155deg,rgba(8,105,216,0.34)_0%,rgba(6,27,73,0.82)_100%)] text-white shadow-[0_20px_50px_-14px_rgba(8,105,216,0.35)]"
                      : "border border-[#38BDF8]/20 bg-[#061D4F]/72 text-white hover:border-[#38BDF8]/45",
                  )}
                >
                  {isDark && (
                    <>
                      <img
                        src="/images/bg-pattern.webp"
                        alt=""
                        aria-hidden="true"
                        width={1672}
                        height={941}
                        loading="lazy"
                        decoding="async"
                        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[8%_12%] opacity-50"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,rgba(6,27,73,0.72)_0%,rgba(8,43,104,0.78)_100%)]"
                      />
                    </>
                  )}
                  <div className="relative z-10">
                    <span
                      className={cn(
                        "grid size-11 shrink-0 place-items-center rounded-xl ring-1",
                        isDark
                          ? "bg-[#38BDF8]/20 text-[#38BDF8] ring-[#38BDF8]/40"
                          : "bg-white/10 text-[#7DD3FC] ring-white/20",
                      )}
                    >
                      <Icon name={modality.icon} className="size-5" />
                    </span>

                    <h3 className="mt-4 text-lg font-bold text-white">
                      {modality.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-white/85">
                      {modality.description}
                    </p>

                    <div
                      className={cn(
                        "mt-4 flex items-start gap-2.5 rounded-xl border p-4 text-sm backdrop-blur-xs",
                        isDark
                          ? "border-[#38BDF8]/25 bg-white/[0.08] text-white/90"
                          : "border-white/15 bg-white/[0.05] text-white/80",
                      )}
                    >
                      <Icon
                        name={isDark ? "map-pin" : "video"}
                        className="mt-0.5 size-4 shrink-0 text-[#38BDF8]"
                      />
                      <span>{modality.detail}</span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <p className="text-xs font-medium uppercase tracking-wider text-[#7DD3FC]/85">
                        {isDark
                          ? `${clinic.city} — ${clinic.stateCode}`
                          : "Por videochamada"}
                      </p>

                      <Button
                        variant="primary"
                        size="sm"
                        pill
                        href={getWhatsAppUrl(isDark ? "presencial" : "online") ?? "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          isDark
                            ? "bg-[#38BDF8] font-bold text-[#061B49] shadow-[0_8px_20px_-6px_rgba(56,189,248,0.5)] hover:bg-[#7DD3FC]"
                            : "border border-[#38BDF8]/40 bg-[#38BDF8]/15 font-semibold text-white hover:bg-[#38BDF8] hover:text-[#061B49]",
                        )}
                      >
                        <WhatsAppGlyph className="size-4" />
                        {isDark ? "WhatsApp Presencial" : "Consultoria Online"}
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
