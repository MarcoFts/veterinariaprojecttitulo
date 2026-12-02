import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LayoutCliente from "../../components/layout/LayoutCliente";
import {
  CalendarDays,
  ChevronRight,
  Clock,
  PawPrint,
  ClipboardList,
} from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function ClienteHome() {
  const { user } = useAuth();
  const [mascotas, setMascotas] = useState([]);
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [mascotasRes, citasRes] = await Promise.all([
          api.get("/mascotas/"),
          api.get("/citas/"),
        ]);

        setMascotas(mascotasRes.data || []);
        setCitas(citasRes.data || []);
      } catch (e) {
        console.error("Error cargando datos del panel:", e);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const proximaCita =
    citas
      .filter((c) => c.estado !== "cancelada")
      .sort((a, b) => new Date(a.inicio) - new Date(b.inicio))[0] || null;

  const firstName = (user?.nombre || user?.name || "").split(" ")[0];

  return (
    <LayoutCliente>
      <div className="space-y-8">
        {/* Encabezado limpio editorial */}
        <section className="rounded-2xl bg-[#E7F4F6] border border-[#CBE3E8] p-7 sm:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-normal text-[#0B2A33] leading-tight">
              {firstName ? `Hola, ${firstName}` : "Tu espacio en Vetyon"}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#3A5E68] leading-relaxed">
              Administra tus mascotas, revisa tus próximas consultas y mantén su
              cuidado al día desde un solo lugar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/cliente/agendar"
              className="inline-flex items-center gap-2 rounded-full bg-[#0E7490] hover:bg-[#0B5E75] text-white px-6 py-3 text-sm font-medium transition-colors"
            >
              <span>Agendar nueva consulta</span>
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
        </section>

        {/* Tarjetas de estado */}
        <section className="grid gap-6 md:grid-cols-3">
          {/* Próxima cita */}
          <div className="rounded-2xl bg-white border border-[#CBE3E8] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-[#0B2A33]">
                <div className="p-2 rounded-xl bg-[#E7F4F6] text-[#0E7490]">
                  <CalendarDays className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <h2 className="text-lg font-medium">Próxima cita</h2>
              </div>

              {loading ? (
                <p className="mt-5 text-sm text-[#3A5E68]">Cargando…</p>
              ) : proximaCita ? (
                <div className="mt-5 space-y-2">
                  <p className="text-base font-semibold text-[#0B2A33]">
                    {new Date(proximaCita.inicio).toLocaleDateString("es-CL", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                    })}
                  </p>
                  <p className="text-sm text-[#3A5E68] flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#0E7490]" strokeWidth={1.75} />
                    {new Date(proximaCita.inicio).toLocaleTimeString("es-CL", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <p className="text-sm text-[#3A5E68]">
                    Mascota:{" "}
                    <span className="font-medium text-[#0B2A33]">
                      {proximaCita.mascota_nombre}
                    </span>
                  </p>
                </div>
              ) : (
                <p className="mt-5 text-sm text-[#3A5E68] leading-relaxed">
                  Aún no tienes ninguna cita agendada.
                </p>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#E7F4F6]">
              <Link
                to="/cliente/citas"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#0E7490] hover:text-[#0B2A33] transition-colors"
              >
                <span>Ver mis citas</span>
                <ChevronRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>
          </div>

          {/* Mis mascotas */}
          <div className="rounded-2xl bg-white border border-[#CBE3E8] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-[#0B2A33]">
                <div className="p-2 rounded-xl bg-[#E7F4F6] text-[#0E7490]">
                  <PawPrint className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <h2 className="text-lg font-medium">Mis mascotas</h2>
              </div>

              <p className="mt-5 text-sm text-[#3A5E68] leading-relaxed">
                {loading
                  ? "Cargando mascotas…"
                  : mascotas.length === 0
                  ? "Aún no tienes mascotas registradas."
                  : `Tienes ${mascotas.length} mascota${
                      mascotas.length === 1 ? "" : "s"
                    } registrada${mascotas.length === 1 ? "" : "s"} en tu cuenta.`}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E7F4F6]">
              <Link
                to="/cliente/mis-mascotas"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#0E7490] hover:text-[#0B2A33] transition-colors"
              >
                <span>Ver mis mascotas</span>
                <ChevronRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>
          </div>

          {/* Resumen rápido */}
          <div className="rounded-2xl bg-white border border-[#CBE3E8] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-[#0B2A33]">
                <div className="p-2 rounded-xl bg-[#E7F4F6] text-[#0E7490]">
                  <ClipboardList className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <h2 className="text-lg font-medium">Resumen de cuenta</h2>
              </div>

              <dl className="mt-5 space-y-2.5 text-sm">
                <div className="flex items-center justify-between py-1 border-b border-[#E7F4F6]">
                  <dt className="text-[#3A5E68]">Citas totales</dt>
                  <dd className="font-semibold text-[#0B2A33] tabular-nums">
                    {loading ? "…" : citas.length}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-[#E7F4F6]">
                  <dt className="text-[#3A5E68]">Mascotas registradas</dt>
                  <dd className="font-semibold text-[#0B2A33] tabular-nums">
                    {loading ? "…" : mascotas.length}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-1">
                  <dt className="text-[#3A5E68]">Seguridad de cuenta</dt>
                  <dd className="font-medium text-[#0E7490]">
                    <Link to="/cliente/perfil" className="hover:underline">
                      Gestionar MFA
                    </Link>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </div>
    </LayoutCliente>
  );
}
