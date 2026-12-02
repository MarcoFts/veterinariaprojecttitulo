import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  Calendar,
  Check,
  ChevronRight,
  ClipboardList,
  Menu,
  Package,
  ShieldCheck,
  Stethoscope,
  X,
} from "lucide-react";
import heroVetPhoto from "../../assets/hero-vet-editorial.jpg";
import clinicCarePhoto from "../../assets/clinic-care-editorial.jpg";

function VetyonMark({ inverted = false }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        width="28"
        height="28"
        rx="8"
        fill={inverted ? "#F6FBFC" : "#0E7490"}
      />
      <path
        d="M14 7.5V20.5M7.5 14H20.5"
        stroke={inverted ? "#0E7490" : "#FFFFFF"}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const CAPABILITIES = [
  {
    title: "Agenda en línea sin cruces de horario",
    description:
      "Reserva bloques reales de atención con confirmación inmediata y control de disponibilidad por especialista.",
    icon: Calendar,
  },
  {
    title: "Historial clínico y vacunas ordenadas",
    description:
      "Cada consulta, diagnóstico y vacuna queda registrada en la ficha digital de tu mascota para consultarla cuando la necesites.",
    icon: ClipboardList,
  },
  {
    title: "Control de medicamentos e insumos",
    description:
      "Seguimiento de inventario y alertas preventivas de vencimiento para que cada tratamiento cuente con stock disponible.",
    icon: Package,
  },
  {
    title: "Acceso protegido con doble factor",
    description:
      "Verificación en dos pasos por código temporal para resguardar la información clínica de pacientes y del equipo médico.",
    icon: ShieldCheck,
  },
];

const CLIENT_BENEFITS = [
  "Agenda o reprograma consultas desde tu teléfono o computador",
  "Revisa el historial médico y calendario de vacunas",
  "Administra el perfil de todas tus mascotas en una sola cuenta",
];

export default function Landing() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="vetyon-landing min-h-screen antialiased">
      {/* Navegación principal */}
      <header className="sticky top-0 z-40 bg-[#F6FBFC]/95 backdrop-blur-sm border-b border-[#CBE3E8]">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
          <a
            href="#inicio"
            className="flex items-center gap-3 text-[#0B2A33] hover:opacity-85 transition-opacity"
          >
            <VetyonMark />
            <span className="font-editorial text-2xl font-medium tracking-[-0.025em]">
              Vetyon
            </span>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-8"
          >
            <button
              type="button"
              onClick={() => scrollToSection("servicios")}
              className="text-sm font-medium text-[#3A5E68] hover:text-[#0B2A33] transition-colors"
            >
              Qué incluye
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("accesos")}
              className="text-sm font-medium text-[#3A5E68] hover:text-[#0B2A33] transition-colors"
            >
              Equipo clínico
            </button>
            <div className="h-4 w-px bg-[#CBE3E8]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => navigate("/registro")}
              className="text-sm font-medium text-[#0B2A33] hover:text-[#0E7490] underline-offset-4 hover:underline transition-colors"
            >
              Crear cuenta
            </button>
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="bg-[#0E7490] hover:bg-[#0B5E75] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
            >
              Iniciar sesión
            </button>
          </nav>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-[#0B2A33] hover:bg-[#E7F4F6] transition-colors"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>

        {/* Menú móvil */}
        {menuOpen && (
          <div className="md:hidden bg-[#F6FBFC] border-t border-[#CBE3E8] px-6 py-5">
            <nav aria-label="Navegación móvil" className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("servicios")}
                className="text-left text-base font-medium text-[#0B2A33] py-2"
              >
                Qué incluye
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("accesos")}
                className="text-left text-base font-medium text-[#0B2A33] py-2"
              >
                Equipo clínico
              </button>
              <div className="h-px bg-[#CBE3E8] my-1" />
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="w-full bg-[#0E7490] hover:bg-[#0B5E75] text-white py-3 rounded-full text-sm font-medium transition-colors"
              >
                Iniciar sesión
              </button>
              <button
                type="button"
                onClick={() => navigate("/registro")}
                className="w-full border border-[#0E7490]/30 text-[#0B2A33] py-3 rounded-full text-sm font-medium hover:bg-[#E7F4F6] transition-colors"
              >
                Crear cuenta nueva
              </button>
            </nav>
          </div>
        )}
      </header>

      <main id="inicio">
        {/* Hero editorial asimétrico */}
        <section className="max-w-6xl mx-auto px-6 pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.08] text-[#0B2A33] text-balance">
                Atención veterinaria pensada con calma y claridad.
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#3A5E68] max-w-[46ch]">
                Agenda consultas en línea, revisa el historial clínico de tus
                mascotas y mantén sus vacunas al día desde un solo lugar, junto
                a nuestro equipo veterinario.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="bg-[#0E7490] hover:bg-[#0B5E75] text-white px-7 py-3.5 rounded-full text-sm font-medium transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Iniciar sesión</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/registro")}
                  className="border border-[#0E7490]/30 hover:border-[#0E7490] hover:bg-[#E7F4F6] text-[#0B2A33] px-7 py-3.5 rounded-full text-sm font-medium transition-colors"
                >
                  Crear cuenta nueva
                </button>
              </div>

              <div className="mt-12 pt-7 border-t border-[#CBE3E8] grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-[#3A5E68]">
                <div className="flex items-center gap-2">
                  <Check
                    className="h-4 w-4 text-[#0E7490] shrink-0"
                    strokeWidth={2}
                  />
                  <span>Agendamiento online</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check
                    className="h-4 w-4 text-[#0E7490] shrink-0"
                    strokeWidth={2}
                  />
                  <span>Ficha clínica digital</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check
                    className="h-4 w-4 text-[#0E7490] shrink-0"
                    strokeWidth={2}
                  />
                  <span>Seguridad en dos pasos</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 editorial-reveal">
              <figure className="overflow-hidden rounded-2xl ring-1 ring-[#0B2A33]/10 bg-[#E7F4F6]">
                <img
                  src={heroVetPhoto}
                  alt="Veterinaria examinando con tranquilidad a un perro en consulta con luz natural"
                  loading="eager"
                  className="w-full aspect-[4/3] object-cover"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* Qué incluye — banda en bruma cyan suave con filas editoriales */}
        <section
          id="servicios"
          className="bg-[#E7F4F6] border-y border-[#CBE3E8] py-20 lg:py-28"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <h2 className="text-3xl sm:text-4xl font-normal leading-[1.15] text-[#0B2A33] text-balance">
                  Todo lo que ocurre en la consulta, ordenado y a tu alcance.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#3A5E68] max-w-[42ch]">
                  Conectamos a las familias con el equipo médico y la gestión
                  interna de la clínica para que cada visita sea más simple.
                </p>

                <figure className="mt-8 overflow-hidden rounded-2xl ring-1 ring-[#0B2A33]/10 bg-[#F6FBFC]">
                  <img
                    src={clinicCarePhoto}
                    alt="Dueña sosteniendo a su gato tranquilo en la sala de espera luminosa de la clínica"
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover"
                  />
                </figure>
              </div>

              <div className="lg:col-span-7 divide-y divide-[#CBE3E8] border-t border-b border-[#CBE3E8]">
                {CAPABILITIES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="py-7 first:pt-6 last:pb-6 flex items-start gap-5"
                    >
                      <div className="mt-0.5 p-2.5 rounded-xl bg-[#F6FBFC] border border-[#CBE3E8] text-[#0E7490] shrink-0">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-[#0B2A33] leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#3A5E68] max-w-[54ch]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Accesos según perfil — jerarquía real: cliente protagonista + equipo clínico */}
        <section id="accesos" className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-normal leading-[1.15] text-[#0B2A33]">
              Un solo acceso para toda la clínica
            </h2>
            <p className="mt-3 text-base text-[#3A5E68]">
              Inicia sesión desde una única pantalla: el sistema reconoce tu rol
              y abre automáticamente el portal que te corresponde.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Portal principal: Clientes / Dueños de mascotas */}
            <div className="lg:col-span-7 bg-[#0B2A33] text-[#F6FBFC] rounded-2xl p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl sm:text-3xl font-normal text-[#F6FBFC] leading-snug">
                  Dueños de mascotas
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#C6E2E8] leading-relaxed max-w-[48ch]">
                  Accede a tu cuenta para agendar horas, revisar indicaciones
                  médicas y llevar el control preventivo de tus compañeros.
                </p>

                <ul className="mt-7 space-y-3 border-t border-[#F6FBFC]/15 pt-6">
                  {CLIENT_BENEFITS.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#EBF6F8]"
                    >
                      <Check
                        className="h-4 w-4 mt-1 text-[#67E8F9] shrink-0"
                        strokeWidth={2}
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="bg-[#0E7490] hover:bg-[#1589A8] text-white px-6 py-3 rounded-full text-sm font-medium transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Iniciar sesión</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/registro")}
                  className="text-sm font-medium text-[#A5D8E3] hover:text-white underline underline-offset-4 transition-colors text-left sm:text-center"
                >
                  ¿Primera vez? Crea tu cuenta
                </button>
              </div>
            </div>

            {/* Portales del equipo clínico */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex-1 bg-[#E7F4F6] border border-[#CBE3E8] rounded-2xl p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-[#F6FBFC] border border-[#CBE3E8] text-[#0E7490]">
                      <Stethoscope className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-xl font-medium text-[#0B2A33]">
                      Especialistas veterinarios
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#3A5E68]">
                    Gestiona tu agenda diaria, completa fichas clínicas y haz
                    seguimiento a tus pacientes.
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E7490] hover:text-[#0B2A33] underline-offset-4 hover:underline transition-colors"
                  >
                    <span>Ingresar con cuenta veterinaria</span>
                    <ChevronRight className="h-4 w-4" strokeWidth={2} />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-[#E7F4F6] border border-[#CBE3E8] rounded-2xl p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-[#F6FBFC] border border-[#CBE3E8] text-[#0E7490]">
                      <Building2 className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-xl font-medium text-[#0B2A33]">
                      Administración clínica
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#3A5E68]">
                    Control de inventario, usuarios, reportes operativos y
                    políticas de seguridad de acceso.
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E7490] hover:text-[#0B2A33] underline-offset-4 hover:underline transition-colors"
                  >
                    <span>Ingresar con cuenta administrativa</span>
                    <ChevronRight className="h-4 w-4" strokeWidth={2} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Pie de página */}
      <footer className="bg-[#0B2A33] text-[#F6FBFC] border-t border-[#F6FBFC]/10">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F6FBFC]/15">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <VetyonMark inverted />
                <span className="font-editorial text-2xl font-medium tracking-[-0.025em]">
                  Vetyon
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#B6D5DC] max-w-[38ch]">
                Clínica veterinaria y plataforma digital para acompañar la salud
                de tus mascotas en cada etapa.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-sm font-semibold text-[#F6FBFC]">Acceso</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#B6D5DC]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="hover:text-white transition-colors"
                  >
                    Iniciar sesión (todos los perfiles)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("/registro")}
                    className="hover:text-white transition-colors"
                  >
                    Crear cuenta de cliente
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("/forgot-password")}
                    className="hover:text-white transition-colors"
                  >
                    Recuperar contraseña
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-sm font-semibold text-[#F6FBFC]">Navegación</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#B6D5DC]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection("servicios")}
                    className="hover:text-white transition-colors"
                  >
                    Qué incluye
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection("accesos")}
                    className="hover:text-white transition-colors"
                  >
                    Equipo clínico
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("/registro")}
                    className="hover:text-white transition-colors"
                  >
                    Crear cuenta
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#8BB3BD]">
            <p>© 2026 Vetyon. Atención veterinaria integral.</p>
            <p>Acceso clínico protegido con autenticación de doble factor.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
