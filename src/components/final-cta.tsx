import { clinic, getWhatsAppUrl } from "../config/clinic";
import { InstagramGlyph } from "./instagram-glyph";
import { Reveal } from "./reveal";
import { Button } from "./ui/button";
import { WhatsAppGlyph } from "./whatsapp-glyph";

export function FinalCta() {
  const presencialUrl = getWhatsAppUrl("presencial") ?? "#";
  const onlineUrl = getWhatsAppUrl("online") ?? "#";

  return (
    <section
      id="contato"
      className="relative flex min-h-[75dvh] items-center overflow-hidden bg-[#061B49] py-24 text-white sm:py-32"
    >
      {/* Fechamento panorâmico em tela cheia com brilho vibrante igual ao hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/bg-pattern.webp"
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="h-full w-full select-none object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_60%_at_50%_50%,rgba(6,27,73,0.75)_0%,rgba(6,27,73,0.45)_65%,rgba(4,18,52,0.86)_100%)]" />
      </div>
      <div aria-hidden="true" className="cta-glow absolute inset-0 opacity-65" />

      <div className="container-page relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-7 bg-[#38BDF8]" aria-hidden="true" />
              <p className="eyebrow">Contato e Agendamento</p>
              <span className="h-px w-7 bg-[#38BDF8]" aria-hidden="true" />
            </div>

            <h2 className="section-title mt-3.5">
              Cuide da sua saúde com atenção e acompanhamento médico.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Entre em contato e saiba mais sobre as consultas e modalidades de atendimento
              disponíveis.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  pill
                  href={presencialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#38BDF8] px-7 font-bold text-[#061B49] shadow-[0_12px_30px_-8px_rgba(56,189,248,0.6)] hover:bg-[#7DD3FC] focus-visible:ring-[#38BDF8] focus-visible:ring-offset-[#061B49]"
                >
                  <WhatsAppGlyph className="size-5" />
                  WhatsApp Presencial
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  pill
                  href={onlineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-[#38BDF8]/40 bg-white/[0.08] px-7 font-semibold text-white backdrop-blur-md hover:border-[#38BDF8] hover:bg-white/15 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-[#061B49]"
                >
                  <WhatsAppGlyph className="size-5 text-[#38BDF8]" />
                  Consultoria Online
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  pill
                  href={clinic.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-white/25 bg-white/[0.06] px-7 font-semibold text-white backdrop-blur-md hover:border-[#38BDF8] hover:bg-white/15 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-[#061B49]"
                >
                  <InstagramGlyph className="size-5 text-[#38BDF8]" />
                  Instagram
                </Button>
              </div>
              <p className="text-xs text-white/75">
                Atendimento presencial em {clinic.city} ({clinic.stateCode}) e consultoria online.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
