"use client";

import { Button } from "@borderless/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@borderless/ui/components/card";
import { Badge } from "@borderless/ui/components/badge";
import { Badge as BadgeIcon, Edit, Trash2, ArrowLeft, ExternalLink, Eye, Package, DollarSign, Package as PackageIcon } from "lucide-react";
import Link from "next/link";

const mockProduct = {
  id: "1",
  name: "Camiseta Básica Negra",
  description: "Nuestra camiseta básica de algodón 100% orgánico. Corte clásico, suave al tacto y duradera. Perfecta para el día a día o como base para tus outfits.",
  shortDescription: "Camiseta 100% algodón orgánico, corte clásico.",
  price: 2999,
  compareAtPrice: 3999,
  costPerItem: 1200,
  sku: "CAM-001-NEG",
  barcode: "1234567890123",
  trackQuantity: true,
  quantity: 150,
  allowBackorder: false,
  weight: 200,
  weightUnit: "GRAM",
  status: "ACTIVE",
  featured: true,
  metaTitle: "Camiseta Básica Negra | Mi Tienda",
  metaDescription: "Compra la mejor camiseta básica negra de algodón orgánico. Envío gratis en pedidos +$50.",
  images: [],
  variants: [
    { name: "S / Negro", price: 2999, quantity: 30 },
    { name: "M / Negro", price: 2999, quantity: 50 },
    { name: "L / Negro", price: 2999, quantity: 40 },
    { name: "XL / Negro", price: 2999, quantity: 30 },
  ],
  categories: ["Ropa", "Camisetas"],
  createdAt: "2023-12-01T10:00:00Z",
  updatedAt: "2024-01-15T14:30:00Z",
};

export default function ProductDetailPage({ params }) {
  const product = mockProduct;

  const getStatusBadge = (status) => {
    switch (status) {
      case "ACTIVE": return <Badge variant="success">Activo</Badge>;
      case "DRAFT": return <Badge variant="warning">Borrador</Badge>;
      case "ARCHIVED": return <Badge variant="secondary">Archivado</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link href="/dashboard/products" className="flex items-center gap-2 text-gray-500 hover:text-black">
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          Volver a productos
        </Link>
        <div className="flex items-center gap-3">
          <Link href={`/dashboard/products/${product.id}/edit`}>
            <Button variant="outline">
              <Edit className="h-4 w-4 mr-2" aria-hidden="true" />
              Editar
            </Button>
          </Link>
          <Link href={`/${product.slug || "product/" + product.id}`} target="_blank" rel="noopener noreferrer">
            <Button variant="outline">
              <ExternalLink className="h-4 w-4 mr-2" aria-hidden="true" />
              Ver en tienda
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl font-bold text-black">{product.name}</h1>
                    {getStatusBadge(product.status)}
                    {product.featured && <Badge variant="default">Destacado</Badge>}
                  </div>
                  <p className="text-gray-500">{product.shortDescription}</p>
                  <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <BadgeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      SKU: {product.sku}
                    </span>
                    {product.barcode && (
                      <span className="flex items-center gap-1">
                        <PackageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        {product.barcode}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-3.5 w-3.5" aria-hidden="true" />
                      Costo: ${(product.costPerItem / 100).toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Package className="h-16 w-16 text-gray-400" aria-hidden="true" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Precios</CardTitle></CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Precio de venta</p>
                <p className="text-2xl font-bold text-black">${(product.price / 100).toFixed(2)}</p>
              </div>
              {product.compareAtPrice && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500">Precio comparado</p>
                  <p className="text-2xl font-bold text-gray-400 line-through">${(product.compareAtPrice / 100).toFixed(2)}</p>
                </div>
              )}
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Margen estimado</p>
                <p className="text-2xl font-bold text-green-600">
                  {(((product.price - product.costPerItem) / product.price) * 100).toFixed(0)}%
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Inventario</CardTitle></CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div className="p-4 border border-gray-200 rounded-lg">
                <p className="text-sm text-gray-500">Stock disponible</p>
                <p className="text-2xl font-bold text-black">
                  {product.quantity}
                  {product.quantity === 0 && <span className="ml-2 text-red-500">(Agotado)</span>}
                  {product.quantity > 0 && product.quantity < 10 && <span className="ml-2 text-yellow-500">(Bajo)</span>}
                </p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <p className="text-sm text-gray-500">Rastrear inventario</p>
                <p className="text-2xl font-bold text-black">{product.trackQuantity ? "Sí" : "No"}</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <p className="text-sm text-gray-500">Permitir backorder</p>
                <p className="text-2xl font-bold text-black">{product.allowBackorder ? "Sí" : "No"}</p>
              </div>
            </CardContent>
          </Card>

          {product.variants && product.variants.length > 0 && (
            <Card>
              <CardHeader><CardTitle>Variantes ({product.variants.length})</CardTitle></CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500 uppercase">Variante</th>
                        <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500 uppercase">Precio</th>
                        <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500 uppercase">Stock</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {product.variants.map((variant, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-900">{variant.name}</td>
                          <td className="px-4 py-3 text-gray-600">${(variant.price / 100).toFixed(2)}</td>
                          <td className="px-4 py-3">
                            <span className={variant.quantity === 0 ? "text-red-600" : variant.quantity < 10 ? "text-yellow-600" : "text-gray-900"}>
                              {variant.quantity}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader><CardTitle>Descripción completa</CardTitle></CardHeader>
            <CardContent>
              <div className="prose prose-gray max-w-none">
                <p className="whitespace-pre-wrap">{product.description}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>SEO</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">Meta título</p>
                <p className="font-medium text-gray-900">{product.metaTitle}</p>
                <p className="text-xs text-gray-500 mt-1">{product.metaTitle.length}/60 caracteres</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">Meta descripción</p>
                <p className="font-medium text-gray-900">{product.metaDescription}</p>
                <p className="text-xs text-gray-500 mt-1">{product.metaDescription.length}/160 caracteres</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Estado</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-600">Estado actual</span>
                {getStatusBadge(product.status)}
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Destacado en home</p>
                  <p className="text-sm text-gray-500">Visible en página principal</p>
                </div>
                <span className={product.featured ? "text-green-600" : "text-gray-400"}>
                  {product.featured ? "✓ Activado" : "✗ Desactivado"}
                </span>
              </div>
              <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                <span className="text-sm text-gray-600">Creado</span>
                <span className="font-medium text-gray-900">
                  {new Date(product.createdAt).toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric" })}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Actualizado</span>
                <span className="font-medium text-gray-900">
                  {new Date(product.updatedAt).toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric" })}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Envío</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-gray-500">Peso</p>
                  <p className="font-medium text-gray-900">
                    {product.weight} {product.weightUnit === "GRAM" ? "g" : product.weightUnit === "KILOGRAM" ? "kg" : "oz"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Dimensiones</p>
                  <p className="font-medium text-gray-900">No especificadas</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Categorías</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {product.categories.map((cat) => (
                  <Badge key={cat} variant="outline">{cat}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="text-red-600 flex items-center gap-2">
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Zona de peligro
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 mb-4">
                Estas acciones son irreversibles. Ten cuidado.
              </p>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start text-red-600 hover:bg-red-50 border-red-200">
                  <Trash2 className="h-4 w-4 mr-2" aria-hidden="true" />
                  Archivar producto
                </Button>
                <Button variant="outline" className="w-full justify-start text-red-600 hover:bg-red-50 border-red-200">
                  <Trash2 className="h-4 w-4 mr-2" aria-hidden="true" />
                  Eliminar permanentemente
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}