"use client";

import { useState } from "react";
import { Button } from "@borderless/ui/components/button";
import { Input } from "@borderless/ui/components/input";
import { Textarea } from "@borderless/ui/components/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@borderless/ui/components/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@borderless/ui/components/tabs";
import { Store, Palette, Globe, CreditCard, Users, Shield, Bell, Key } from "lucide-react";
import { Badge } from "@borderless/ui/components/badge";

const settingsTabs = [
  { id: "general", label: "General", icon: Store },
  { id: "appearance", label: "Apariencia", icon: Palette },
  { id: "domain", label: "Dominio", icon: Globe },
  { id: "payments", label: "Pagos", icon: CreditCard },
  { id: "team", label: "Equipo", icon: Users },
  { id: "security", label: "Seguridad", icon: Shield },
  { id: "notifications", label: "Notificaciones", icon: Bell },
  { id: "billing", label: "Facturación", icon: Key },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-black">Configuración</h1>
          <p className="text-gray-500">Gestiona la configuración de tu tienda</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 sm:grid-cols-8 gap-1">
          {settingsTabs.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id} className="gap-2 py-3 text-sm">
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Información de la tienda</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <Input label="Nombre de la tienda" defaultValue="Mi Tienda" />
              <Input label="Subdominio" defaultValue="mi-tienda" hint=".borderless.shop" disabled />
              <Input label="Email de contacto" type="email" defaultValue="contacto@mitienda.com" />
              <Textarea label="Descripción" defaultValue="Tu descripción aquí..." rows={3} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Personalización visual</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Color primario" type="color" defaultValue="#000000" />
                <Input label="Color secundario" type="color" defaultValue="#ffffff" />
              </div>
              <Input label="Logo URL" placeholder="https://..." />
              <Input label="Favicon URL" placeholder="https://..." />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="domain" className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Dominio personalizado</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Tu subdominio actual:</p>
                <p className="font-mono text-lg text-black">mi-tienda.borderless.shop</p>
              </div>
              <Input label="Dominio personalizado" placeholder="tienda.miempresa.com" hint="Configura un CNAME apuntando a borderless.shop" />
              <Button variant="outline">Verificar dominio</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Stripe Connect</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Estado de la cuenta</p>
                    <p className="text-sm text-gray-500">No conectada</p>
                  </div>
                  <Button variant="rebel">Conectar Stripe</Button>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="p-4 bg-gray-50 rounded-lg text-center"><p className="text-sm text-gray-500">Cargos habilitados</p><p className="text-2xl font-bold text-gray-400">No</p></div>
                <div className="p-4 bg-gray-50 rounded-lg text-center"><p className="text-sm text-gray-500">Pagos habilitados</p><p className="text-2xl font-bold text-gray-400">No</p></div>
                <div className="p-4 bg-gray-50 rounded-lg text-center"><p className="text-sm text-gray-500">Detalles completados</p><p className="text-2xl font-bold text-gray-400">No</p></div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Miembros del equipo</CardTitle>
              <Button variant="rebel" size="sm">Invitar miembro</Button>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Eres el único miembro. Invita a tu equipo para colaborar.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Seguridad de la cuenta</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div><p className="font-medium text-gray-900">Autenticación de dos factores (2FA)</p><p className="text-sm text-gray-500">Agrega una capa extra de seguridad</p></div>
                <Button variant="outline">Activar 2FA</Button>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div><p className="font-medium text-gray-900">Cambiar contraseña</p><p className="text-sm text-gray-500">Actualiza tu contraseña regularmente</p></div>
                <Button variant="outline">Cambiar</Button>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div><p className="font-medium text-gray-900">Sesiones activas</p><p className="text-sm text-gray-500">Gestiona dónde has iniciado sesión</p></div>
                <Button variant="outline">Ver sesiones</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Preferencias de notificación</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Nuevas órdenes", desc: "Email cuando recibas una orden" },
                { label: "Órdenes enviadas", desc: "Email cuando marques como enviada" },
                { label: "Órdenes entregadas", desc: "Email al confirmar entrega" },
                { label: "Stock bajo", desc: "Alerta cuando stock < 10" },
                { label: "Nuevos clientes", desc: "Email al registrar un cliente" },
                { label: "Newsletter", desc: "Tips y actualizaciones de Borderless" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{item.label}</p>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                  <label className="cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-black/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
                  </label>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Plan actual</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-black">Plan Gratis (Prueba 14 días)</p>
                    <p className="text-sm text-gray-500">$0/mes • 14 días restantes</p>
                  </div>
                  <Badge variant="warning">Prueba</Badge>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="p-4 border border-gray-200 rounded-lg"><p className="text-sm text-gray-500">Precio mensual</p><p className="text-2xl font-bold text-black">$29</p></div>
                <div className="p-4 border border-gray-200 rounded-lg"><p className="text-sm text-gray-500">Fee por transacción</p><p className="text-2xl font-bold text-green-600">$0</p></div>
                <div className="p-4 border border-gray-200 rounded-lg"><p className="text-sm text-gray-500">Productos</p><p className="text-2xl font-bold text-black">Ilimitados</p></div>
              </div>
              <Button variant="rebel">Actualizar a Plan Pro</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
