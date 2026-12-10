import { ArrowUpRight, Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { faqs } from "../config/clinic";
import { cn } from "../lib/utils";
import { useAppointment } from "./appointment-provider";
import { Reveal } from "./reveal";
import { Button } from "./ui/button";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { requestAppointment } = useAppointment();

  return (
    <section id="perguntas" className="section-space relative overflow-hidden bg-[#041438] text-white">
      {/* Plano de fundo focado no topo direito para contrastar com a lista de perguntas */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/bg-pattern.webp"
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="h-full w-full select-none object-cover object-[95%_20%] opacity-60"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,20,56,0.88)_0%,rgba(6,27,73,0.62)_50%,rgba(4,20,56,0.9)_100%)]" />
      </div>

      <div className="container-page relative z-10 grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#38BDF8]" aria-hidden="true" />
              <p className="eyebrow">Perguntas frequentes</p>
            </div>
            <h2 className="section-title mt-3">Dúvidas antes da consulta</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-[0.9375rem]">
              Reunimos algumas informações para ajudar você a entender como funciona o atendimento.
              Se ainda tiver dúvidas, entre em contato.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative mt-7 overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#061D4F]/78 p-6 text-white shadow-[0_18px_40px_-14px_rgba(2,10,32,0.7)] backdrop-blur-xl">
              <img
                src="/images/bg-pattern.webp"
                alt=""
                aria-hidden="true"
                width={1672}
                height={941}
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[95%_78%] opacity-50"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(6,27,73,0.85)_0%,rgba(8,43,104,0.72)_100%)]"
              />
              <div className="relative">
                <p className="text-sm font-bold text-white">Ainda com dúvidas?</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                  O contato pelo WhatsApp é o canal para informações sobre disponibilidade,
                  modalidades e preparo para a consulta.
                </p>
                <Button
                  variant="primary"
                  size="sm"
                  pill
                  className="mt-4 bg-[#38BDF8] font-bold text-[#061B49] shadow-[0_8px_22px_-6px_rgba(56,189,248,0.5)] hover:bg-[#7DD3FC] focus-visible:ring-[#38BDF8] focus-visible:ring-offset-[#061B49]"
                  onClick={requestAppointment}
                >
                  Falar sobre o atendimento
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const open = openIndex === index;

            return (
              <div
                key={faq.question}
                className={cn(
                  "rounded-xl border backdrop-blur-xl transition-all duration-200",
                  open
                    ? "border-[#38BDF8]/55 bg-[#08255E]/82 shadow-[0_14px_34px_-10px_rgba(56,189,248,0.22)]"
                    : "border-[#38BDF8]/18 bg-[#061D4F]/70 hover:border-[#38BDF8]/40",
                )}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-trigger-${index}`}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full items-center justify-between gap-5 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <span
                      className={cn(
                        "text-[0.9375rem] font-semibold leading-snug transition-colors",
                        open ? "text-white" : "text-white/90",
                      )}
                    >
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: open ? 45 : 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full border transition-colors",
                        open
                          ? "border-[#38BDF8] bg-[#38BDF8] text-[#061B49]"
                          : "border-[#38BDF8]/25 bg-white/[0.08] text-[#38BDF8]",
                      )}
                    >
                      <Plus className="size-4" aria-hidden="true" />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${index}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-white/10 px-5 py-4 text-sm leading-[1.75] text-white/80">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
