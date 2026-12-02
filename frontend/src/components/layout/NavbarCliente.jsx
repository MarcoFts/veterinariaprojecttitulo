// src/components/layout/NavbarCliente.jsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import {
  CalendarDays,
  CalendarPlus,
  Home,
  LogOut,
  Menu,
  PawPrint,
  PlusCircle,
  UserCircle2,
  X,
} from "lucide-react";
import { logout } from "../../auth";
import { useAuth } from "../../context/AuthContext";
import NotificationBell from "../notifications/NotificationBell";
import VetyonMark from "./VetyonMark";

const navLinks = [
  { label: "Inicio", href: "/cliente/home", icon: Home },
  { label: "Mis citas", href: "/cliente/citas", icon: CalendarDays },
  { label: "Agendar", href: "/cliente/agendar", icon: CalendarPlus },
  { label: "Mis mascotas", href: "/cliente/mis-mascotas", icon: PawPrint },
  { label: "Registrar", href: "/cliente/mascotas", icon: PlusCircle },
];

export default function NavbarCliente() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [openUserMenu, setOpenUserMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenUserMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href) => location.pathname === href;

  const handleLogout = () => {
    logout();
    setOpenUserMenu(false);
    setMobileMenuOpen(false);
    navigate("/login", { replace: true });
  };

  const handleGoPerfil = () => {
    setOpenUserMenu(false);
    setMobileMenuOpen(false);
    navigate("/cliente/perfil");
  };

  const displayName = user?.nombre || user?.name || "Mi cuenta";

  return (
    <header className="sticky top-0 z-40 bg-[#F6FBFC]/95 backdrop-blur-sm border-b border-[#CBE3E8]">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Marca */}
        <Link
          to="/cliente/home"
          className="flex items-center gap-2.5 text-[#0B2A33] hover:opacity-85 transition-opacity shrink-0"
        >
          <VetyonMark size={28} />
          <div className="leading-tight">
            <p className="font-editorial text-lg font-medium tracking-[-0.02em] text-[#0B2A33]">
              Vetyon
            </p>
            <p className="text-[11px] text-[#3A5E68] -mt-0.5">Portal cliente</p>
          </div>
        </Link>

        {/* Navegación desktop */}
        <ul className="hidden lg:flex items-center gap-1 text-sm">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={`px-3.5 py-2 rounded-full inline-flex items-center gap-1.5 font-medium transition-colors ${
                    active
                      ? "bg-[#E7F4F6] text-[#0B2A33] border border-[#CBE3E8]"
                      : "text-[#3A5E68] hover:text-[#0B2A33] hover:bg-[#E7F4F6]/60"
                  }`}
                >
                  <Icon className="h-4 w-4 text-[#0E7490]" strokeWidth={1.75} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Acciones derecha */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/cliente/agendar"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0E7490] hover:bg-[#0B5E75] px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors"
          >
            Reservar hora
          </Link>

          <NotificationBell />

          {/* Menú usuario */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setOpenUserMenu((prev) => !prev)}
              aria-expanded={openUserMenu}
              className="flex items-center gap-2 rounded-full border border-[#CBE3E8] bg-white hover:bg-[#E7F4F6]/70 px-2.5 py-1.5 text-sm transition-colors"
            >
              <div className="h-7 w-7 rounded-full bg-[#E7F4F6] flex items-center justify-center">
                <UserCircle2
                  className="h-4 w-4 text-[#0E7490]"
                  strokeWidth={1.75}
                />
              </div>
              <span className="hidden md:inline max-w-[120px] truncate text-xs font-medium text-[#0B2A33]">
                {displayName}
              </span>
            </button>

            {openUserMenu && (
              <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-[#CBE3E8] shadow-lg overflow-hidden z-50">
                <div className="py-1.5">
                  <button
                    type="button"
                    onClick={handleGoPerfil}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[#0B2A33] text-sm font-medium hover:bg-[#F6FBFC] transition-colors"
                  >
                    <UserCircle2
                      className="h-4 w-4 text-[#0E7490]"
                      strokeWidth={1.75}
                    />
                    <span>Mi perfil y MFA</span>
                  </button>

                  <div className="h-px bg-[#CBE3E8] my-1" />

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-red-700 text-sm font-medium hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="h-4 w-4" strokeWidth={1.75} />
                    <span>Cerrar sesión</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Botón menú móvil */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="lg:hidden p-2 rounded-lg text-[#0B2A33] hover:bg-[#E7F4F6] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </nav>

      {/* Navegación móvil */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F6FBFC] border-t border-[#CBE3E8] px-4 py-4 space-y-1">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#E7F4F6] text-[#0B2A33] border border-[#CBE3E8]"
                    : "text-[#3A5E68] hover:bg-[#E7F4F6]/60 hover:text-[#0B2A33]"
                }`}
              >
                <Icon className="h-4 w-4 text-[#0E7490]" strokeWidth={1.75} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
