import { services } from "../config/clinic";
import { useAppointment } from "./appointment-provider";
import { Reveal } from "./reveal";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { WhatsAppGlyph } from "./whatsapp-glyph";

const serviceDetails: Record<string, string[]> = {
  consultorio: [
    "Escuta detalhada do histórico e das queixas",
    "Exame clínico e avaliação do estado geral",
    "Orientações claras sobre os próximos passos",
  ],
  telemedicina: [
    "Consultas online flexíveis e acessíveis",
    "Revisão de exames e orientações à distância",
    "Suporte humanizado por vídeo",
  ],
  "avaliacao-medica": [
    "Revisão de histórico e exames prévios",
    "Investigação diagnóstica individualizada",
    "Encaminhamento especializado quando necessário",
  ],
  acompanhamento: [
    "Plano terapêutico adaptado à sua rotina",
    "Monitoramento de evolução clínica",
    "Canal de suporte para orientações",
  ],
};

export function Services() {
  const { requestAppointment } = useAppointment();

  return (
    <section id="atuacoes" className="section-space relative overflow-hidden bg-[#041438] text-white">
      {/* Plano de fundo orientado para o canto superior direito, valorizando os cards em vidro */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/bg-pattern.webp"
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="h-full w-full select-none object-cover object-[85%_18%] opacity-70"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,20,56,0.86)_0%,rgba(6,27,73,0.52)_50%,rgba(4,20,56,0.9)_100%)]" />
      </div>

      <div className="container-page relative z-10">
        <Reveal>
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="eyebrow">02</span>
            <span className="h-px w-8 bg-[#38BDF8]/60" aria-hidden="true" />
            <span className="eyebrow">Atuações</span>
          </div>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="section-title">
              Atuações e{"\n"}serviços oferecidos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-[0.9375rem]">
              A Clínica Médica requer atualização constante e os pacientes
              precisam de atendimento personalizado. Nosso empenho é aliar
              ciência e cuidado centrado na pessoa.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const details = serviceDetails[service.id] ?? [];

            return (
              <Reveal key={service.id} delay={index * 0.06} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-[#38BDF8]/20 bg-[#061D4F]/72 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#38BDF8]/55 hover:bg-[#082666]/82 hover:shadow-[0_22px_50px_-14px_rgba(56,189,248,0.28)]">
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8] ring-1 ring-[#38BDF8]/30 transition-colors group-hover:bg-[#38BDF8] group-hover:text-[#061B49]">
                      <Icon name={service.icon} className="size-5" strokeWidth={1.85} />
                    </span>
                    <span className="text-xs font-bold text-[#7DD3FC]/70">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[1.0625rem] font-bold tracking-[-0.01em] text-white">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-[0.8125rem] leading-[1.65] text-white/75">
                    {service.description}
                  </p>

                  {details.length > 0 && (
                    <>
                      <div className="my-4 h-px bg-white/10" aria-hidden="true" />
                      <ul className="space-y-2">
                        {details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2 text-[0.8125rem] leading-snug text-white/85"
                          >
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <div className="relative mt-12 overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#061B49]/80 px-6 py-7 text-white shadow-[0_20px_48px_-16px_rgba(2,10,32,0.75)] backdrop-blur-xl sm:px-9 sm:py-8">
            <img
              src="/images/bg-pattern.webp"
              alt=""
              aria-hidden="true"
              width={1672}
              height={941}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[12%_70%] opacity-65"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(4,18,52,0.82)_0%,rgba(6,27,73,0.58)_55%,rgba(4,18,52,0.84)_100%)]"
            />
            <div className="relative flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
              <div>
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                  Atendimento presencial e online
                </p>
                <p className="mt-1 text-base font-semibold text-white sm:text-lg">
                  Agende sua consulta ou tire dúvidas pelo WhatsApp.
                </p>
              </div>
              <Button
                variant="primary"
                size="md"
                pill
                onClick={requestAppointment}
                className="shrink-0 bg-[#38BDF8] px-7 font-bold text-[#061B49] shadow-[0_10px_24px_-6px_rgba(56,189,248,0.55)] hover:bg-[#7DD3FC] focus-visible:ring-[#38BDF8] focus-visible:ring-offset-[#061B49]"
              >
                <WhatsAppGlyph className="size-4" />
                Fale Conosco
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
