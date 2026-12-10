import { ArrowUpRight, MapPin, Video } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { clinic, getWhatsAppUrl, type WhatsAppModality } from "../config/clinic";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { WhatsAppGlyph } from "./whatsapp-glyph";

interface AppointmentContextValue {
  requestAppointment: () => void;
  openWhatsApp: (modality: WhatsAppModality) => void;
}

const AppointmentContext = createContext<AppointmentContextValue | null>(null);

/**
 * Centraliza a conversão para os canais oficiais de WhatsApp
 * (Atendimento Presencial e Consultoria Online).
 */
export function AppointmentProvider({ children }: { children: ReactNode }) {
  const [pickerOpen, setPickerOpen] = useState(false);

  const requestAppointment = useCallback(() => {
    setPickerOpen(true);
  }, []);

  const openWhatsApp = useCallback((modality: WhatsAppModality) => {
    const url = getWhatsAppUrl(modality);
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }, []);

  const value = useMemo<AppointmentContextValue>(
    () => ({ requestAppointment, openWhatsApp }),
    [requestAppointment, openWhatsApp],
  );

  const presencialUrl = getWhatsAppUrl("presencial") ?? "#";
  const onlineUrl = getWhatsAppUrl("online") ?? "#";

  return (
    <AppointmentContext.Provider value={value}>
      {children}

      <Dialog open={pickerOpen} onOpenChange={setPickerOpen}>
        <DialogContent>
          <span className="grid size-12 place-items-center rounded-full bg-[#38BDF8]/15 text-[#38BDF8] ring-1 ring-[#38BDF8]/30">
            <WhatsAppGlyph className="size-6" />
          </span>

          <DialogTitle className="mt-5 font-hero-display">
            Escolha a modalidade de atendimento
          </DialogTitle>
          <DialogDescription>
            Selecione o canal pelo qual deseja iniciar seu atendimento no WhatsApp com a equipe do{" "}
            {clinic.doctorName}.
          </DialogDescription>

          <div className="mt-5 space-y-3">
            <a
              href={presencialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setPickerOpen(false)}
              className="group flex items-center justify-between gap-4 rounded-xl border border-[#38BDF8]/30 bg-[linear-gradient(135deg,rgba(8,105,216,0.28)_0%,rgba(6,27,73,0.75)_100%)] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:shadow-[0_12px_28px_-8px_rgba(56,189,248,0.35)]"
            >
              <div className="flex items-center gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#38BDF8]/20 text-[#38BDF8] ring-1 ring-[#38BDF8]/35">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">
                    {clinic.whatsappChannels.presencial.label}
                  </p>
                  <p className="mt-0.5 text-xs text-white/75">
                    {clinic.whatsappChannels.presencial.detail}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="size-4 shrink-0 text-[#38BDF8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={onlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setPickerOpen(false)}
              className="group flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/[0.06] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/65 hover:bg-white/[0.1]"
            >
              <div className="flex items-center gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-[#7DD3FC] ring-1 ring-white/20">
                  <Video className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">
                    {clinic.whatsappChannels.online.label}
                  </p>
                  <p className="mt-0.5 text-xs text-white/75">
                    {clinic.whatsappChannels.online.detail}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="size-4 shrink-0 text-[#7DD3FC] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-5 flex justify-end">
            <DialogClose asChild>
              <Button variant="ghost" size="sm" pill className="text-white/75 hover:bg-white/10 hover:text-white">
                Fechar
              </Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </AppointmentContext.Provider>
  );
}

export function useAppointment(): AppointmentContextValue {
  const context = useContext(AppointmentContext);

  if (!context) {
    throw new Error("useAppointment deve ser usado dentro de AppointmentProvider.");
  }

  return context;
}
