"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TrendingUp, TrendingDown, AlertTriangle, DollarSign, ShoppingCart, Users, Store, Monitor, Sparkles } from "lucide-react";

// Datos de ejemplo
const kpis = {
  ventasHoy: 12450.50,
  ventasAyer: 10200.00,
  productosVendidos: 87,
  productosAyer: 65,
  ticketPromedio: 143.11,
  ticketAyer: 156.92,
  stockBajo: 12,
};

const ventasPorCanal = {
  online: 7250.50,
  presencial: 5200.00,
};

const topProductos = [
  { id: 1, nombre: "Cien años de soledad", ventas: 24, ingresos: 4800.00, categoria: "Novela" },
  { id: 2, nombre: "El principito", ventas: 18, ingresos: 2700.00, categoria: "Infantil" },
  { id: 3, nombre: "1984", ventas: 15, ingresos: 3750.00, categoria: "Ficción" },
  { id: 4, nombre: "Harry Potter y la piedra filosofal", ventas: 12, ingresos: 3600.00, categoria: "Fantasía" },
  { id: 5, nombre: "Don Quijote de la Mancha", ventas: 10, ingresos: 2500.00, categoria: "Clásico" },
];

const alertasInventario = [
  { id: 1, producto: "El nombre del viento", stock: 3, minimo: 10, prioridad: "alta" },
  { id: 2, producto: "Sapiens", stock: 5, minimo: 15, prioridad: "alta" },
  { id: 3, producto: "Así habló Zaratustra", stock: 7, minimo: 10, prioridad: "media" },
  { id: 4, producto: "Crimen y castigo", stock: 8, minimo: 12, prioridad: "media" },
];

export default function DashboardPage() {
  const calcularPorcentaje = (actual: number, anterior: number) => {
    const diff = ((actual - anterior) / anterior) * 100;
    return { valor: Math.abs(diff).toFixed(1), aumento: diff > 0 };
  };

  const ventasChange = calcularPorcentaje(kpis.ventasHoy, kpis.ventasAyer);
  const productosChange = calcularPorcentaje(kpis.productosVendidos, kpis.productosAyer);
  const ticketChange = calcularPorcentaje(kpis.ticketPromedio, kpis.ticketAyer);
  const porcentajeOnline = (ventasPorCanal.online / kpis.ventasHoy) * 100;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Resumen general de tu librería
          </p>
        </div>
        <Badge variant="outline" className="w-fit px-4 py-2 text-sm font-medium bg-primary/5 border-primary/20">
          {new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}
        </Badge>
      </div>

      {/* KPIs Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Ventas Hoy */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-blue-500/5 bg-gradient-to-br from-white to-blue-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Ventas Hoy</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <DollarSign className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${kpis.ventasHoy.toLocaleString("es-ES", { minimumFractionDigits: 2 })}</div>
            <div className="flex items-center mt-3">
              <Badge className={`text-xs px-2.5 py-1 ${ventasChange.aumento ? "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20" : "bg-red-500/10 text-red-600 hover:bg-red-500/20"}`}>
                {ventasChange.aumento ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
                {ventasChange.valor}%
              </Badge>
              <span className="ml-2 text-xs text-muted-foreground">vs ayer</span>
            </div>
          </CardContent>
        </Card>

        {/* Productos Vendidos */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-violet-500/5 bg-gradient-to-br from-white to-violet-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Productos Vendidos</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <ShoppingCart className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{kpis.productosVendidos}</div>
            <div className="flex items-center mt-3">
              <Badge className={`text-xs px-2.5 py-1 ${productosChange.aumento ? "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20" : "bg-red-500/10 text-red-600 hover:bg-red-500/20"}`}>
                {productosChange.aumento ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
                {productosChange.valor}%
              </Badge>
              <span className="ml-2 text-xs text-muted-foreground">vs ayer</span>
            </div>
          </CardContent>
        </Card>

        {/* Ticket Promedio */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-cyan-500/5 bg-gradient-to-br from-white to-cyan-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Ticket Promedio</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <Users className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${kpis.ticketPromedio.toFixed(2)}</div>
            <div className="flex items-center mt-3">
              <Badge className={`text-xs px-2.5 py-1 ${ticketChange.aumento ? "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20" : "bg-red-500/10 text-red-600 hover:bg-red-500/20"}`}>
                {ticketChange.aumento ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
                {ticketChange.valor}%
              </Badge>
              <span className="ml-2 text-xs text-muted-foreground">vs ayer</span>
            </div>
          </CardContent>
        </Card>

        {/* Stock Bajo */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-amber-500/5 bg-gradient-to-br from-white to-amber-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Stock Bajo</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <AlertTriangle className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{kpis.stockBajo}</div>
            <p className="text-xs text-muted-foreground mt-3 flex items-center">
              <span className="inline-block w-2 h-2 rounded-full bg-amber-500 mr-2 animate-pulse" />
              productos requieren atención
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Ventas por Canal y Top Productos */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Ventas por Canal */}
        <Card className="lg:col-span-3 border-0 shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Ventas por Canal</CardTitle>
            <CardDescription>Comparativa Online vs Presencial</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Online */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <Store className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium">Online</span>
                    <span className="text-sm font-bold">${ventasPorCanal.online.toLocaleString("es-ES", { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="h-2.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-green-500 rounded-full transition-all duration-500"
                      style={{ width: `${porcentajeOnline}%` }}
                    />
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground ml-[52px]">{porcentajeOnline.toFixed(1)}% del total</p>
            </div>

            {/* Presencial */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <Monitor className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium">Presencial</span>
                    <span className="text-sm font-bold">${ventasPorCanal.presencial.toLocaleString("es-ES", { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="h-2.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                      style={{ width: `${100 - porcentajeOnline}%` }}
                    />
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground ml-[52px]">{(100 - porcentajeOnline).toFixed(1)}% del total</p>
            </div>

            {/* Total */}
            <div className="pt-4 border-t">
              <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-primary/5 to-violet-500/10">
                <span className="text-sm font-medium">Total del día</span>
                <span className="text-2xl font-bold bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent">
                  ${kpis.ventasHoy.toLocaleString("es-ES", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Productos */}
        <Card className="lg:col-span-4 border-0 shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Top Productos</CardTitle>
                <CardDescription>Productos más vendidos hoy</CardDescription>
              </div>
              <Badge variant="outline" className="bg-primary/5 border-primary/20">Top 5</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Producto</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Categoría</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Ventas</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Ingresos</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topProductos.map((producto, index) => (
                  <TableRow key={producto.id} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="font-medium py-4">
                      <div className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center text-sm font-bold text-white ${
                          index === 0 ? "bg-gradient-to-br from-amber-400 to-orange-500" :
                          index === 1 ? "bg-gradient-to-br from-slate-300 to-slate-400" :
                          index === 2 ? "bg-gradient-to-br from-amber-600 to-amber-700" :
                          "bg-gradient-to-br from-slate-400 to-slate-500"
                        }`}>
                          {index + 1}
                        </div>
                        <span>{producto.nombre}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-secondary/50 font-normal">{producto.categoria}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-semibold">{producto.ventas}</TableCell>
                    <TableCell className="text-right font-bold text-primary">
                      ${producto.ingresos.toLocaleString("es-ES", { minimumFractionDigits: 2 })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Alertas de Inventario */}
      <Card className="border-0 shadow-lg border-l-4 border-l-amber-500">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <AlertTriangle className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">Alertas de Inventario</CardTitle>
              <CardDescription>Productos con stock bajo que requieren reposición</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Producto</TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Stock Actual</TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Stock Mínimo</TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Prioridad</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alertasInventario.map((alerta) => (
                <TableRow key={alerta.id} className="hover:bg-muted/30 transition-colors">
                  <TableCell className="font-medium py-4">{alerta.producto}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className="bg-red-500/10 text-red-600 border-red-200 font-bold">
                      {alerta.stock}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">{alerta.minimo}</TableCell>
                  <TableCell className="text-right">
                    <Badge className={`${
                      alerta.prioridad === "alta"
                        ? "bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600"
                        : "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
                    }`}>
                      {alerta.prioridad.charAt(0).toUpperCase() + alerta.prioridad.slice(1)}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
