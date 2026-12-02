// src/pages/auth/Login.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from "lucide-react";
import api, { login as apiLogin } from "../../services/api";
import { logout as clearSession, setTokens } from "../../auth";
import { useAuth } from "../../context/AuthContext";
import MfaFlowHandler from "../../components/mfa/MfaFlowHandler";

function VetyonMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="28" height="28" rx="8" fill="#0E7490" />
      <path
        d="M14 7.5V20.5M7.5 14H20.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const { login: setAuthUser } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [mfaChallenge, setMfaChallenge] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const finalizeLogin = async (sessionData) => {
    const access = sessionData?.access;
    const refresh = sessionData?.refresh;

    if (!access) {
      setError("No se recibió token de acceso. Intenta nuevamente.");
      return;
    }

    setTokens({ access, refresh });

    try {
      const meRes = await api.get("/auth/me/");
      const me = meRes.data;

      const isAdmin =
        me?.is_admin === true ||
        me?.is_staff === true ||
        me?.is_superuser === true;
      const isVet = me?.is_vet === true || me?.is_veterinario === true;
      const hasCliente = Boolean(me?.cliente_id);

      const displayName =
        me?.name || `${me?.first_name || ""} ${me?.last_name || ""}`.trim();

      let rol = null;
      let targetRoute = null;

      if (isAdmin) {
        rol = "administrador";
        targetRoute = "/admin/home";
      } else if (isVet) {
        rol = "veterinario";
        targetRoute = "/veterinario/home";
      } else if (hasCliente) {
        rol = "cliente";
        targetRoute = "/cliente/home";
      }

      if (!targetRoute) {
        clearSession();
        setMfaChallenge(null);
        setError("Esta cuenta no tiene un perfil asignado en la clínica.");
        return;
      }

      if (me?.cliente_id) {
        localStorage.setItem("cliente_id", me.cliente_id);
      } else {
        localStorage.removeItem("cliente_id");
      }

      const userParaContexto = {
        id: me.id,
        email: me.email || form.email,
        name: displayName,
        nombre: displayName,
        rol,
        cliente_id: me.cliente_id ?? null,
        is_vet: Boolean(isVet),
        is_staff: Boolean(me.is_staff),
        is_admin: Boolean(isAdmin),
      };

      setAuthUser(userParaContexto, access, refresh);
      navigate(targetRoute, { replace: true });
    } catch (err) {
      clearSession();
      setMfaChallenge(null);
      setError(
        err?.response?.data?.detail ||
          "No se pudo verificar tu perfil de usuario. Intenta nuevamente."
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const resp = await apiLogin(form.email.trim(), form.password);
      const data = resp.data;

      if (
        data?.status === "MFA_REQUIRED" ||
        data?.status === "MFA_ENROLL_REQUIRED"
      ) {
        setMfaChallenge(data);
        setLoading(false);
        return;
      }

      await finalizeLogin(data);
    } catch (err) {
      const msg = !err?.response
        ? "No se pudo conectar con el servidor. Verifica que el backend esté activo."
        : err?.response?.data?.detail ||
          err?.response?.data?.error ||
          "Credenciales incorrectas o usuario no disponible.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (mfaChallenge) {
    return (
      <MfaFlowHandler
        challenge={mfaChallenge}
        onAuthenticated={finalizeLogin}
        onCancel={() => {
          setMfaChallenge(null);
          setError("");
        }}
      />
    );
  }

  return (
    <div className="vetyon-landing min-h-screen flex flex-col justify-between bg-[#F6FBFC] antialiased">
      {/* Barra superior minimalista */}
      <header className="w-full border-b border-[#CBE3E8] bg-[#F6FBFC]/95">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[#0B2A33] hover:opacity-85 transition-opacity"
          >
            <VetyonMark />
            <span className="font-editorial text-xl font-medium tracking-[-0.025em]">
              Vetyon
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3A5E68] hover:text-[#0B2A33] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>Volver al inicio</span>
          </Link>
        </div>
      </header>

      {/* Contenedor principal centrado */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md bg-white border border-[#CBE3E8] rounded-2xl p-8 sm:p-10">
          <div className="mb-7">
            <h1 className="text-3xl font-normal text-[#0B2A33] leading-tight">
              Iniciar sesión
            </h1>
            <p className="mt-2 text-sm text-[#3A5E68] leading-relaxed">
              Ingresa con tu correo o usuario. Te dirigiremos automáticamente a
              tu portal de cliente, veterinario o administración.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-[#0B2A33] mb-1.5"
              >
                Correo electrónico o usuario
              </label>
              <div className="relative">
                <Mail
                  className="h-4 w-4 text-[#3A5E68] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.75}
                />
                <input
                  id="login-email"
                  name="email"
                  type="text"
                  autoComplete="username"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="nombre@ejemplo.com"
                  className="w-full rounded-xl border border-[#CBE3E8] bg-[#F6FBFC] pl-10 pr-4 py-3 text-sm text-[#0B2A33] placeholder:text-[#6B8A93] focus:bg-white focus:border-[#0E7490] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="block text-sm font-medium text-[#0B2A33]"
                >
                  Contraseña
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-[#0E7490] hover:text-[#0B2A33] underline-offset-4 hover:underline transition-colors"
                >
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  className="h-4 w-4 text-[#3A5E68] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.75}
                />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Ingresa tu contraseña"
                  className="w-full rounded-xl border border-[#CBE3E8] bg-[#F6FBFC] pl-10 pr-11 py-3 text-sm text-[#0B2A33] placeholder:text-[#6B8A93] focus:bg-white focus:border-[#0E7490] focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#3A5E68] hover:text-[#0B2A33] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0E7490] hover:bg-[#0B5E75] disabled:opacity-60 text-white py-3 rounded-full text-sm font-medium transition-colors"
            >
              {loading ? "Verificando acceso..." : "Continuar"}
            </button>
          </form>

          <div className="mt-7 pt-6 border-t border-[#CBE3E8] text-center">
            <p className="text-sm text-[#3A5E68]">
              ¿Aún no tienes cuenta de cliente?{" "}
              <Link
                to="/registro"
                className="font-semibold text-[#0E7490] hover:text-[#0B2A33] underline-offset-4 hover:underline transition-colors"
              >
                Crear cuenta
              </Link>
            </p>
          </div>
        </div>
      </main>

      <footer className="py-5 px-6 text-center text-xs text-[#3A5E68]">
        Acceso protegido con verificación de dos pasos (OTP) · Vetyon
      </footer>
    </div>
  );
}
