// src/components/layout/LayoutVet.jsx
import React, { useState } from "react";
import SidebarVet from "./SidebarVet";
import NotificationBell from "../notifications/NotificationBell";
import MfaGraceBanner from "../mfa/MfaGraceBanner";
import { Menu, Stethoscope } from "lucide-react";

export default function LayoutVet({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="vetyon-landing h-screen bg-[#F6FBFC] text-[#0B2A33] flex overflow-hidden antialiased">
      {/* Sidebar desktop + drawer móvil */}
      <SidebarVet
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Contenido */}
      <main className="flex-1 overflow-y-auto">
        <MfaGraceBanner profilePath="/veterinario/perfil" />

        <div className="sticky top-0 z-30 border-b border-[#CBE3E8] bg-[#F6FBFC]/95 backdrop-blur-sm">
          <div className="px-4 md:px-8 h-16 flex items-center">
            <div className="max-w-6xl mx-auto w-full flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Abrir menú veterinario"
                  className="md:hidden p-2 rounded-lg text-[#0B2A33] hover:bg-[#E7F4F6] transition-colors"
                >
                  <Menu className="h-5 w-5" strokeWidth={1.75} />
                </button>

                <div className="h-9 w-9 rounded-xl bg-[#E7F4F6] border border-[#CBE3E8] flex items-center justify-center">
                  <Stethoscope
                    className="h-4 w-4 text-[#0E7490]"
                    strokeWidth={1.75}
                  />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-[#0B2A33]">
                    Panel veterinario
                  </p>
                  <p className="text-xs text-[#3A5E68] -mt-0.5">
                    Agenda, pacientes y fichas clínicas
                  </p>
                </div>
              </div>

              <NotificationBell />
            </div>
          </div>
        </div>

        <div className="px-4 md:px-8 py-6">
          <div className="max-w-6xl mx-auto">{children}</div>
        </div>
      </main>
    </div>
  );
}
