"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@borderless/ui/components/button";
import { Input } from "@borderless/ui/components/input";
import { Label } from "@borderless/ui/components/label";
import { Github, Mail, Lock, User, AlertCircle, CheckCircle } from "lucide-react";

const passwordRequirements = [
  { label: "Mínimo 8 caracteres", test: (p) => p.length >= 8 },
  { label: "Una mayúscula", test: (p) => /[A-Z]/.test(p) },
  { label: "Una minúscula", test: (p) => /[a-z]/.test(p) },
  { label: "Un número", test: (p) => /[0-9]/.test(p) },
];

export default function SignUpPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [showRequirements, setShowRequirements] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const validateForm = () => {
    if (!formData.name.trim()) return "El nombre es requerido";
    if (!formData.email.includes("@")) return "Email inválido";
    if (formData.password !== formData.confirmPassword) return "Las contraseñas no coinciden";
    if (formData.password.length < 8) return "La contraseña debe tener al menos 8 caracteres";
    if (!/[A-Z]/.test(formData.password)) return "La contraseña debe tener una mayúscula";
    if (!/[a-z]/.test(formData.password)) return "La contraseña debe tener una minúscula";
    if (!/[0-9]/.test(formData.password)) return "La contraseña debe tener un número";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const validationError = validateForm();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setFormError(data.error || "Error al crear la cuenta");
        return;
      }

      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setFormError("Cuenta creada pero error al iniciar sesión. Intenta entrar manualmente.");
      } else {
        router.push("/dashboard/onboarding");
        router.refresh();
      }
    } catch {
      setFormError("Algo salió mal. Intenta de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-8 rebel-card">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-black">Crea tu tienda gratis</h1>
        <p className="text-gray-500 mt-2">14 días de prueba. Sin tarjeta de crédito. Cancela cuando quieras.</p>
      </div>

      {formError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700" role="alert">
          <AlertCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
          <span className="text-sm">{formError}</span>
        </div>
      )}

      <div className="space-y-3 mb-6">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => signIn("github", { callbackUrl: "/dashboard/onboarding" })}
          disabled={isLoading}
        >
          <Github className="h-5 w-5 mr-2" aria-hidden="true" />
          Registrarse con GitHub
        </Button>
        <Button
          variant="outline"
          className="w-full"
          onClick={() => signIn("google", { callbackUrl: "/dashboard/onboarding" })}
          disabled={isLoading}
        >
          <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Registrarse con Google
        </Button>
      </div>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">O regístrate con email</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="name">Nombre completo</Label>
          <Input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Tu nombre"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            disabled={isLoading}
            icon={<User className="h-4 w-4 text-gray-400" aria-hidden="true" />}
          />
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="tu@email.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            disabled={isLoading}
            icon={<Mail className="h-4 w-4 text-gray-400" aria-hidden="true" />}
          />
        </div>

        <div>
          <Label htmlFor="password">Contraseña</Label>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => {
              setFormData({ ...formData, password: e.target.value });
              setShowRequirements(true);
            }}
            required
            disabled={isLoading}
            icon={<Lock className="h-4 w-4 text-gray-400" aria-hidden="true" />}
            onFocus={() => setShowRequirements(true)}
            onBlur={() => setTimeout(() => setShowRequirements(false), 200)}
          />
          {showRequirements && formData.password && (
            <div className="mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-xs font-medium text-gray-700 mb-2">Requisitos:</p>
              <ul className="space-y-1 text-xs">
                {passwordRequirements.map((req) => (
                  <li key={req.label} className="flex items-center gap-2">
                    {req.test(formData.password) ? (
                      <CheckCircle className="h-3.5 w-3.5 text-green-500" aria-hidden="true" />
                    ) : (
                      <svg className="h-3.5 w-3.5 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                    )}
                    <span className={req.test(formData.password) ? "text-green-600" : "text-gray-500"}>
                      {req.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div>
          <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
          <Input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            required
            disabled={isLoading}
            icon={<Lock className="h-4 w-4 text-gray-400" aria-hidden="true" />}
            error={formData.confirmPassword && formData.password !== formData.confirmPassword ? "Las contraseñas no coinciden" : undefined}
          />
        </div>

        <Button type="submit" className="w-full" variant="rebel" loading={isLoading}>
          Crear mi tienda
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        ¿Ya tienes cuenta?{" "}
        <Link href="/auth/signin" className="font-medium text-black hover:underline">
          Inicia sesión
        </Link>
      </p>

      <p className="mt-4 text-center text-xs text-gray-400">
        Al crear tu cuenta, aceptas nuestros{" "}
        <Link href="/terms" className="underline hover:text-gray-600">Términos</Link>{" "}
        y{" "}
        <Link href="/privacy" className="underline hover:text-gray-600">Política de privacidad</Link>
      </p>
    </div>
  );
}