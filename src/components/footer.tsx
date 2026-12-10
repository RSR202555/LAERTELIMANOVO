import { ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import {
  clinic,
  getWhatsAppUrl,
  navItems,
} from "../config/clinic";
import { useAppointment } from "./appointment-provider";
import { Logo } from "./logo";
import { Button } from "./ui/button";

export function Footer() {
  const { requestAppointment } = useAppointment();
  const presencialUrl = getWhatsAppUrl("presencial");
  const onlineUrl = getWhatsAppUrl("online");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#38BDF8]/15 bg-[#030F2B] text-white">
      <div className="container-page py-14">
        <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <Logo tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Atendimento médico em Dor e Performance — presencial em {clinic.city} e consultoria
              online.
            </p>
            <a
              href={clinic.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 flex items-start gap-2 text-sm text-white/75 transition-colors hover:text-[#38BDF8]"
            >
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <span>
                {clinic.address.street} — {clinic.address.district}, {clinic.city} —{" "}
                {clinic.stateCode}
              </span>
            </a>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-[#38BDF8]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              Atendimento
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {clinic.consultationTypes.map((type) => (
                <li key={type}>{type}</li>
              ))}
              <li>Presencial e online</li>
              <li>Agendamento pelo WhatsApp</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              Contato
            </h2>

            <div className="mt-4 flex flex-col gap-2">
              {presencialUrl && (
                <a
                  href={presencialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] transition-colors hover:text-[#7DD3FC]"
                >
                  WhatsApp Presencial
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              )}
              {onlineUrl && (
                <a
                  href={onlineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7DD3FC] transition-colors hover:text-white"
                >
                  WhatsApp Consultoria Online
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              )}
              <a
                href={clinic.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition-colors hover:text-[#38BDF8]"
              >
                Instagram ({clinic.instagramHandle})
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>

            <Button
              variant="primary"
              size="sm"
              pill
              className="mt-4 bg-[#38BDF8] font-bold text-[#061B49] shadow-[0_8px_22px_-6px_rgba(56,189,248,0.45)] hover:bg-[#7DD3FC]"
              onClick={requestAppointment}
            >
              Agendamento
            </Button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {clinic.doctorName}. Todos os direitos reservados.
          </p>
          {clinic.crm ? (
            <p>CRM {clinic.crm}</p>
          ) : (
            <p>Conteúdo informativo — não substitui consulta médica.</p>
          )}
        </div>

        <details className="group mt-5 border-t border-white/10 pt-5 text-xs text-white/60">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 font-medium text-white/80 transition-colors hover:text-[#38BDF8] [&::-webkit-details-marker]:hidden">
            Política de privacidade
            <ChevronDown
              className="size-3.5 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 max-w-3xl leading-[1.8] text-white/65">
            Este site não possui formulários e não coleta dados pessoais automaticamente. Ao iniciar
            uma conversa pelo WhatsApp, as informações compartilhadas são utilizadas apenas para
            responder ao contato e organizar o atendimento. Nenhum dado é vendido ou compartilhado
            com terceiros. Para solicitar informações sobre o tratamento dos seus dados, utilize o
            canal de contato informado nesta página.
          </p>
        </details>
      </div>
    </footer>
  );
}
