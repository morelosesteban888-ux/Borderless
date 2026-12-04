"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { Button } from "@borderless/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@borderless/ui/components/card";
import { Badge } from "@borderless/ui/components/badge";
import {
  Package,
  ShoppingBag,
  Users,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  ExternalLink,
} from "lucide-react";

const stats = [
  {
    name: "Productos",
    value: "0",
    change: "+0%",
    icon: Package,
    color: "bg-blue-100 text-blue-600",
    href: "/dashboard/products",
  },
  {
    name: "Órdenes",
    value: "0",
    change: "+0%",
    icon: ShoppingBag,
    color: "bg-green-100 text-green-600",
    href: "/dashboard/orders",
  },
  {
    name: "Clientes",
    value: "0",
    change: "+0%",
    icon: Users,
    color: "bg-purple-100 text-purple-600",
    href: "/dashboard/customers",
  },
  {
    name: "Ingresos",
    value: "$0",
    change: "+0%",
    icon: DollarSign,
    color: "bg-orange-100 text-orange-600",
    href: "/dashboard/analytics",
  },
];

const quickActions = [
  {
    name: "Agregar producto",
    description: "Crea tu primer producto",
    icon: Plus,
    href: "/dashboard/products/new",
    primary: true,
  },
  {
    name: "Configurar tienda",
    description: "Personaliza tu tienda",
    icon: ExternalLink,
    href: "/dashboard/settings",
    primary: false,
  },
  {
    name: "Ver tienda",
    description: "Abre tu tienda pública",
    icon: ExternalLink,
    href: "/",
    primary: false,
    external: true,
  },
];

export default function DashboardPage() {
  const { data: session } = useSession();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-black">Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Bienvenido, {session?.user?.name || "merchant"} 👋
          </p>
        </div>
        <Link href="/dashboard/products/new">
          <Button variant="rebel">
            <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
            Agregar producto
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.name} href={stat.href} className="rebel-card p-6 group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                <p className="text-3xl font-bold text-black mt-1">{stat.value}</p>
                <p className="text-sm text-green-600 flex items-center gap-1 mt-2">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                  {stat.change} vs mes anterior
                </p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg group-hover:scale-110 transition-transform`}>
                <stat.icon className="h-6 w-6" aria-hidden="true" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Acciones rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action) => (
                <Link
                  key={action.name}
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-black hover:bg-gray-50 transition-colors group"
                >
                  <div
                    className={`p-2 rounded-lg ${
                      action.primary ? "bg-black text-white" : "bg-gray-100 text-gray-600 group-hover:bg-gray-200"
                    }`}
                  >
                    <action.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{action.name}</p>
                    <p className="text-xs text-gray-500 truncate">{action.description}</p>
                  </div>
                  {action.external && (
                    <ExternalLink className="h-4 w-4 text-gray-400" aria-hidden="true" />
                  )}
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg">Estado de la tienda</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Estado</span>
                <Badge variant="success">Activa</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Plan</span>
                <Badge variant="outline">Gratis (14 días)</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Días restantes</span>
                <span className="font-medium text-black">14</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Stripe Connect</span>
                <Badge variant="warning">Pendiente</Badge>
              </div>
              <Link href="/dashboard/settings/billing" className="block text-center">
                <Button variant="outline" className="w-full" size="sm">
                  Configurar facturación
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Primeros pasos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <StepCard
                  step={1}
                  title="Agrega tu primer producto"
                  description="Crea productos con variantes, imágenes y precios"
                  href="/dashboard/products/new"
                  icon={Package}
                  completed={false}
                />
                <StepCard
                  step={2}
                  title="Configura tu dominio"
                  description="Usa tu propio dominio o el subdominio gratis"
                  href="/dashboard/settings/domain"
                  icon={ExternalLink}
                  completed={false}
                />
                <StepCard
                  step={3}
                  title="Conecta Stripe"
                  description="Activa pagos para empezar a vender"
                  href="/dashboard/settings/payments"
                  icon={DollarSign}
                  completed={false}
                />
                <StepCard
                  step={4}
                  title="Personaliza tu tienda"
                  description="Colores, logo, páginas y más"
                  href="/dashboard/settings/appearance"
                  icon={TrendingUp}
                  completed={false}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Órdenes recientes</CardTitle>
              <Link href="/dashboard/orders" className="text-sm text-gray-600 hover:text-black">
                Ver todas →
              </Link>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <ShoppingBag className="h-12 w-12 text-gray-300 mx-auto mb-4" aria-hidden="true" />
                <h3 className="text-lg font-medium text-gray-900 mb-1">No hay órdenes aún</h3>
                <p className="text-gray-500 mb-6">Cuando recibas tu primera orden, aparecerá aquí.</p>
                <Link href="/dashboard/products/new">
                  <Button variant="rebel" size="sm">
                    <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
                    Crear mi primer producto
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StepCard({ step, title, description, href, icon: Icon, completed }) {
  return (
    <Link
      href={href}
      className="relative p-4 rounded-lg border-2 transition-colors group"
      style={completed
        ? { borderColor: "#22c55e", backgroundColor: "#f0fdf4" }
        : { borderColor: "#e5e7eb", backgroundColor: "white" }}
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
            completed
              ? "bg-green-500 text-white"
              : "bg-gray-100 text-gray-600 group-hover:bg-gray-200"
          }`}
        >
          {completed ? (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <Icon className="h-5 w-5" aria-hidden="true" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-500">Paso {step}</span>
            <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
          </div>
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        </div>
        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}