import { isWhatsAppConfigured } from "../config/clinic";
import { useAppointment } from "./appointment-provider";
import { WhatsAppGlyph } from "./whatsapp-glyph";

export function WhatsAppButton() {
  const { requestAppointment } = useAppointment();
  const configured = isWhatsAppConfigured();
  const label = configured ? "Agendar consulta pelo WhatsApp" : "Informações sobre agendamento";

  return (
    <div className="group fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-[#38BDF8]/30 bg-[#051842]/90 px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 sm:block"
      >
        {configured ? "Agendar pelo WhatsApp" : "Informações de agendamento"}
      </span>

      <button
        type="button"
        onClick={requestAppointment}
        aria-label={label}
        className="relative inline-flex size-14 items-center justify-center rounded-full bg-[#38BDF8] text-[#061B49] shadow-[0_8px_28px_rgba(56,189,248,0.55)] ring-2 ring-white/20 transition-[transform,box-shadow,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:bg-[#7DD3FC] hover:shadow-[0_10px_34px_rgba(56,189,248,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#041438] active:scale-95 motion-reduce:transform-none"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#38BDF8] pulse-ring motion-reduce:hidden"
        />
        <WhatsAppGlyph className="relative size-7" />
      </button>
    </div>
  );
}
