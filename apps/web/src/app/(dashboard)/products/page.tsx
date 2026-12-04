"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@borderless/ui/components/button";
import { Input } from "@borderless/ui/components/input";
import { Select } from "@borderless/ui/components/select";
import { Badge } from "@borderless/ui/components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@borderless/ui/components/card";
import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Eye, Package, AlertTriangle } from "lucide-react";

const statusOptions = [
  { value: "all", label: "Todos los estados" },
  { value: "ACTIVE", label: "Activos" },
  { value: "DRAFT", label: "Borradores" },
  { value: "ARCHIVED", label: "Archivados" },
];

const mockProducts = [
  { id: "1", name: "Camiseta Básica", sku: "CAM-001", price: 2999, compareAtPrice: 3999, status: "ACTIVE", quantity: 150, image: null },
  { id: "2", name: "Hoodie Premium", sku: "HOD-002", price: 5999, compareAtPrice: null, status: "ACTIVE", quantity: 75, image: null },
  { id: "3", name: "Gorra Snapback", sku: "GOR-003", price: 1999, compareAtPrice: 2499, status: "DRAFT", quantity: 0, image: null },
  { id: "4", name: "Calcetines Pack 3", sku: "CAL-004", price: 1299, compareAtPrice: null, status: "ARCHIVED", quantity: 200, image: null },
];

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const filteredProducts = mockProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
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
        <div>
          <h1 className="text-2xl font-bold text-black">Productos</h1>
          <p className="text-gray-500 mt-1">Gestiona tu catálogo de productos</p>
        </div>
        <Link href="/dashboard/products/new"><Button variant="rebel"><Plus className="h-4 w-4 mr-2" />Nuevo producto</Button></Link>
      </div>
      <Card><CardContent className="pt-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" /><Input placeholder="Buscar por nombre, SKU..." value={search} onChange={(e)=>setSearch(e.target.value)} className="pl-10" /></div>
          <Select value={statusFilter} onChange={(e)=>setStatusFilter(e.target.value)} options={statusOptions} className="w-full sm:w-48" />
          <Select value={sortBy} onChange={(e)=>setSortBy(e.target.value)} options={[{value:"name",label:"Nombre A-Z"},{value:"price",label:"Precio menor-mayor"},{value:"quantity",label:"Stock"},{value:"createdAt",label:"Más recientes"}]} className="w-full sm:w-48" />
        </div></CardContent></Card>
      <Card><CardContent className="pt-0">{filteredProducts.length===0?(<div className="text-center py-16"><Package className="h-12 w-12 text-gray-300 mx-auto mb-4"/><h3 className="text-lg font-medium text-gray-900 mb-1">{search||statusFilter!=="all"?"No se encontraron productos":"No hay productos aún"}</h3><p className="text-gray-500 mb-6">{search||statusFilter!=="all"?"Intenta cambiar los filtros de búsqueda":"Crea tu primer producto para empezar a vender"}</p>{!search&&statusFilter==="all"&&<Link href="/dashboard/products/new"><Button variant="rebel"><Plus className="h-4 w-4 mr-2"/>Crear producto</Button></Link>}</div>):(<div className="overflow-x-auto"><table className="w-full"><thead><tr className="border-b border-gray-200 bg-gray-50"><th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Producto</th><th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">SKU</th><th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Precio</th><th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Stock</th><th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Estado</th><th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Acciones</th></tr></thead><tbody className="divide-y divide-gray-100">{filteredProducts.map((product)=>(<tr key={product.id} className="hover:bg-gray-50"><td className="px-6 py-4"><div className="flex items-center gap-4"><div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center"><Package className="h-6 w-6 text-gray-400"/></div><div><p className="font-medium text-gray-900">{product.name}</p><p className="text-sm text-gray-500">ID: {product.id}</p></div></div></td><td className="px-6 py-4 text-sm text-gray-500 hidden md:table-cell">{product.sku}</td><td className="px-6 py-4 hidden lg:table-cell"><div className="flex items-center gap-2"><span className="font-medium text-gray-900">${(product.price/100).toFixed(2)}</span>{product.compareAtPrice&&<span className="text-sm text-gray-400 line-through">${(product.compareAtPrice/100).toFixed(2)}</span>}</div></td><td className="px-6 py-4 text-sm hidden md:table-cell"><span className={product.quantity===0?"text-red-600 font-medium":product.quantity<10?"text-yellow-600 font-medium":"text-gray-900"}>{product.quantity}{product.quantity===0&&<AlertTriangle className="h-3.5 w-3.5 ml-1 inline"/>}</span></td><td className="px-6 py-4">{getStatusBadge(product.status)}</td><td className="px-6 py-4 text-right"><div className="flex items-center justify-end gap-2"><Link href={`/dashboard/products/${product.id}`} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-900"><Eye className="h-4 w-4"/></Link><Link href={`/dashboard/products/${product.id}/edit`} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-900"><Edit className="h-4 w-4"/></Link><button className="p-2 rounded-lg hover:bg-red-50 text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4"/></button></div></td></tr>))}</tbody></table></div>)}<div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between"><p className="text-sm text-gray-500">Mostrando {filteredProducts.length} de {mockProducts.length} productos</p><div className="flex items-center gap-2"><Button variant="outline" size="sm" disabled>Anterior</Button><Button variant="outline" size="sm" disabled>Siguiente</Button></div></div></CardContent></Card>
    </div>
  );
}
