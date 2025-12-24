"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Store,
  RefreshCw,
  Link2,
  Unlink,
  ShoppingBag,
  Package,
  TrendingUp,
  AlertTriangle,
  Check,
  X,
  ExternalLink,
  Sparkles,
  Settings,
  Zap
} from "lucide-react";

// Datos de ejemplo - productos sincronizados
const productosWoo = [
  {
    id: 1,
    nombre: "Cien años de soledad",
    sku: "LIB001",
    precioLocal: 200.00,
    precioWoo: 200.00,
    stockLocal: 15,
    stockWoo: 15,
    sincronizado: true,
    ultimaSync: "2025-12-24 10:30",
  },
  {
    id: 2,
    nombre: "El principito",
    sku: "LIB002",
    precioLocal: 150.00,
    precioWoo: 150.00,
    stockLocal: 25,
    stockWoo: 25,
    sincronizado: true,
    ultimaSync: "2025-12-24 10:30",
  },
  {
    id: 3,
    nombre: "1984",
    sku: "LIB003",
    precioLocal: 250.00,
    precioWoo: 220.00,
    stockLocal: 12,
    stockWoo: 10,
    sincronizado: false,
    ultimaSync: "2025-12-23 15:45",
  },
  {
    id: 4,
    nombre: "Harry Potter y la piedra filosofal",
    sku: "LIB004",
    precioLocal: 300.00,
    precioWoo: 300.00,
    stockLocal: 8,
    stockWoo: 8,
    sincronizado: true,
    ultimaSync: "2025-12-24 10:30",
  },
  {
    id: 5,
    nombre: "Don Quijote de la Mancha",
    sku: "LIB005",
    precioLocal: 250.00,
    precioWoo: 250.00,
    stockLocal: 20,
    stockWoo: 18,
    sincronizado: false,
    ultimaSync: "2025-12-22 09:15",
  },
];

// Datos de ejemplo - pedidos de WooCommerce
const pedidosWoo = [
  {
    id: 1001,
    numero: "#WC-1001",
    cliente: "Roberto Gómez",
    email: "roberto@email.com",
    fecha: "2025-12-24",
    total: 450.00,
    estado: "Procesando",
    items: 2,
  },
  {
    id: 1002,
    numero: "#WC-1002",
    cliente: "Carmen Díaz",
    email: "carmen@email.com",
    fecha: "2025-12-24",
    total: 300.00,
    estado: "Pendiente",
    items: 1,
  },
  {
    id: 1003,
    numero: "#WC-1003",
    cliente: "Luis Fernández",
    email: "luis@email.com",
    fecha: "2025-12-23",
    total: 750.00,
    estado: "Completado",
    items: 3,
  },
  {
    id: 1004,
    numero: "#WC-1004",
    cliente: "Elena Ruiz",
    email: "elena@email.com",
    fecha: "2025-12-23",
    total: 200.00,
    estado: "Completado",
    items: 1,
  },
];

export default function WooCommercePage() {
  const [conectado, setConectado] = useState(true);
  const [sincronizando, setSincronizando] = useState(false);

  const stats = {
    productosSync: productosWoo.filter((p) => p.sincronizado).length,
    productosPendientes: productosWoo.filter((p) => !p.sincronizado).length,
    pedidosPendientes: pedidosWoo.filter((p) => p.estado === "Pendiente" || p.estado === "Procesando").length,
    ventasOnline: pedidosWoo.reduce((sum, p) => sum + p.total, 0),
  };

  const sincronizarTodo = () => {
    setSincronizando(true);
    setTimeout(() => {
      setSincronizando(false);
      alert("Sincronización completada");
    }, 2000);
  };

  const getEstadoPedido = (estado: string) => {
    switch (estado) {
      case "Completado":
        return "bg-gradient-to-r from-emerald-500 to-green-600 text-white border-0";
      case "Procesando":
        return "bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0";
      case "Pendiente":
        return "bg-gradient-to-r from-amber-500 to-orange-600 text-white border-0";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">WooCommerce</h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Sincroniza tu tienda online con el inventario local
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setConectado(!conectado)}
            className={conectado ? "border-emerald-500 text-emerald-600" : "border-red-500 text-red-600"}
          >
            {conectado ? <Link2 className="h-4 w-4 mr-2" /> : <Unlink className="h-4 w-4 mr-2" />}
            {conectado ? "Conectado" : "Desconectado"}
          </Button>
          <Button onClick={sincronizarTodo} disabled={sincronizando || !conectado} className="shadow-lg">
            <RefreshCw className={`h-4 w-4 mr-2 ${sincronizando ? "animate-spin" : ""}`} />
            {sincronizando ? "Sincronizando..." : "Sincronizar Todo"}
          </Button>
        </div>
      </div>

      {/* Estado de conexión */}
      {!conectado && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="flex items-center gap-4 py-4">
            <div className="h-10 w-10 rounded-xl bg-amber-100 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-amber-800">Tienda desconectada</p>
              <p className="text-sm text-amber-600">Configura las credenciales de API para conectar con WooCommerce</p>
            </div>
            <Button variant="outline" className="border-amber-500 text-amber-700 hover:bg-amber-100">
              <Settings className="h-4 w-4 mr-2" />
              Configurar
            </Button>
          </CardContent>
        </Card>
      )}

      {/* KPIs Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-emerald-500/5 bg-gradient-to-br from-white to-emerald-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Productos Sincronizados</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <Check className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.productosSync}</div>
            <p className="text-xs text-muted-foreground mt-3">de {productosWoo.length} productos</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg shadow-amber-500/5 bg-gradient-to-br from-white to-amber-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pendientes de Sync</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <AlertTriangle className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.productosPendientes}</div>
            <p className="text-xs text-muted-foreground mt-3">requieren actualización</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg shadow-blue-500/5 bg-gradient-to-br from-white to-blue-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pedidos Pendientes</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <ShoppingBag className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.pedidosPendientes}</div>
            <p className="text-xs text-muted-foreground mt-3">por procesar</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg shadow-violet-500/5 bg-gradient-to-br from-white to-violet-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Ventas Online</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${stats.ventasOnline.toLocaleString("es-ES", { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground mt-3">este mes</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs de contenido */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Store className="h-5 w-5" />
            Panel de WooCommerce
          </CardTitle>
          <CardDescription>
            Gestiona productos y pedidos de tu tienda online
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="productos">
            <TabsList className="bg-muted/50 p-1 rounded-xl mb-4">
              <TabsTrigger value="productos" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <Package className="h-4 w-4 mr-2" />
                Productos
              </TabsTrigger>
              <TabsTrigger value="pedidos" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Pedidos
              </TabsTrigger>
            </TabsList>

            <TabsContent value="productos">
              <div className="rounded-xl border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent bg-muted/50">
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Producto</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">SKU</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Precio Local</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Precio WC</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Stock Local</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Stock WC</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Estado</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productosWoo.map((producto) => (
                      <TableRow key={producto.id} className="hover:bg-muted/30 transition-colors">
                        <TableCell className="font-medium">{producto.nombre}</TableCell>
                        <TableCell className="font-mono text-sm">{producto.sku}</TableCell>
                        <TableCell className="text-right">${producto.precioLocal.toFixed(2)}</TableCell>
                        <TableCell className={`text-right ${producto.precioLocal !== producto.precioWoo ? "text-amber-600 font-bold" : ""}`}>
                          ${producto.precioWoo.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right">{producto.stockLocal}</TableCell>
                        <TableCell className={`text-right ${producto.stockLocal !== producto.stockWoo ? "text-amber-600 font-bold" : ""}`}>
                          {producto.stockWoo}
                        </TableCell>
                        <TableCell>
                          {producto.sincronizado ? (
                            <Badge className="bg-gradient-to-r from-emerald-500 to-green-600 text-white border-0">
                              <Check className="h-3 w-3 mr-1" /> Sincronizado
                            </Badge>
                          ) : (
                            <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white border-0">
                              <AlertTriangle className="h-3 w-3 mr-1" /> Pendiente
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button size="sm" variant="ghost" className="hover:bg-blue-500/10 hover:text-blue-600">
                            <Zap className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="pedidos">
              <div className="rounded-xl border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent bg-muted/50">
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Pedido</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Cliente</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Fecha</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Items</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Total</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Estado</TableHead>
                      <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pedidosWoo.map((pedido) => (
                      <TableRow key={pedido.id} className="hover:bg-muted/30 transition-colors">
                        <TableCell className="font-mono font-medium">{pedido.numero}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{pedido.cliente}</p>
                            <p className="text-xs text-muted-foreground">{pedido.email}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{pedido.fecha}</TableCell>
                        <TableCell className="text-right">{pedido.items}</TableCell>
                        <TableCell className="text-right font-bold">
                          ${pedido.total.toLocaleString("es-ES", { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell>
                          <Badge className={getEstadoPedido(pedido.estado)}>{pedido.estado}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button size="sm" variant="ghost" className="hover:bg-blue-500/10 hover:text-blue-600">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
