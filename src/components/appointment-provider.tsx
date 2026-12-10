import { MessageCircle } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getWhatsAppUrl } from "../config/clinic";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "./ui/dialog";
import { Button, buttonVariants } from "./ui/button";

interface AppointmentContextValue {
  requestAppointment: () => void;
}

const AppointmentContext = createContext<AppointmentContextValue | null>(null);

/**
 * Centraliza a conversão para o WhatsApp.
 * Sem número configurado, abre um aviso honesto em vez de simular o agendamento.
 */
export function AppointmentProvider({ children }: { children: ReactNode }) {
  const [noticeOpen, setNoticeOpen] = useState(false);

  const requestAppointment = useCallback(() => {
    const url = getWhatsAppUrl();

    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    setNoticeOpen(true);
  }, []);

  const value = useMemo<AppointmentContextValue>(
    () => ({ requestAppointment }),
    [requestAppointment],
  );

  return (
    <AppointmentContext.Provider value={value}>
      {children}

      <Dialog open={noticeOpen} onOpenChange={setNoticeOpen}>
        <DialogContent>
          <span className="grid size-12 place-items-center rounded-full bg-[#38BDF8]/15 text-[#38BDF8] ring-1 ring-[#38BDF8]/25">
            <MessageCircle className="size-5" aria-hidden="true" />
          </span>

          <DialogTitle className="mt-5 font-hero-display">Agendamento em configuração</DialogTitle>
          <DialogDescription>
            O canal de agendamento pelo WhatsApp será disponibilizado em breve. Assim que o
            número oficial for confirmado, todos os botões desta página passarão a abrir a
            conversa automaticamente.
          </DialogDescription>

          <div className="mt-5 rounded-card border border-[#38BDF8]/20 bg-white/[0.06] p-4 text-sm leading-relaxed text-white/80">
            Enquanto isso, consulte nesta página as informações sobre as consultas, as
            modalidades de atendimento e as perguntas frequentes.
          </div>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <DialogClose asChild>
              <Button variant="ghost" size="sm" pill className="text-white/80 hover:bg-white/10 hover:text-white">
                Entendi
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <a
                href="#atendimentos"
                className={buttonVariants({
                  variant: "primary",
                  size: "sm",
                  pill: true,
                  className: "bg-[#38BDF8] font-bold text-[#061B49] hover:bg-[#7DD3FC]",
                })}
              >
                Ver atendimentos
              </a>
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
