"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@borderless/ui/components/button";
import { Input } from "@borderless/ui/components/input";
import { Textarea } from "@borderless/ui/components/textarea";
import { Select } from "@borderless/ui/components/select";
import { Label } from "@borderless/ui/components/label";
import { Card, CardContent, CardHeader, CardTitle } from "@borderless/ui/components/card";
import { ArrowLeft, Plus, Image, X } from "lucide-react";
import Link from "next/link";

const statusOptions = [
  { value: "DRAFT", label: "Borrador" },
  { value: "ACTIVE", label: "Activo" },
  { value: "ARCHIVED", label: "Archivado" },
];

const weightUnitOptions = [
  { value: "GRAM", label: "Gramos (g)" },
  { value: "KILOGRAM", label: "Kilogramos (kg)" },
  { value: "OUNCE", label: "Onzas (oz)" },
  { value: "POUND", label: "Libras (lb)" },
];

export default function NewProductPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [images, setImages] = useState([]);
  const [variants, setVariants] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    shortDescription: "",
    price: "",
    compareAtPrice: "",
    costPerItem: "",
    sku: "",
    barcode: "",
    trackQuantity: true,
    quantity: "",
    allowBackorder: false,
    weight: "",
    weightUnit: "GRAM",
    status: "DRAFT",
    featured: false,
    metaTitle: "",
    metaDescription: "",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    router.push("/dashboard/products");
    router.refresh();
  };

  const addVariant = () => {
    setVariants([...variants, { name: "", price: "", quantity: "" }]);
  };

  const removeVariant = (index) => {
    setVariants(variants.filter((_, i) => i !== index));
  };

  const updateVariant = (index, field, value) => {
    setVariants(
      variants.map((v, i) => (i === index ? { ...v, [field]: value } : v))
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link
          href="/dashboard/products"
          className="flex items-center gap-2 text-gray-500 hover:text-black"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          Volver a productos
        </Link>
        <div className="flex gap-3">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancelar
          </Button>
          <Button type="submit" variant="rebel" loading={isSubmitting}>
            Crear producto
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Información básica</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Nombre del producto *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Ej: Camiseta Básica Negra"
                  required
                  maxLength={100}
                />
              </div>

              <div>
                <Label htmlFor="description">Descripción completa</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Describe tu producto en detalle..."
                  rows={6}
                />
              </div>

              <div>
                <Label htmlFor="shortDescription">Descripción corta</Label>
                <Textarea
                  id="shortDescription"
                  value={formData.shortDescription}
                  onChange={(e) => handleChange("shortDescription", e.target.value)}
                  placeholder="Resumen breve para listados..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Precios</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <Label htmlFor="price">Precio * (en centavos)</Label>
                  <Input
                    id="price"
                    type="number"
                    min="0"
                    value={formData.price}
                    onChange={(e) => handleChange("price", e.target.value)}
                    placeholder="2999"
                    required
                    hint="Ej: 2999 = $29.99"
                  />
                </div>
                <div>
                  <Label htmlFor="compareAtPrice">Precio comparado (en centavos)</Label>
                  <Input
                    id="compareAtPrice"
                    type="number"
                    min="0"
                    value={formData.compareAtPrice}
                    onChange={(e) => handleChange("compareAtPrice", e.target.value)}
                    placeholder="3999"
                    hint="Precio tachado para ofertas"
                  />
                </div>
                <div>
                  <Label htmlFor="costPerItem">Costo por unidad (en centavos)</Label>
                  <Input
                    id="costPerItem"
                    type="number"
                    min="0"
                    value={formData.costPerItem}
                    onChange={(e) => handleChange("costPerItem", e.target.value)}
                    placeholder="1500"
                    hint="Para calcular márgenes"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Inventario</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Label htmlFor="trackQuantity" className="cursor-pointer">
                  <input
                    id="trackQuantity"
                    type="checkbox"
                    checked={formData.trackQuantity}
                    onChange={(e) => handleChange("trackQuantity", e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black"
                  />
                  Rastrear cantidad
                </Label>
              </div>

              {formData.trackQuantity && (
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <Label htmlFor="quantity">Cantidad disponible</Label>
                    <Input
                      id="quantity"
                      type="number"
                      min="0"
                      value={formData.quantity}
                      onChange={(e) => handleChange("quantity", e.target.value)}
                      placeholder="100"
                    />
                  </div>
                  <div>
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      value={formData.sku}
                      onChange={(e) => handleChange("sku", e.target.value)}
                      placeholder="CAM-001"
                    />
                  </div>
                  <div>
                    <Label htmlFor="barcode">Código de barras (GTIN/UPC)</Label>
                    <Input
                      id="barcode"
                      value={formData.barcode}
                      onChange={(e) => handleChange("barcode", e.target.value)}
                      placeholder="1234567890123"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4">
                <Label htmlFor="allowBackorder" className="cursor-pointer">
                  <input
                    id="allowBackorder"
                    type="checkbox"
                    checked={formData.allowBackorder}
                    onChange={(e) => handleChange("allowBackorder", e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black"
                  />
                  Permitir pedidos sin stock (backorder)
                </Label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Envío</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <Label htmlFor="weight">Peso</Label>
                  <Input
                    id="weight"
                    type="number"
                    min="0"
                    step="0.1"
                    value={formData.weight}
                    onChange={(e) => handleChange("weight", e.target.value)}
                    placeholder="200"
                  />
                </div>
                <div>
                  <Label htmlFor="weightUnit">Unidad</Label>
                  <Select
                    id="weightUnit"
                    value={formData.weightUnit}
                    onChange={(e) => handleChange("weightUnit", e.target.value)}
                    options={weightUnitOptions}
                  />
                </div>
                <div>
                  <Label htmlFor="dimensions">Dimensiones (LxWxH en cm)</Label>
                  <Input
                    id="dimensions"
                    value=""
                    onChange={() => {}}
                    placeholder="30x20x5"
                    hint="Largo x Ancho x Alto"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Variantes</CardTitle>
              {variants.length === 0 && (
                <Button type="button" variant="outline" size="sm" onClick={addVariant}>
                  <Plus className="h-4 w-4 mr-1" aria-hidden="true" />
                  Agregar variante
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {variants.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p className="mb-4">Este producto no tiene variantes aún.</p>
                  <Button type="button" variant="outline" onClick={addVariant}>
                    <Plus className="h-4 w-4 mr-1" aria-hidden="true" />
                    Agregar primera variante
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {variants.map((variant, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-medium text-gray-900">Variante {index + 1}</h4>
                        <button
                          type="button"
                          onClick={() => removeVariant(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-3">
                        <Input
                          label="Nombre (ej: Talla M / Negro)"
                          value={variant.name}
                          onChange={(e) => updateVariant(index, "name", e.target.value)}
                          placeholder="Talla M / Negro"
                        />
                        <Input
                          label="Precio (centavos)"
                          type="number"
                          value={variant.price}
                          onChange={(e) => updateVariant(index, "price", e.target.value)}
                          placeholder="2999"
                        />
                        <Input
                          label="Stock"
                          type="number"
                          value={variant.quantity}
                          onChange={(e) => updateVariant(index, "quantity", e.target.value)}
                          placeholder="50"
                        />
                      </div>
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={addVariant}>
                    <Plus className="h-4 w-4 mr-1" aria-hidden="true" />
                    Agregar otra variante
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>SEO</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                label="Meta título"
                value={formData.metaTitle}
                onChange={(e) => handleChange("metaTitle", e.target.value)}
                placeholder="Camiseta Básica Negra | Mi Tienda"
                hint="Máx. 60 caracteres"
              />
              <Textarea
                label="Meta descripción"
                value={formData.metaDescription}
                onChange={(e) => handleChange("metaDescription", e.target.value)}
                placeholder="Compra la mejor camiseta básica negra..."
                rows={3}
                hint="Máx. 160 caracteres"
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Estado y visibilidad</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="status">Estado</Label>
                <Select
                  id="status"
                  value={formData.status}
                  onChange={(e) => handleChange("status", e.target.value)}
                  options={statusOptions}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Producto destacado</p>
                  <p className="text-sm text-gray-500">Mostrar en la página de inicio</p>
                </div>
                <Label className="cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => handleChange("featured", e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-black/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
                </Label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Imágenes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-black transition-colors"
                role="button"
                tabIndex={0}
              >
                <Image className="h-12 w-12 text-gray-400 mx-auto mb-3" aria-hidden="true" />
                <p className="text-gray-600">Arrastra imágenes aquí o haz clic para subir</p>
                <p className="text-sm text-gray-400 mt-1">PNG, JPG, WebP hasta 10MB</p>
              </div>

              {images.length > 0 && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {images.map((image, index) => (
                    <div key={index} className="relative aspect-square rounded-lg overflow-hidden">
                      <img src={image} alt={`Producto ${index + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        className="absolute top-2 right-2 p-1 bg-black/50 text-white rounded-full hover:bg-black transition-colors"
                        aria-label="Eliminar imagen"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}