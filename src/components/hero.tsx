import { ArrowRight, CheckCircle2 } from "lucide-react";
import { clinic } from "../config/clinic";
import { Button } from "./ui/button";

const highlights = [
  "Atendimento presencial e online",
  "Cuidado individualizado",
  "Agendamento pelo WhatsApp",
] as const;

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex min-h-[max(100dvh,760px)] flex-col justify-between overflow-hidden bg-[linear-gradient(180deg,#061B49_0%,#082B68_50%,#061B49_100%)] pt-[74px] text-white lg:min-h-[100dvh] lg:pt-20 xl:justify-center xl:bg-[linear-gradient(155deg,#061B49_0%,#082B68_55%,#061B49_100%)]"
    >
      {/* Fundo panorâmico oficial para desktop (>= 1280px) — 100% largura sem cortar as mãos */}
      <div className="pointer-events-none absolute inset-0 hidden overflow-hidden xl:block">
        <img
          src="/images/hero-desktop.webp"
          alt={`Retrato original do ${clinic.doctorName} em atendimento médico`}
          width={1836}
          height={856}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full select-none object-cover object-[88%_58%]"
        />
        {/* Gradiente superior sutil para legibilidade da navbar transparente */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(4,18,52,0.72)_0%,rgba(4,18,52,0.28)_55%,transparent_100%)]"
        />
      </div>

      {/* Onda superior discreta exclusiva para tablet horizontal (lg: 1024px–1279px) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 hidden overflow-hidden lg:block xl:hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 430 140"
          fill="none"
          preserveAspectRatio="none"
          className="h-28 w-full opacity-55 sm:h-36"
        >
          <path
            d="M0 0 H430 V36 C335 72, 185 18, 0 98 Z"
            fill="url(#mobileHeroTopWave)"
          />
          <path
            d="M0 98 C185 18, 335 72, 430 36"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient
              id="mobileHeroTopWave"
              x1="0"
              y1="0"
              x2="430"
              y2="100"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#0869D8" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#082B68" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Fundo vertical oficial tela cheia para mobile e tablet vertical (< 1024px) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden lg:hidden"
        aria-hidden="true"
      >
        <img
          src="/images/hero-mobile.webp"
          alt=""
          width={941}
          height={1672}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full select-none object-cover object-[50%_22%]"
        />
        {/* Gradiente superior sutil para legibilidade da navbar e do texto acima do retrato */}
        <div className="absolute inset-x-0 top-0 h-[44%] bg-[linear-gradient(180deg,rgba(4,18,52,0.82)_0%,rgba(6,27,73,0.45)_62%,transparent_100%)]" />
        {/* Gradiente inferior para destaque dos botões e diferenciais na base */}
        <div className="absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(0deg,rgba(4,18,52,0.95)_0%,rgba(4,18,52,0.72)_52%,transparent_100%)]" />
      </div>

      {/* Conteúdo principal (em <1024px fica enquadrado na parte superior livre acima do retrato) */}
      <div className="container-page font-hero-sans relative z-10 w-full pb-0 pt-2 sm:pt-5 lg:py-12 xl:py-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Coluna de texto */}
          <div className="max-w-xl text-left lg:max-w-[560px]">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="h-px w-6 shrink-0 bg-[#38BDF8] sm:w-8" aria-hidden="true" />
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.15em] text-[#38BDF8] sm:text-[0.8125rem] sm:tracking-[0.18em]">
                ATENDIMENTO MÉDICO • ALAGOINHAS, BAHIA
              </p>
            </div>

            <h1
              id="hero-title"
              className="font-hero-display mt-2 text-[clamp(2.125rem,5.4vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.015em] text-white sm:mt-4"
            >
              {clinic.doctorName}
            </h1>

            <p className="mt-2 text-[1.0625rem] font-semibold leading-[1.3] text-[#BAE6FD] sm:mt-4 sm:text-[1.375rem] lg:text-[1.5rem]">
              Cuidar da saúde é compreender você por inteiro.
            </p>

            <p className="mt-2 max-w-[540px] text-[0.875rem] leading-[1.48] text-white/85 sm:mt-4 sm:text-base sm:leading-[1.68] lg:text-[1.0625rem] lg:leading-[1.72]">
              Atendimento médico individualizado, com atenção à sua história, às
              suas necessidades e aos fatores que influenciam sua saúde e
              qualidade de vida.
            </p>

            {/* Ações e diferenciais em linha no desktop/tablet horizontal (>= 1024px) */}
            <div className="hidden lg:block">
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  href="#atendimentos"
                  className="min-h-[48px] bg-[#38BDF8] px-7 text-base font-bold text-[#061B49] shadow-[0_10px_28px_-8px_rgba(56,189,248,0.55)] hover:bg-[#7DD3FC] focus-visible:ring-[#38BDF8] focus-visible:ring-offset-[#061B49] xl:bg-[#0869D8] xl:font-semibold xl:text-white xl:shadow-[0_10px_28px_-8px_rgba(8,105,216,0.7)] xl:hover:bg-[#1479EC]"
                >
                  Sobre a consulta
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  href="#sobre"
                  className="min-h-[48px] border-white/85 bg-transparent px-7 text-base text-white hover:border-white hover:bg-white/10 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-[#061B49] xl:border-white/35 xl:bg-white/10 xl:backdrop-blur-sm xl:hover:border-[#38BDF8]/75 xl:hover:bg-white/15"
                >
                  Conheça o médico
                </Button>
              </div>

              <ul
                aria-label="Diferenciais do atendimento"
                className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3"
              >
                {highlights.map((text) => (
                  <li
                    key={text}
                    className="flex items-center gap-2.5 text-[0.9375rem] font-medium text-white/90"
                  >
                    <CheckCircle2
                      className="size-4 shrink-0 text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Arte vertical para tablet horizontal (lg: 1024px–1279px) */}
          <div className="hidden lg:flex lg:justify-end xl:hidden">
            <div className="w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#061B49] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.6)]">
              <img
                src="/images/hero-mobile.webp"
                alt={`Retrato original do ${clinic.doctorName} em atendimento médico`}
                width={941}
                height={1672}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="block h-auto w-full select-none"
              />
            </div>
          </div>

          {/* Espaço reservado na coluna direita para a composição panorâmica desktop (>= 1280px) */}
          <div className="hidden xl:block" aria-hidden="true" />
        </div>
      </div>

      {/* Ações e diferenciais em dock translúcido ancorado na base no mobile (< 1024px) */}
      <div className="container-page font-hero-sans relative z-10 w-full pb-4 pt-2 lg:hidden">
        <div className="rounded-2xl border border-white/15 bg-[#041438]/75 p-3 shadow-[0_18px_42px_-12px_rgba(2,10,32,0.75)] backdrop-blur-xl sm:p-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Button
              variant="primary"
              size="md"
              pill
              href="#atendimentos"
              className="h-11 min-w-[145px] flex-1 bg-[#38BDF8] px-4 text-[0.8125rem] font-bold text-[#061B49] shadow-[0_8px_22px_-6px_rgba(56,189,248,0.5)] hover:bg-[#7DD3FC] focus-visible:ring-[#38BDF8] focus-visible:ring-offset-[#041438] sm:h-12 sm:flex-none sm:px-7 sm:text-base"
            >
              Sobre a consulta
              <ArrowRight className="size-3.5 sm:size-4" aria-hidden="true" />
            </Button>

            <Button
              variant="outline"
              size="md"
              pill
              href="#sobre"
              className="h-11 min-w-[140px] flex-1 border-white/30 bg-white/[0.08] px-4 text-[0.8125rem] font-semibold text-white hover:border-white/60 hover:bg-white/15 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-[#041438] sm:h-12 sm:flex-none sm:px-7 sm:text-base"
            >
              Conheça o médico
            </Button>
          </div>

          <ul
            aria-label="Diferenciais do atendimento"
            className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1 border-t border-white/10 pt-2.5 sm:justify-start sm:gap-x-5"
          >
            {highlights.map((text) => (
              <li
                key={text}
                className="flex items-center gap-1.5 text-[0.72rem] font-medium text-white/85 sm:text-[0.8125rem]"
              >
                <CheckCircle2
                  className="size-3.5 shrink-0 text-[#38BDF8]"
                  aria-hidden="true"
                />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
