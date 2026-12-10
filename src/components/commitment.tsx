import { principles } from "../config/clinic";
import { Reveal } from "./reveal";
import { Icon } from "./ui/icon";

export function Commitment() {
  return (
    <section id="compromisso" className="section-space relative overflow-hidden bg-[#05173E] text-white">
      {/* Plano de fundo espelhado nos dois eixos, varrendo do canto oposto ao hero */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/bg-pattern.webp"
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="h-full w-full -scale-x-100 -scale-y-100 select-none object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(4,18,52,0.88)_0%,rgba(6,27,73,0.62)_55%,rgba(4,18,52,0.84)_100%)]" />
      </div>

      <div className="container-page relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Coluna esquerda — heading sticky */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-7 bg-[#38BDF8]" aria-hidden="true" />
                <span className="eyebrow">Compromisso</span>
              </div>
              <h2 className="section-title text-[clamp(2rem,3.8vw,2.75rem)]">
                Do alívio da dor{"\n"}à retomada do <span className="text-[#38BDF8]">movimento.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-[0.9375rem]">
                Clareza diagnóstica, conduta prática e acompanhamento próximo para
                que você entenda cada etapa e recupere autonomia com segurança.
              </p>
            </Reveal>
          </div>

          {/* Coluna direita — 4 cards em grid 2x2 */}
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <Reveal key={principle.index} delay={index * 0.06} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-[#38BDF8]/20 bg-[#061D4F]/72 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#38BDF8]/55 hover:bg-[#082666]/82 hover:shadow-[0_20px_45px_-12px_rgba(56,189,248,0.25)]">
                  <div className="flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8] ring-1 ring-[#38BDF8]/30 transition-colors group-hover:bg-[#38BDF8] group-hover:text-[#061B49]">
                      <Icon name={principle.icon} className="size-5" strokeWidth={1.85} />
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-white">
                    {principle.title}
                  </h3>

                  <p className="mt-2 text-[0.8125rem] leading-[1.65] text-white/75">
                    {principle.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
