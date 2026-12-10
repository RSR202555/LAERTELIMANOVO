import { LazyMotion, domAnimation } from "framer-motion";
import { About } from "./components/about";
import { AppointmentProvider } from "./components/appointment-provider";
import { Attendance } from "./components/attendance";
import { Commitment } from "./components/commitment";
import { Faq } from "./components/faq";
import { FinalCta } from "./components/final-cta";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { Hero } from "./components/hero";
import { ScrollProgress } from "./components/scroll-progress";
import { Services } from "./components/services";
import { Testimonials } from "./components/testimonials";
import { Welcome } from "./components/welcome";
import { WhatsAppButton } from "./components/whatsapp-button";

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <AppointmentProvider>
        <ScrollProgress />
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[6px] focus:bg-brand focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          Ir para o conteúdo
        </a>

        <Header />

        <main id="conteudo" className="scroll-mt-20">
          <Hero />
          <Welcome />
          <Services />
          <About />
          <Attendance />
          <Commitment />
          <Testimonials />
          <Faq />
          <FinalCta />
        </main>

        <Footer />
        <WhatsAppButton />
      </AppointmentProvider>
    </LazyMotion>
  );
}
