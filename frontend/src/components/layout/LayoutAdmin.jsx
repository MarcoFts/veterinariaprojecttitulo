// src/components/layout/LayoutAdmin.jsx
import { useState } from "react";
import { Outlet } from "react-router-dom";
import SidebarAdmin from "./SidebarAdmin";
import NotificationBell from "../notifications/NotificationBell";
import MfaGraceBanner from "../mfa/MfaGraceBanner";
import { Menu, ShieldCheck } from "lucide-react";

export default function LayoutAdmin() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="vetyon-landing h-screen bg-[#F6FBFC] text-[#0B2A33] flex overflow-hidden antialiased">
      {/* Sidebar desktop + drawer móvil */}
      <SidebarAdmin
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Contenido */}
      <main className="flex-1 overflow-y-auto">
        <MfaGraceBanner profilePath="/admin/perfil" />

        <div className="sticky top-0 z-30 border-b border-[#CBE3E8] bg-[#F6FBFC]/95 backdrop-blur-sm">
          <div className="px-4 md:px-8 h-16 flex items-center">
            <div className="max-w-6xl mx-auto w-full flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Abrir menú de administración"
                  className="md:hidden p-2 rounded-lg text-[#0B2A33] hover:bg-[#E7F4F6] transition-colors"
                >
                  <Menu className="h-5 w-5" strokeWidth={1.75} />
                </button>

                <div className="h-9 w-9 rounded-xl bg-[#0B2A33] flex items-center justify-center">
                  <ShieldCheck
                    className="h-4 w-4 text-[#67E8F9]"
                    strokeWidth={1.75}
                  />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-[#0B2A33]">
                    Consola de administración
                  </p>
                  <p className="text-xs text-[#3A5E68] -mt-0.5">
                    Control operativo, inventario y seguridad MFA
                  </p>
                </div>
              </div>

              <NotificationBell />
            </div>
          </div>
        </div>

        <div className="px-4 md:px-8 py-6">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
