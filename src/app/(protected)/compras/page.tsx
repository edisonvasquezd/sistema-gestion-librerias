"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, FileText, Clock, CheckCircle, XCircle, Package, TrendingUp, Sparkles, Truck } from "lucide-react";

// Datos de ejemplo - proveedores
const proveedores = [
  { id: 1, nombre: "Editorial Sudamericana" },
  { id: 2, nombre: "Grupo Planeta" },
  { id: 3, nombre: "Penguin Random House" },
  { id: 4, nombre: "Alfaguara" },
];

// Datos de ejemplo - órdenes de compra
const ordenesCompraIniciales = [
  {
    id: "OC-001",
    fecha: "2025-12-20",
    proveedor: "Editorial Sudamericana",
    productos: 15,
    total: 12450.00,
    estado: "Entregada",
    fechaEntrega: "2025-12-22",
  },
  {
    id: "OC-002",
    fecha: "2025-12-22",
    proveedor: "Grupo Planeta",
    productos: 8,
    total: 6800.00,
    estado: "Pendiente",
    fechaEntrega: "2025-12-28",
  },
  {
    id: "OC-003",
    fecha: "2025-12-23",
    proveedor: "Penguin Random House",
    productos: 20,
    total: 18500.00,
    estado: "En Tránsito",
    fechaEntrega: "2025-12-26",
  },
  {
    id: "OC-004",
    fecha: "2025-12-24",
    proveedor: "Alfaguara",
    productos: 12,
    total: 9200.00,
    estado: "Pendiente",
    fechaEntrega: "2025-12-30",
  },
  {
    id: "OC-005",
    fecha: "2025-12-18",
    proveedor: "Editorial Sudamericana",
    productos: 10,
    total: 8500.00,
    estado: "Entregada",
    fechaEntrega: "2025-12-21",
  },
  {
    id: "OC-006",
    fecha: "2025-12-15",
    proveedor: "Grupo Planeta",
    productos: 5,
    total: 4200.00,
    estado: "Cancelada",
    fechaEntrega: "2025-12-20",
  },
];

// Productos para nueva orden
const productosDisponibles = [
  { id: 1, nombre: "Cien años de soledad", costo: 120.00 },
  { id: 2, nombre: "El principito", costo: 90.00 },
  { id: 3, nombre: "1984", costo: 150.00 },
  { id: 4, nombre: "Harry Potter", costo: 180.00 },
  { id: 5, nombre: "Don Quijote", costo: 150.00 },
];

interface ItemOrden {
  productoId: number;
  nombre: string;
  cantidad: number;
  costoUnitario: number;
  subtotal: number;
}

export default function ComprasPage() {
  const [ordenesCompra, setOrdenesCompra] = useState(ordenesCompraIniciales);
  const [dialogAbierto, setDialogAbierto] = useState(false);
  const [filtroEstado, setFiltroEstado] = useState("Todas");

  // Form data para nueva orden
  const [proveedorSeleccionado, setProveedorSeleccionado] = useState("");
  const [fechaEntrega, setFechaEntrega] = useState("");
  const [items, setItems] = useState<ItemOrden[]>([]);
  const [productoTemp, setProductoTemp] = useState("");
  const [cantidadTemp, setCantidadTemp] = useState("");

  // Filtrar órdenes por estado
  const ordenesFiltradas =
    filtroEstado === "Todas"
      ? ordenesCompra
      : ordenesCompra.filter((orden) => orden.estado === filtroEstado);

  // Agregar item a la orden
  const agregarItem = () => {
    if (!productoTemp || !cantidadTemp) return;

    const producto = productosDisponibles.find((p) => p.id === parseInt(productoTemp));
    if (!producto) return;

    const cantidad = parseInt(cantidadTemp);
    const subtotal = producto.costo * cantidad;

    setItems([
      ...items,
      {
        productoId: producto.id,
        nombre: producto.nombre,
        cantidad,
        costoUnitario: producto.costo,
        subtotal,
      },
    ]);

    setProductoTemp("");
    setCantidadTemp("");
  };

  // Eliminar item de la orden
  const eliminarItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // Calcular total de la orden
  const totalOrden = items.reduce((sum, item) => sum + item.subtotal, 0);

  // Crear nueva orden
  const crearOrden = () => {
    if (!proveedorSeleccionado || !fechaEntrega || items.length === 0) {
      alert("Completa todos los campos requeridos");
      return;
    }

    const proveedor = proveedores.find((p) => p.id === parseInt(proveedorSeleccionado));
    if (!proveedor) return;

    const nuevaOrden = {
      id: `OC-${String(ordenesCompra.length + 1).padStart(3, "0")}`,
      fecha: new Date().toISOString().split("T")[0],
      proveedor: proveedor.nombre,
      productos: items.length,
      total: totalOrden,
      estado: "Pendiente",
      fechaEntrega,
    };

    setOrdenesCompra([nuevaOrden, ...ordenesCompra]);

    // Limpiar formulario
    setProveedorSeleccionado("");
    setFechaEntrega("");
    setItems([]);
    setDialogAbierto(false);
  };

  // Cambiar estado de orden
  const cambiarEstado = (id: string, nuevoEstado: string) => {
    setOrdenesCompra(
      ordenesCompra.map((orden) =>
        orden.id === id ? { ...orden, estado: nuevoEstado } : orden
      )
    );
  };

  // Calcular estadísticas
  const stats = {
    pendientes: ordenesCompra.filter((o) => o.estado === "Pendiente").length,
    enTransito: ordenesCompra.filter((o) => o.estado === "En Tránsito").length,
    entregadas: ordenesCompra.filter((o) => o.estado === "Entregada").length,
    totalPendiente: ordenesCompra
      .filter((o) => o.estado === "Pendiente" || o.estado === "En Tránsito")
      .reduce((sum, o) => sum + o.total, 0),
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Compras</h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Gestión de órdenes de compra a proveedores
          </p>
        </div>
        <Dialog open={dialogAbierto} onOpenChange={setDialogAbierto}>
          <DialogTrigger asChild>
            <Button className="shadow-lg">
              <Plus className="h-4 w-4 mr-2" />
              Nueva Orden de Compra
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl">
            <DialogHeader>
              <DialogTitle>Nueva Orden de Compra</DialogTitle>
              <DialogDescription>
                Crea una nueva orden de compra a un proveedor
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {/* Datos generales */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="proveedor">Proveedor</Label>
                  <Select value={proveedorSeleccionado} onValueChange={setProveedorSeleccionado}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un proveedor" />
                    </SelectTrigger>
                    <SelectContent>
                      {proveedores.map((prov) => (
                        <SelectItem key={prov.id} value={prov.id.toString()}>
                          {prov.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fechaEntrega">Fecha de Entrega</Label>
                  <Input
                    id="fechaEntrega"
                    type="date"
                    value={fechaEntrega}
                    onChange={(e) => setFechaEntrega(e.target.value)}
                  />
                </div>
              </div>

              {/* Agregar productos */}
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">Productos</h3>
                <div className="flex gap-2 mb-4">
                  <Select value={productoTemp} onValueChange={setProductoTemp}>
                    <SelectTrigger className="flex-1">
                      <SelectValue placeholder="Selecciona un producto" />
                    </SelectTrigger>
                    <SelectContent>
                      {productosDisponibles.map((prod) => (
                        <SelectItem key={prod.id} value={prod.id.toString()}>
                          {prod.nombre} - ${prod.costo.toFixed(2)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    type="number"
                    placeholder="Cantidad"
                    value={cantidadTemp}
                    onChange={(e) => setCantidadTemp(e.target.value)}
                    className="w-32"
                  />
                  <Button onClick={agregarItem} type="button">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                {/* Lista de items */}
                {items.length > 0 && (
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent">
                          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Producto</TableHead>
                          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Cantidad</TableHead>
                          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Costo Unit.</TableHead>
                          <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Subtotal</TableHead>
                          <TableHead className="w-12"></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {items.map((item, index) => (
                          <TableRow key={index} className="hover:bg-muted/30 transition-colors">
                            <TableCell className="font-medium">{item.nombre}</TableCell>
                            <TableCell className="text-right">{item.cantidad}</TableCell>
                            <TableCell className="text-right">
                              ${item.costoUnitario.toFixed(2)}
                            </TableCell>
                            <TableCell className="text-right font-medium">
                              ${item.subtotal.toFixed(2)}
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => eliminarItem(index)}
                              >
                                <XCircle className="h-4 w-4 text-destructive" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}

                {/* Total */}
                {items.length > 0 && (
                  <div className="flex justify-between items-center mt-4 pt-4 border-t">
                    <span className="font-semibold">Total de la Orden:</span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent">
                      ${totalOrden.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogAbierto(false)}>
                Cancelar
              </Button>
              <Button onClick={crearOrden} disabled={items.length === 0} className="shadow-lg">
                Crear Orden de Compra
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* KPIs */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Pendientes */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-amber-500/5 bg-gradient-to-br from-white to-amber-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pendientes</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <Clock className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.pendientes}</div>
            <p className="text-xs text-muted-foreground mt-3 flex items-center">
              <span className="inline-block w-2 h-2 rounded-full bg-amber-500 mr-2 animate-pulse" />
              órdenes pendientes
            </p>
          </CardContent>
        </Card>

        {/* En Tránsito */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-blue-500/5 bg-gradient-to-br from-white to-blue-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">En Tránsito</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Truck className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.enTransito}</div>
            <p className="text-xs text-muted-foreground mt-3 flex items-center">
              <TrendingUp className="h-3 w-3 mr-1.5" />
              órdenes en camino
            </p>
          </CardContent>
        </Card>

        {/* Entregadas */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-emerald-500/5 bg-gradient-to-br from-white to-emerald-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Entregadas</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <CheckCircle className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.entregadas}</div>
            <p className="text-xs text-muted-foreground mt-3 flex items-center">
              <CheckCircle className="h-3 w-3 mr-1.5 text-emerald-500" />
              órdenes completadas
            </p>
          </CardContent>
        </Card>

        {/* Total Pendiente */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-violet-500/5 bg-gradient-to-br from-white to-violet-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Pendiente</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <FileText className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${stats.totalPendiente.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground mt-3">por recibir</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de órdenes */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Órdenes de Compra</CardTitle>
              <CardDescription>Historial y gestión de órdenes a proveedores</CardDescription>
            </div>
            <Select value={filtroEstado} onValueChange={setFiltroEstado}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filtrar por estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Todas">Todas</SelectItem>
                <SelectItem value="Pendiente">Pendientes</SelectItem>
                <SelectItem value="En Tránsito">En Tránsito</SelectItem>
                <SelectItem value="Entregada">Entregadas</SelectItem>
                <SelectItem value="Cancelada">Canceladas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">N° Orden</TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Fecha</TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Proveedor</TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Productos</TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Total</TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Fecha Entrega</TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Estado</TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ordenesFiltradas.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                    No se encontraron órdenes
                  </TableCell>
                </TableRow>
              ) : (
                ordenesFiltradas.map((orden) => (
                  <TableRow key={orden.id} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="font-mono font-medium py-4">{orden.id}</TableCell>
                    <TableCell>{orden.fecha}</TableCell>
                    <TableCell className="font-medium">{orden.proveedor}</TableCell>
                    <TableCell className="text-right">{orden.productos}</TableCell>
                    <TableCell className="text-right font-bold text-primary">
                      ${orden.total.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell>{orden.fechaEntrega}</TableCell>
                    <TableCell>
                      <Badge
                        className={
                          orden.estado === "Entregada"
                            ? "bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600"
                            : orden.estado === "En Tránsito"
                            ? "bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
                            : orden.estado === "Cancelada"
                            ? "bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600"
                            : "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
                        }
                      >
                        {orden.estado}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {orden.estado === "Pendiente" && (
                        <div className="flex gap-1 justify-end">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => cambiarEstado(orden.id, "En Tránsito")}
                          >
                            En Tránsito
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => cambiarEstado(orden.id, "Cancelada")}
                          >
                            Cancelar
                          </Button>
                        </div>
                      )}
                      {orden.estado === "En Tránsito" && (
                        <Button
                          size="sm"
                          onClick={() => cambiarEstado(orden.id, "Entregada")}
                        >
                          Marcar Entregada
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
