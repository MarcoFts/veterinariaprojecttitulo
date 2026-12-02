// frontend/src/components/layout/SidebarVet.jsx
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  BarChart2,
  Boxes,
  CalendarCheck,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  Home,
  LogOut,
  User,
  Users2,
  X,
} from "lucide-react";
import { logout } from "../../auth";
import { useAuth } from "../../context/AuthContext";
import VetyonMark from "./VetyonMark";

const sections = [
  { id: "home", label: "Inicio", description: "Resumen general", icon: Home },
  {
    id: "agenda",
    label: "Agenda",
    description: "Disponibilidad y horas",
    icon: CalendarDays,
  },
  {
    id: "agenda-dia",
    label: "Agenda del día",
    description: "Citas de hoy",
    icon: CalendarCheck,
  },
  {
    id: "pacientes",
    label: "Pacientes",
    description: "Fichas clínicas",
    icon: Users2,
  },
  {
    id: "citas",
    label: "Citas",
    description: "Historial de reservas",
    icon: ClipboardList,
  },
  {
    id: "inventario",
    label: "Inventario",
    description: "Productos y stock",
    icon: Boxes,
  },
  {
    id: "reportes",
    label: "Reportes",
    description: "Indicadores y gestión",
    icon: BarChart2,
  },
  {
    id: "config-motivos",
    label: "Motivos consulta",
    description: "Crear y editar motivos",
    icon: ClipboardCheck,
  },
  {
    id: "perfil",
    label: "Mi perfil",
    description: "Datos y seguridad MFA",
    icon: User,
  },
];

export default function SidebarVet({ mobileOpen = false, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const handleLogout = () => {
    logout();
    if (onClose) onClose();
    navigate("/login", { replace: true });
  };

  const isActive = (id) => location.pathname === `/veterinario/${id}`;
  const vetName = user?.nombre || user?.name || "Veterinario";

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#CBE3E8] w-64">
      {/* Encabezado marca */}
      <div className="flex items-center justify-between px-5 h-16 border-b border-[#CBE3E8]">
        <Link
          to="/veterinario/home"
          onClick={onClose}
          className="flex items-center gap-2.5 text-[#0B2A33]"
        >
          <VetyonMark size={28} />
          <div className="leading-tight">
            <p className="font-editorial text-lg font-medium tracking-[-0.02em] text-[#0B2A33]">
              Vetyon
            </p>
            <p className="text-[11px] text-[#3A5E68] -mt-0.5">Veterinario</p>
          </div>
        </Link>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="md:hidden p-1.5 rounded-lg text-[#3A5E68] hover:bg-[#E7F4F6]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        )}
      </div>

      {/* Navegación */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {sections.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.id);

          return (
            <Link
              key={item.id}
              to={`/veterinario/${item.id}`}
              onClick={onClose}
              className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                active
                  ? "bg-[#E7F4F6] text-[#0B2A33] border border-[#CBE3E8]"
                  : "text-[#3A5E68] hover:bg-[#F6FBFC] hover:text-[#0B2A33]"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  active ? "text-[#0E7490]" : "text-[#3A5E68]"
                }`}
                strokeWidth={1.75}
              />

              <div className="flex flex-col min-w-0">
                <span className="font-medium truncate">{item.label}</span>
                <span className="text-[11px] text-[#5B7B84] truncate">
                  {item.description}
                </span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Pie con perfil y logout */}
      <div className="border-t border-[#CBE3E8] p-4 space-y-3 bg-[#F6FBFC]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="h-8 w-8 rounded-full bg-[#E7F4F6] border border-[#CBE3E8] flex items-center justify-center shrink-0">
            <User className="h-4 w-4 text-[#0E7490]" strokeWidth={1.75} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#0B2A33] truncate">
              {vetName}
            </p>
            <p className="text-[11px] text-[#3A5E68] truncate">
              Especialista clínico
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 rounded-full border border-red-200 bg-white px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-50 transition-colors"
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
            className="fixed inset-0 bg-[#0B2A33]/45 backdrop-blur-[1px]"
            onClick={onClose}
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
