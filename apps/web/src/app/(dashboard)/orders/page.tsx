"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@borderless/ui/components/button";
import { Input } from "@borderless/ui/components/input";
import { Select } from "@borderless/ui/components/select";
import { Badge } from "@borderless/ui/components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@borderless/ui/components/card";
import { Search, Filter, Eye, Truck, RefreshCw, DollarSign, Package } from "lucide-react";

const statusOptions = [
  { value: "all", label: "Todos" },
  { value: "PENDING", label: "Pendientes" },
  { value: "CONFIRMED", label: "Confirmados" },
  { value: "PROCESSING", label: "Procesando" },
  { value: "SHIPPED", label: "Enviados" },
  { value: "DELIVERED", label: "Entregados" },
  { value: "CANCELLED", label: "Cancelados" },
];

const paymentStatusOptions = [
  { value: "all", label: "Todos" },
  { value: "PENDING", label: "Pendientes" },
  { value: "PAID", label: "Pagados" },
  { value: "FAILED", label: "Fallidos" },
  { value: "REFUNDED", label: "Reembolsados" },
];

const mockOrders = [
  { id: "ord_1", orderNumber: "BL-001", customer: { name: "Juan Pérez", email: "juan@email.com" }, status: "DELIVERED", paymentStatus: "PAID", total: 8997, currency: "USD", items: 3, placedAt: "2024-01-15T10:30:00Z" },
  { id: "ord_2", orderNumber: "BL-002", customer: { name: "María García", email: "maria@email.com" }, status: "SHIPPED", paymentStatus: "PAID", total: 3499, currency: "USD", items: 1, placedAt: "2024-01-16T14:22:00Z" },
  { id: "ord_3", orderNumber: "BL-003", customer: { name: "Carlos López", email: "carlos@email.com" }, status: "PROCESSING", paymentStatus: "PAID", total: 12999, currency: "USD", items: 2, placedAt: "2024-01-17T09:15:00Z" },
  { id: "ord_4", orderNumber: "BL-004", customer: { name: "Ana Martínez", email: "ana@email.com" }, status: "PENDING", paymentStatus: "PENDING", total: 5999, currency: "USD", items: 1, placedAt: "2024-01-18T16:45:00Z" },
  { id: "ord_5", orderNumber: "BL-005", customer: { name: "Pedro Ruiz", email: "pedro@email.com" }, status: "CANCELLED", paymentStatus: "REFUNDED", total: 2499, currency: "USD", items: 1, placedAt: "2024-01-19T11:00:00Z" },
];

const getStatusBadge = (status) => {
  switch (status) {
    case "DELIVERED": return <Badge variant="success">Entregado</Badge>;
    case "SHIPPED": return <Badge variant="info">Enviado</Badge>;
    case "PROCESSING": return <Badge variant="default">Procesando</Badge>;
    case "CONFIRMED": return <Badge variant="secondary">Confirmado</Badge>;
    case "PENDING": return <Badge variant="warning">Pendiente</Badge>;
    case "CANCELLED": return <Badge variant="destructive">Cancelado</Badge>;
    default: return <Badge variant="outline">{status}</Badge>;
  }
};

const getPaymentStatusBadge = (status) => {
  switch (status) {
    case "PAID": return <Badge variant="success">Pagado</Badge>;
    case "PENDING": return <Badge variant="warning">Pendiente</Badge>;
    case "FAILED": return <Badge variant="destructive">Fallido</Badge>;
    case "REFUNDED": return <Badge variant="secondary">Reembolsado</Badge>;
    default: return <Badge variant="outline">{status}</Badge>;
  }
};

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentStatusFilter, setPaymentStatusFilter] = useState("all");

  const filteredOrders = mockOrders.filter((o) => {
    const matchesSearch = o.orderNumber.toLowerCase().includes(search.toLowerCase()) || o.customer.name.toLowerCase().includes(search.toLowerCase()) || o.customer.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || o.status === statusFilter;
    const matchesPayment = paymentStatusFilter === "all" || o.paymentStatus === paymentStatusFilter;
    return matchesSearch && matchesStatus && matchesPayment;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-black">Órdenes</h1>
          <p className="text-gray-500 mt-1">Gestiona y rastrea tus órdenes</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><RefreshCw className="h-4 w-4 mr-2" />Actualizar</Button>
          <Button variant="outline" size="sm">Exportar CSV</Button>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input placeholder="Buscar por #orden, cliente, email..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} options={statusOptions} className="w-full sm:w-48" />
            <Select value={paymentStatusFilter} onChange={(e) => setPaymentStatusFilter(e.target.value)} options={paymentStatusOptions} className="w-full sm:w-48" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-0">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-16">
              <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-1">{search || statusFilter !== "all" || paymentStatusFilter !== "all" ? "No se encontraron órdenes" : "No hay órdenes aún"}</h3>
              <p className="text-gray-500 mb-6">{search || statusFilter !== "all" || paymentStatusFilter !== "all" ? "Intenta cambiar los filtros" : "Cuando recibas tu primera orden, aparecerá aquí."}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full" role="table">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Orden</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Cliente</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Artículos</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Total</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Estado</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Pago</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Fecha</th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-mono font-medium text-gray-900">{order.orderNumber}</p>
                          <p className="text-xs text-gray-500">{order.id}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <div>
                          <p className="font-medium text-gray-900">{order.customer.name}</p>
                          <p className="text-sm text-gray-500">{order.customer.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span className="text-sm text-gray-600">{order.items} productos</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium text-gray-900">${(order.total / 100).toFixed(2)} {order.currency}</span>
                      </td>
                      <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
                      <td className="px-6 py-4 hidden lg:table-cell">{getPaymentStatusBadge(order.paymentStatus)}</td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span className="text-sm text-gray-500">{new Date(order.placedAt).toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link href={"/dashboard/orders/" + order.id} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"><Eye className="h-4 w-4" /></Link>
                          {(order.status === "CONFIRMED" || order.status === "PROCESSING") && <Button variant="outline" size="sm" className="gap-1"><Truck className="h-3.5 w-3.5" />Enviar</Button>}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <p className="text-sm text-gray-500">Mostrando {filteredOrders.length} de {mockOrders.length} órdenes</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>Anterior</Button>
              <Button variant="outline" size="sm" disabled>Siguiente</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
