import { clinic, isWhatsAppConfigured } from "../config/clinic";
import { useAppointment } from "./appointment-provider";
import { InstagramGlyph } from "./instagram-glyph";
import { WhatsAppGlyph } from "./whatsapp-glyph";

export function WhatsAppButton() {
  const { requestAppointment } = useAppointment();
  const configured = isWhatsAppConfigured();
  const label = configured ? "Agendar consulta pelo WhatsApp" : "Informações sobre agendamento";

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Botão flutuante do Instagram */}
      <div className="group/insta relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-[#38BDF8]/30 bg-[#051842]/92 px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover/insta:opacity-100 group-focus-within/insta:opacity-100 sm:block"
        >
          Instagram · {clinic.instagramHandle}
        </span>

        <a
          href={clinic.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Abrir Instagram ${clinic.instagramHandle}`}
          className="relative inline-flex size-12 items-center justify-center rounded-full border border-[#38BDF8]/35 bg-[#051842]/90 text-white shadow-[0_8px_24px_rgba(2,10,32,0.65)] backdrop-blur-xl transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:border-[#38BDF8] hover:bg-[#082B68] hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#041438] active:scale-95 motion-reduce:transform-none sm:size-[52px]"
        >
          <InstagramGlyph className="size-5 sm:size-[22px]" />
        </a>
      </div>

      {/* Botão flutuante do WhatsApp */}
      <div className="group/wpp relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-[#38BDF8]/30 bg-[#051842]/92 px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover/wpp:opacity-100 group-focus-within/wpp:opacity-100 sm:block"
        >
          {configured ? "Agendar pelo WhatsApp" : "Informações de agendamento"}
        </span>

        <button
          type="button"
          onClick={requestAppointment}
          aria-label={label}
          className="relative inline-flex size-14 items-center justify-center rounded-full bg-[#38BDF8] text-[#061B49] shadow-[0_8px_28px_rgba(56,189,248,0.55)] ring-2 ring-white/20 transition-[transform,box-shadow,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:bg-[#7DD3FC] hover:shadow-[0_10px_34px_rgba(56,189,248,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#041438] active:scale-95 motion-reduce:transform-none"
        >
          <WhatsAppGlyph className="relative size-7" />
        </button>
      </div>
    </div>
  );
}
