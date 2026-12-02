// src/components/layout/LayoutCliente.jsx
import React from "react";
import NavbarCliente from "./NavbarCliente";
import MfaGraceBanner from "../mfa/MfaGraceBanner";

export default function LayoutCliente({ children }) {
  return (
    <div className="vetyon-landing min-h-screen flex flex-col bg-[#F6FBFC] text-[#0B2A33] antialiased overflow-visible">
      <NavbarCliente />
      <MfaGraceBanner profilePath="/cliente/perfil" />

      <main className="flex-1 px-4 sm:px-6 py-7">
        <div className="max-w-6xl mx-auto w-full">{children}</div>
      </main>
    </div>
  );
}
