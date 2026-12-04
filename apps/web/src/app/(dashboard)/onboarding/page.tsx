"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@borderless/ui/components/button";
import { Input } from "@borderless/ui/components/input";
import { Card, CardContent, CardHeader, CardTitle } from "@borderless/ui/components/card";
import { CheckCircle, ArrowRight, Store, DollarSign, Globe } from "lucide-react";
import Link from "next/link";

const steps = [
  { id: "store", title: "Nombre de tu tienda", description: "Este será tu subdominio: tunombre.borderless.shop", icon: Store, fields: ["storeName", "storeSlug"] },
  { id: "currency", title: "Moneda y región", description: "Configura tu moneda principal y zona horaria", icon: Globe, fields: ["currency", "timezone"] },
  { id: "billing", title: "Facturación", description: "Conecta Stripe para recibir pagos", icon: DollarSign, fields: [] },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({ storeName: "", storeSlug: "", currency: "USD", timezone: "America/Mexico_City" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => { setFormData((prev) => ({ ...prev, [field]: value })); };
  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => { const slug = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, ""); handleChange("storeSlug", slug); };
  const handleNext = async () => { if (currentStep === steps.length - 1) { setIsSubmitting(true); await new Promise((r) => setTimeout(r, 1500)); setIsSubmitting(false); router.push("/dashboard"); router.refresh(); } else { setCurrentStep((p) => p + 1); } };
  const handleBack = () => { setCurrentStep((p) => Math.max(0, p - 1)); };

  const currentStepData = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm mb-2">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-medium transition-colors ${index < currentStep ? "bg-black text-white" : index === currentStep ? "bg-black text-white" : "bg-gray-200 text-gray-500"}`}>
                {index < currentStep ? <CheckCircle className="h-5 w-5" /> : index + 1}
              </div>
              <span className={`mt-1 text-xs ${index <= currentStep ? "text-gray-900" : "text-gray-500"}`}>{step.title}</span>
            </div>
          ))}
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-black rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-sm text-gray-500 text-center mt-2">Paso {currentStep + 1} de {steps.length}</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <currentStepData.icon className="h-5 w-5 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-black">{currentStepData.title}</h2>
              <p className="text-gray-500">{currentStepData.description}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {currentStepData.id === "store" && (
            <div className="space-y-4">
              <Input label="Nombre de la tienda *" value={formData.storeName} onChange={(e) => handleChange("storeName", e.target.value)} placeholder="Mi Tienda Increíble" required />
              <Input label="Subdominio *" value={formData.storeSlug} onChange={handleSlugChange} placeholder="mi-tienda" required hint=".borderless.shop" />
            </div>
          )}

          {currentStepData.id === "currency" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <select value={formData.currency} onChange={(e) => handleChange("currency", e.target.value)} className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black">
                <option value="USD">USD - US Dollar ($)</option>
                <option value="EUR">EUR - Euro (€)</option>
                <option value="MXN">MXN - Mexican Peso ($)</option>
                <option value="COP">COP - Colombian Peso ($)</option>
                <option value="ARS">ARS - Argentine Peso ($)</option>
                <option value="BRL">BRL - Brazilian Real (R$)</option>
                <option value="CLP">CLP - Chilean Peso ($)</option>
                <option value="PEN">PEN - Peruvian Sol (S/)</option>
              </select>
              <select value={formData.timezone} onChange={(e) => handleChange("timezone", e.target.value)} className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black">
                <option value="America/Mexico_City">México (CDMX)</option>
                <option value="America/Bogota">Colombia (Bogotá)</option>
                <option value="America/Argentina/Buenos_Aires">Argentina (Buenos Aires)</option>
                <option value="America/Sao_Paulo">Brasil (São Paulo)</option>
                <option value="America/Santiago">Chile (Santiago)</option>
                <option value="America/Lima">Perú (Lima)</option>
                <option value="America/New_York">US Eastern</option>
                <option value="America/Los_Angeles">US Pacific</option>
                <option value="Europe/Madrid">España (Madrid)</option>
              </select>
            </div>
          )}

          {currentStepData.id === "billing" && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Conecta Stripe después</h3>
              <p className="text-gray-500 mb-6 max-w-sm mx-auto">Podrás configurar Stripe Connect en Configuración > Pagos para empezar a recibir pagos reales.</p>
              <Button variant="outline" onClick={() => router.push("/dashboard/settings/payments")}>Configurar Stripe ahora</Button>
            </div>
          )}

          <div className="flex justify-between pt-4 border-t border-gray-200">
            <Button variant="outline" onClick={handleBack} disabled={currentStep === 0}>Atrás</Button>
            <Button variant="rebel" onClick={handleNext} loading={isSubmitting}>{currentStep === steps.length - 1 ? "Comenzar a vender" : "Continuar"}<ArrowRight className="h-4 w-4 ml-2" /></Button>
          </div>
        </CardContent>
      </Card>

      <p className="text-center text-sm text-gray-500">
        <Link href="/dashboard" className="underline hover:text-black">Saltar onboarding →</Link>
      </p>
    </div>
  );
}
