"use client";

import { Button } from "@borderless/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@borderless/ui/components/card";
import { Badge } from "@borderless/ui/components/badge";
import { TrendingUp, TrendingDown, DollarSign, Package, Users, ShoppingBag, Calendar, ChevronLeft, ChevronRight } from "lucide-react";

const metrics = [
  { name: "Ingresos totales", value: "$12,450.00", change: "+12.5%", trend: "up", icon: DollarSign, color: "bg-green-100 text-green-600" },
  { name: "Órdenes", value: "342", change: "+8.2%", trend: "up", icon: ShoppingBag, color: "bg-blue-100 text-blue-600" },
  { name: "Clientes nuevos", value: "89", change: "-3.1%", trend: "down", icon: Users, color: "bg-purple-100 text-purple-600" },
  { name: "Producto más vendido", value: "Camiseta Básica", change: "234 unidades", trend: "up", icon: Package, color: "bg-orange-100 text-orange-600" },
];

const chartData = [
  { date: "Ene", revenue: 4200, orders: 120 },
  { date: "Feb", revenue: 3800, orders: 110 },
  { date: "Mar", revenue: 5100, orders: 145 },
  { date: "Abr", revenue: 4800, orders: 135 },
  { date: "May", revenue: 6200, orders: 165 },
  { date: "Jun", revenue: 5900, orders: 158 },
];

const topProducts = [
  { name: "Camiseta Básica Negra", sold: 234, revenue: 7020 },
  { name: "Hoodie Premium Gris", sold: 156, revenue: 9360 },
  { name: "Gorra Snapback", sold: 98, revenue: 1960 },
  { name: "Calcetines Pack 3", sold: 87, revenue: 1131 },
  { name: "Mochila Urban", sold: 45, revenue: 3150 },
];

const recentActivity = [
  { type: "order", message: "Nueva orden #BL-042 de $89.99", time: "Hace 5 min" },
  { type: "customer", message: "Nuevo cliente: Pedro Ruiz", time: "Hace 12 min" },
  { type: "order", message: "Orden #BL-041 marcada como enviada", time: "Hace 28 min" },
  { type: "product", message: "Stock bajo: Gorra Snapback (5 unidades)", time: "Hace 1 hora" },
  { type: "order", message: "Nueva orden #BL-040 de $45.00", time: "Hace 2 horas" },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-black">Analytics</h1><p className="text-gray-500 mt-1">Métricas y rendimiento de tu tienda</p></div>
        <div className="flex items-center gap-2"><Button variant="outline" size="sm"><ChevronLeft className="h-4 w-4" /></Button><span className="px-3 py-1 text-sm font-medium text-gray-700 bg-gray-100 rounded">Últimos 30 días</span><Button variant="outline" size="sm"><ChevronRight className="h-4 w-4" /></Button></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{metrics.map((m)=>(<Card key={m.name} className="p-6"><div className="flex items-center justify-between"><div><p className="text-sm font-medium text-gray-500">{m.name}</p><p className="text-3xl font-bold text-black mt-1">{m.value}</p><div className="flex items-center gap-1 mt-2">{m.trend==="up"?<TrendingUp className="h-4 w-4 text-green-600"/>:<TrendingDown className="h-4 w-4 text-red-600"/><span className={`text-sm font-medium ${m.trend==="up"?"text-green-600":"text-red-600"}`}>{m.change}</span><span className="text-sm text-gray-500">vs mes anterior</span></div></div><div className={`${m.color} p-3 rounded-lg`}><m.icon className="h-6 w-6"/></div></div></Card>))}</div>
      <div className="grid gap-6 lg:grid-cols-2"><Card><CardHeader><CardTitle className="flex items-center justify-between">Ingresos y órdenes<Badge variant="outline">Últimos 6 meses</Badge></CardTitle></CardHeader><CardContent><div className="space-y-4" style={{height:"300px"}}>{chartData.map((p)=>{const maxR=Math.max(...chartData.map(d=>d.revenue));const maxO=Math.max(...chartData.map(d=>d.orders));const rh=(p.revenue/maxR)*200;const oh=(p.orders/maxO)*200;return(<div key={p.date} className="flex items-end justify-center gap-4 h-64"><div className="flex-1 flex items-end justify-center gap-2"><div className="w-full max-w-[40px] bg-black rounded-t" style={{height:`${rh}px`}} title={`$${(p.revenue/100).toFixed(2)}`}/><div className="w-full max-w-[40px] bg-gray-300 rounded-t" style={{height:`${oh}px`}} title={`${p.orders} órdenes`}/></div><span className="text-xs text-gray-500 w-16 text-center">{p.date}</span></div>);})}<div className="flex items-center justify-center gap-4 text-sm text-gray-500"><div className="flex items-center gap-1"><div className="w-3 h-3 bg-black rounded"/><span>Ingresos</span></div><div className="flex items-center gap-1"><div className="w-3 h-3 bg-gray-300 rounded"/><span>Órdenes</span></div></div></CardContent></Card><Card><CardHeader><CardTitle>Productos más vendidos</CardTitle></CardHeader><CardContent><div className="space-y-4">{topProducts.map((p,i)=>(<div key={p.name} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50"><div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center font-bold text-black">{i+1}</div><div className="flex-1 min-w-0"><p className="font-medium text-gray-900 truncate">{p.name}</p><p className="text-sm text-gray-500">{p.sold} vendidos · ${(p.revenue/100).toFixed(2)}</p></div><Badge variant="secondary">{p.sold} unds</Badge></div>))}</div></CardContent></Card></div><Card><CardHeader><CardTitle>Actividad reciente</CardTitle></CardHeader><CardContent><div className="space-y-3">{recentActivity.map((a,i)=>(<div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50"><div className={`w-8 h-8 rounded-full flex items-center justify-center ${a.type==="order"?"bg-green-100 text-green-600":a.type==="customer"?"bg-blue-100 text-blue-600":a.type==="product"?"bg-yellow-100 text-yellow-600":"bg-gray-100 text-gray-600"}`}>{a.type==="order"&&<ShoppingBag className="h-4 w-4"/}{a.type==="customer"&&<Users className="h-4 w-4"/}{a.type==="product"&&<Package className="h-4 w-4"/></div><div className="flex-1"><p className="text-sm text-gray-900">{a.message}</p></div><span className="text-xs text-gray-500">{a.time}</span></div>))}</div></CardContent></Card></div>
  );
}
