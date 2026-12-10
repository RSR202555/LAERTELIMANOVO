import { useState } from "react";
import { Reveal } from "./reveal";

interface Testimonial {
  quote: string;
  name: string;
  type: string;
  stars: number;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "O atendimento foi extremamente atencioso. Me senti ouvida e acolhida durante toda a consulta, sem pressa e com muita clareza nas orientações.",
    name: "Maria C.",
    type: "Consulta presencial",
    stars: 5,
  },
  {
    quote:
      "Fiz minha consulta online e fiquei impressionado com a qualidade. O Dr. Laerte foi muito detalhista e explicou tudo com paciência.",
    name: "João P.",
    type: "Consulta online",
    stars: 5,
  },
  {
    quote:
      "Finalmente encontrei um médico que realmente escuta. O acompanhamento fez toda a diferença na minha recuperação.",
    name: "Ana L.",
    type: "Acompanhamento",
    stars: 5,
  },
  {
    quote:
      "Atendimento humanizado de verdade. Saí da consulta com todas as dúvidas esclarecidas e um plano claro de tratamento.",
    name: "Carlos R.",
    type: "Consulta presencial",
    stars: 5,
  },
  {
    quote:
      "Recomendo o Dr. Laerte para quem busca um médico comprometido. A atenção individualizada faz toda a diferença.",
    name: "Fernanda S.",
    type: "Consulta presencial",
    stars: 5,
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const t = testimonials[current];

  return (
    <section className="section-space relative overflow-hidden bg-[#041438] text-white">
      {/* Fundo rotacionado em 180° com presença vibrante atrás do card em vidro */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/bg-pattern.webp"
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="h-full w-full rotate-180 scale-105 select-none object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_75%_at_50%_50%,rgba(6,27,73,0.58)_0%,rgba(4,18,52,0.88)_100%)]" />
      </div>
      <div className="cta-glow absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="container-page relative z-10">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#38BDF8]" aria-hidden="true" />
              <span className="eyebrow">Depoimentos</span>
              <span className="h-px w-8 bg-[#38BDF8]" aria-hidden="true" />
            </div>
            <h2 className="section-title mt-3">
              O que dizem os <span className="text-[#38BDF8]">pacientes</span>.
            </h2>
            <p className="mt-2 text-sm text-white/75">
              Relatos de quem viveu a experiência do atendimento.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 flex justify-center">
          <Reveal delay={0.1} className="w-full max-w-3xl">
            <div className="relative rounded-2xl border border-[#38BDF8]/25 bg-[#061D4F]/72 p-8 text-center shadow-[0_24px_60px_-14px_rgba(2,10,32,0.8)] backdrop-blur-xl sm:p-12">
              {/* Quote icon */}
              <div className="mx-auto mb-5 text-4xl font-serif text-[#38BDF8]/30">
                ❝
              </div>

              {/* Stars */}
              <div className="mb-5 flex justify-center gap-1 text-amber-400">
                {[...Array(t.stars)].map((_, i) => (
                  <span key={i} className="text-lg">
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-base font-normal leading-[1.8] text-white/90 sm:text-lg">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="mt-6">
                <cite className="block not-italic font-bold text-white">
                  {t.name}
                </cite>
                <span className="mt-1 block text-xs text-white/60">
                  {t.type}
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            aria-label="Depoimento anterior"
            onClick={() =>
              setCurrent((c) =>
                c === 0 ? testimonials.length - 1 : c - 1,
              )
            }
            className="grid size-10 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:bg-white/10"
          >
            <span className="text-lg leading-none">‹</span>
          </button>

          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Depoimento ${i + 1}`}
                onClick={() => setCurrent(i)}
                className={
                  i === current
                    ? "h-2 w-6 rounded-full bg-[#38BDF8] transition-all"
                    : "size-2 rounded-full bg-white/30 transition-all hover:bg-white/50"
                }
              />
            ))}
          </div>

          <button
            aria-label="Próximo depoimento"
            onClick={() =>
              setCurrent((c) =>
                c === testimonials.length - 1 ? 0 : c + 1,
              )
            }
            className="grid size-10 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:bg-white/10"
          >
            <span className="text-lg leading-none">›</span>
          </button>
        </div>
      </div>
    </section>
  );
}
