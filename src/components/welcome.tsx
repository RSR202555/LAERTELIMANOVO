import { Reveal } from "./reveal";

export function Welcome() {
  return (
    <section className="relative flex min-h-[85dvh] items-center overflow-hidden bg-[#061B49] py-24 text-white sm:py-32">
      {/* Plano de fundo espelhado horizontalmente com brilho vibrante nas bordas */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/bg-pattern.webp"
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="h-full w-full -scale-x-100 select-none object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_50%,rgba(6,27,73,0.68)_0%,rgba(6,27,73,0.38)_65%,rgba(4,18,52,0.82)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#061B49] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#041438] to-transparent" />
      </div>
      <div className="container-narrow relative">
        <div className="rounded-3xl border border-[#38BDF8]/20 bg-[#051946]/68 px-6 py-12 text-center shadow-[0_24px_64px_-16px_rgba(2,10,32,0.8)] backdrop-blur-xl sm:px-12 sm:py-16">
          <Reveal>
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-7 bg-[#38BDF8]" aria-hidden="true" />
              <p className="eyebrow">Acolhimento e dedicação</p>
              <span className="h-px w-7 bg-[#38BDF8]" aria-hidden="true" />
            </div>
            <h2 className="section-title mt-3.5">
              Sejam bem-vindos
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 text-[0.9375rem] leading-[1.85] text-white/90 sm:text-base lg:text-[1.0625rem]">
              <p>
                Este espaço foi criado com muita dedicação e tem o objetivo principal de ser um
                meio de fácil contato entre o Dr. Laerte Lima e seus pacientes; além de um local
                com fonte de informação e divulgação da saúde e do bem-estar.
              </p>
              <p>
                Cada pessoa tem uma história, necessidades e objetivos próprios. Por isso,
                considero fundamental compreender o contexto de cada paciente, realizar uma
                avaliação cuidadosa e conduzir o cuidado de maneira individualizada.
              </p>
              <p>
                Minha proposta é oferecer um atendimento pautado na escuta, na responsabilidade e
                na busca por decisões que façam sentido para a realidade de cada pessoa.
              </p>
              <p className="font-medium text-[#BAE6FD]">
                Cuidar não é apenas olhar para uma queixa, mas compreender a pessoa por trás dela
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mx-auto mt-10 h-px w-32 bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent" aria-hidden="true" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
