import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/montserrat";
import "./styles/globals.css";
import App from "./App";
import { clinic, isWhatsAppConfigured } from "./config/clinic";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Elemento raiz #root não encontrado.");
}

if (import.meta.env.DEV) {
  const pending: string[] = [];

  if (!isWhatsAppConfigured()) pending.push("whatsappNumber");
  if (!clinic.crm) pending.push("crm");
  if (!clinic.professionalBiography) pending.push("professionalBiography");
  if (!clinic.address.street) pending.push("address");
  if (!clinic.logo) pending.push("logo");
  if (!clinic.doctorPhoto) pending.push("doctorPhoto");

  if (pending.length > 0) {
    console.warn(
      `[clinic] Dados pendentes de confirmação em src/config/clinic.ts: ${pending.join(", ")}.`,
    );
  }
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
