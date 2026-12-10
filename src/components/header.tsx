import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { isWhatsAppConfigured, navItems } from "../config/clinic";
import { useActiveSection } from "../hooks/use-active-section";
import { useScrolled } from "../hooks/use-scrolled";
import { cn } from "../lib/utils";
import { useAppointment } from "./appointment-provider";
import { Logo } from "./logo";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogSheet,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

const SECTION_IDS = navItems.map((item) => item.id);

export function Header() {
  const scrolled = useScrolled();
  const activeSection = useActiveSection(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const { requestAppointment } = useAppointment();
  const appointmentLabel = isWhatsAppConfigured() ? "Agendamento" : "Agendamento";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        scrolled ? "px-3 pt-3 sm:px-6 sm:pt-3.5" : "px-0 pt-1.5",
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-[1140px] items-center justify-between gap-4 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled
            ? "h-[60px] rounded-full border border-[#38BDF8]/25 bg-[#051842]/82 px-4 shadow-[0_16px_42px_-12px_rgba(2,10,32,0.75)] backdrop-blur-xl sm:h-[64px] sm:px-7"
            : "h-[68px] rounded-full border border-transparent bg-transparent px-5 sm:px-8",
        )}
      >
        <Logo tone="light" />

        <div className="flex items-center gap-5 lg:gap-7">
          <nav
            aria-label="Navegação principal"
            className={cn(
              "hidden rounded-full p-1 transition-all duration-300 lg:block",
              scrolled
                ? "border border-[#38BDF8]/20 bg-white/[0.06]"
                : "border border-white/15 bg-white/[0.07] backdrop-blur-md",
            )}
          >
            <ul className="flex items-center gap-0.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "inline-flex items-center rounded-full px-4 py-1.5 text-[0.84375rem] tracking-[-0.005em] transition-all duration-200 focus-visible:rounded-full",
                        isActive
                          ? "bg-[#38BDF8]/18 font-semibold text-white ring-1 ring-[#38BDF8]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                          : "font-medium text-white/75 hover:bg-white/[0.08] hover:text-white",
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <Button
              variant="primary"
              size="sm"
              pill
              onClick={requestAppointment}
              className={cn(
                "hidden sm:inline-flex",
                scrolled
                  ? "bg-[#38BDF8] font-bold text-[#061B49] shadow-[0_8px_22px_-6px_rgba(56,189,248,0.5)] hover:bg-[#7DD3FC]"
                  : "bg-[#0869D8] font-semibold text-white ring-1 ring-[#38BDF8]/40 shadow-[0_8px_24px_-6px_rgba(8,105,216,0.65)] hover:bg-[#1479EC]",
              )}
            >
              {appointmentLabel}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Button>

            <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label="Abrir menu de navegação"
                  className={cn(
                    "inline-flex size-10 items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] lg:hidden",
                    scrolled
                      ? "border-[#38BDF8]/25 bg-white/[0.08] text-white hover:bg-white/15"
                      : "border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
                  )}
                >
                  <Menu className="size-5" aria-hidden="true" />
                </button>
              </DialogTrigger>

              <DialogSheet>
                <DialogTitle className="sr-only">Menu de navegação</DialogTitle>
                <DialogDescription className="sr-only">
                  Navegue pelas seções do site do Dr. Laerte Lima.
                </DialogDescription>

                <div className="flex items-center justify-between">
                  <Logo tone="light" />
                  <DialogClose asChild>
                    <button
                      type="button"
                      aria-label="Fechar menu"
                      className="inline-flex size-11 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      <X className="size-5" aria-hidden="true" />
                    </button>
                  </DialogClose>
                </div>

                <nav aria-label="Navegação mobile" className="mt-10">
                  <ul className="flex flex-col">
                    {navItems.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="flex min-h-[48px] items-center justify-between border-b border-white/10 py-3.5 text-base font-medium text-white/85 transition-colors hover:text-[#38BDF8]"
                        >
                          {item.label}
                          <ArrowUpRight className="size-4 text-[#38BDF8]/70" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-auto pt-8">
                  <Button
                    variant="primary"
                    size="lg"
                    pill
                    full
                    className="bg-[#38BDF8] font-bold text-[#061B49] shadow-[0_10px_28px_-8px_rgba(56,189,248,0.55)] hover:bg-[#7DD3FC]"
                    onClick={() => {
                      setMenuOpen(false);
                      requestAppointment();
                    }}
                  >
                    {appointmentLabel}
                  </Button>
                  <p className="mt-3 text-center text-xs leading-relaxed text-white/65">
                    Atendimento presencial em Alagoinhas e consultas online.
                  </p>
                </div>
              </DialogSheet>
            </Dialog>
          </div>
        </div>
      </div>
    </header>
  );
}
