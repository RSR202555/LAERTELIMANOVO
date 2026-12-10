import { clinic } from "../config/clinic";
import { useAppointment } from "./appointment-provider";
import { Reveal } from "./reveal";
import { Button } from "./ui/button";

export function About() {
  const { requestAppointment } = useAppointment();

  return (
    <section
      id="sobre"
      className="relative flex min-h-[90dvh] items-center overflow-hidden bg-[#061B49] py-20 text-white sm:py-28"
    >
      {/* Plano de fundo invertido verticalmente, destacando as curvas luminosas atrás do retrato */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/bg-pattern.webp"
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="h-full w-full -scale-y-100 select-none object-cover object-[78%_30%] opacity-75"
        />
        <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(4,18,52,0.88)_0%,rgba(6,27,73,0.68)_48%,rgba(6,27,73,0.28)_100%)]" />
      </div>
      <div className="cta-glow absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#38BDF8]" aria-hidden="true" />
              <p className="eyebrow">Médico Clínico Geral</p>
            </div>
            <h2 className="section-title mt-3 text-[clamp(2rem,4vw,3rem)]">
              {clinic.doctorName}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 text-[0.9375rem] leading-[1.8] text-white/90">
              {clinic.professionalBiography ? (
                <p>{clinic.professionalBiography}</p>
              ) : (
                <>
                  <p>
                    O cuidado começa pela escuta. Cada consulta é conduzida com
                    atenção ao histórico, às queixas e ao contexto de vida de cada
                    paciente — para que as orientações façam sentido no dia a dia.
                  </p>
                  <p>
                    Minha missão como médico não é tratar doenças, mas sim cuidar de
                    pessoas nesse caminho de recuperação da saúde. Cada pessoa tem
                    uma realidade diferente, com características próprias e objetivos
                    únicos, desta forma, individualizar o tratamento é fundamental!
                  </p>
                  <p>
                    As consultas acontecem presencialmente em {clinic.city} e também na
                    modalidade online, para quem está fora da cidade ou prefere o
                    acompanhamento à distância com total segurança.
                  </p>
                </>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8">
              <Button
                variant="primary"
                size="md"
                pill
                onClick={requestAppointment}
                className="bg-[#38BDF8] px-7 font-bold text-[#061B49] shadow-[0_10px_28px_-8px_rgba(56,189,248,0.55)] hover:bg-[#7DD3FC] focus-visible:ring-[#38BDF8] focus-visible:ring-offset-[#061B49]"
              >
                Sobre o agendamento
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[390px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#041438] shadow-[0_24px_50px_-14px_rgba(2,10,32,0.65)] ring-1 ring-[#38BDF8]/20">
              <img
                src={clinic.aboutPhoto}
                alt={`${clinic.doctorName} — Clínica Médica`}
                width={880}
                height={1100}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_12%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#061B49]/80 to-transparent"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
