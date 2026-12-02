// src/components/layout/SidebarAdmin.jsx
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ArrowLeftRight,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Package,
  ShieldCheck,
  UserCircle2,
  Users,
  X,
} from "lucide-react";
import { logout } from "../../auth";
import { useAuth } from "../../context/AuthContext";
import VetyonMark from "./VetyonMark";

const adminLinks = [
  { to: "/admin/home", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/inventario", label: "Inventario", icon: Package },
  { to: "/admin/motivos", label: "Motivos de consulta", icon: ClipboardList },
  { to: "/admin/movimientos", label: "Movimientos", icon: ArrowLeftRight },
  { to: "/admin/usuarios", label: "Usuarios", icon: Users },
  { to: "/admin/mfa", label: "Seguridad MFA", icon: ShieldCheck },
  { to: "/admin/perfil", label: "Mi perfil", icon: UserCircle2 },
];

export default function SidebarAdmin({ mobileOpen = false, onClose }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const cerrarSesion = () => {
    logout();
    if (onClose) onClose();
    navigate("/login", { replace: true });
  };

  const adminName = user?.nombre || user?.name || "Administrador";

  const linkClass = ({ isActive }) =>
    `w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? "bg-[#0E7490] text-white"
        : "text-[#B6D5DC] hover:bg-[#133A46] hover:text-white"
    }`;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0B2A33] text-[#F6FBFC] w-64 border-r border-[#163F4B]">
      {/* Marca */}
      <div className="flex items-center justify-between px-5 h-16 border-b border-[#F6FBFC]/10">
        <Link
          to="/admin/home"
          onClick={onClose}
          className="flex items-center gap-2.5 text-[#F6FBFC]"
        >
          <VetyonMark inverted size={28} />
          <div className="leading-tight">
            <p className="font-editorial text-lg font-medium tracking-[-0.02em] text-[#F6FBFC]">
              Vetyon
            </p>
            <p className="text-[11px] text-[#8BB3BD] -mt-0.5">Administración</p>
          </div>
        </Link>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="md:hidden p-1.5 rounded-lg text-[#B6D5DC] hover:bg-[#133A46]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        )}
      </div>

      {/* Navegación */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {adminLinks.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={linkClass}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Pie con usuario y logout */}
      <div className="border-t border-[#F6FBFC]/10 p-4 space-y-3 bg-[#082129]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="h-8 w-8 rounded-full bg-[#133A46] border border-[#67E8F9]/30 flex items-center justify-center shrink-0">
            <ShieldCheck
              className="h-4 w-4 text-[#67E8F9]"
              strokeWidth={1.75}
            />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#F6FBFC] truncate">
              {adminName}
            </p>
            <p className="text-[11px] text-[#8BB3BD] truncate">
              Administrador clínico
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={cerrarSesion}
          className="w-full flex items-center justify-center gap-2 rounded-full border border-[#F6FBFC]/20 bg-transparent px-3 py-2 text-xs font-medium text-[#EBF6F8] hover:bg-red-500/20 hover:border-red-300/40 hover:text-red-100 transition-colors"
        >
          <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden md:flex h-full shrink-0">{sidebarContent}</aside>

      {/* Drawer móvil */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-[#0B2A33]/60 backdrop-blur-[1px]"
            onClick={onClose}
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
