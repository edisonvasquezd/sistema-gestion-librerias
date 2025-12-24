"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, Plus, Edit, Trash2, Users, TrendingUp, DollarSign, Sparkles } from "lucide-react";

// Datos de ejemplo - clientes
const clientesIniciales = [
  {
    id: 1,
    nombre: "María González",
    email: "maria.gonzalez@email.com",
    telefono: "+52 555 123 4567",
    direccion: "Av. Reforma 123, CDMX",
    totalCompras: 5,
    totalGastado: 2450.00,
    ultimaCompra: "2025-12-24",
    categoria: "VIP",
  },
  {
    id: 2,
    nombre: "Juan Pérez",
    email: "juan.perez@email.com",
    telefono: "+52 555 234 5678",
    direccion: "Calle Juárez 456, Guadalajara",
    totalCompras: 12,
    totalGastado: 4800.00,
    ultimaCompra: "2025-12-23",
    categoria: "VIP",
  },
  {
    id: 3,
    nombre: "Ana Martínez",
    email: "ana.martinez@email.com",
    telefono: "+52 555 345 6789",
    direccion: "Av. Universidad 789, Monterrey",
    totalCompras: 3,
    totalGastado: 850.00,
    ultimaCompra: "2025-12-22",
    categoria: "Regular",
  },
  {
    id: 4,
    nombre: "Carlos Rodríguez",
    email: "carlos.rodriguez@email.com",
    telefono: "+52 555 456 7890",
    direccion: "Calle 5 de Mayo 321, Puebla",
    totalCompras: 8,
    totalGastado: 3200.00,
    ultimaCompra: "2025-12-20",
    categoria: "VIP",
  },
  {
    id: 5,
    nombre: "Laura Sánchez",
    email: "laura.sanchez@email.com",
    telefono: "+52 555 567 8901",
    direccion: "Av. Insurgentes 654, CDMX",
    totalCompras: 2,
    totalGastado: 420.00,
    ultimaCompra: "2025-12-18",
    categoria: "Regular",
  },
  {
    id: 6,
    nombre: "Pedro Hernández",
    email: "pedro.hernandez@email.com",
    telefono: "+52 555 678 9012",
    direccion: "Calle Hidalgo 987, Querétaro",
    totalCompras: 1,
    totalGastado: 150.00,
    ultimaCompra: "2025-12-15",
    categoria: "Nuevo",
  },
  {
    id: 7,
    nombre: "Sofía López",
    email: "sofia.lopez@email.com",
    telefono: "+52 555 789 0123",
    direccion: "Av. Constitución 147, Mérida",
    totalCompras: 15,
    totalGastado: 6500.00,
    ultimaCompra: "2025-12-24",
    categoria: "VIP",
  },
  {
    id: 8,
    nombre: "Diego Ramírez",
    email: "diego.ramirez@email.com",
    telefono: "+52 555 890 1234",
    direccion: "Calle Morelos 258, Tijuana",
    totalCompras: 4,
    totalGastado: 1200.00,
    ultimaCompra: "2025-12-21",
    categoria: "Regular",
  },
];

export default function ClientesPage() {
  const [clientes, setClientes] = useState(clientesIniciales);
  const [busqueda, setBusqueda] = useState("");
  const [dialogAbierto, setDialogAbierto] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [clienteEditando, setClienteEditando] = useState<number | null>(null);

  // Form data
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    direccion: "",
  });

  // Filtrar clientes
  const clientesFiltrados = clientes.filter((cliente) => {
    return (
      cliente.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      cliente.email.toLowerCase().includes(busqueda.toLowerCase()) ||
      cliente.telefono.includes(busqueda)
    );
  });

  // Abrir dialog para nuevo cliente
  const abrirDialogNuevo = () => {
    setModoEdicion(false);
    setClienteEditando(null);
    setFormData({
      nombre: "",
      email: "",
      telefono: "",
      direccion: "",
    });
    setDialogAbierto(true);
  };

  // Abrir dialog para editar cliente
  const abrirDialogEditar = (cliente: typeof clientes[0]) => {
    setModoEdicion(true);
    setClienteEditando(cliente.id);
    setFormData({
      nombre: cliente.nombre,
      email: cliente.email,
      telefono: cliente.telefono,
      direccion: cliente.direccion,
    });
    setDialogAbierto(true);
  };

  // Guardar cliente
  const guardarCliente = () => {
    if (modoEdicion && clienteEditando) {
      setClientes(
        clientes.map((c) =>
          c.id === clienteEditando
            ? { ...c, ...formData }
            : c
        )
      );
    } else {
      const nuevoCliente = {
        id: Math.max(...clientes.map((c) => c.id)) + 1,
        ...formData,
        totalCompras: 0,
        totalGastado: 0,
        ultimaCompra: new Date().toISOString().split("T")[0],
        categoria: "Nuevo",
      };
      setClientes([...clientes, nuevoCliente]);
    }
    setDialogAbierto(false);
  };

  // Eliminar cliente
  const eliminarCliente = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este cliente?")) {
      setClientes(clientes.filter((c) => c.id !== id));
    }
  };

  // Calcular estadísticas
  const stats = {
    totalClientes: clientes.length,
    clientesVIP: clientes.filter((c) => c.categoria === "VIP").length,
    ingresoTotal: clientes.reduce((sum, c) => sum + c.totalGastado, 0),
    promedioGasto: clientes.reduce((sum, c) => sum + c.totalGastado, 0) / clientes.length,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Clientes</h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Gestión de clientes y su historial de compras
          </p>
        </div>
        <Dialog open={dialogAbierto} onOpenChange={setDialogAbierto}>
          <DialogTrigger asChild>
            <Button onClick={abrirDialogNuevo} size="lg" className="shadow-lg">
              <Plus className="h-4 w-4 mr-2" />
              Agregar Cliente
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl rounded-xl p-2">
            <div className="p-4">
              <DialogHeader>
                <DialogTitle>
                  {modoEdicion ? "Editar Cliente" : "Agregar Nuevo Cliente"}
                </DialogTitle>
                <DialogDescription>
                  {modoEdicion
                    ? "Modifica la información del cliente"
                    : "Completa los datos del nuevo cliente"
                  }
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre Completo</Label>
                  <Input
                    id="nombre"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    placeholder="Juan Pérez"
                    className="rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="cliente@email.com"
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telefono">Teléfono</Label>
                    <Input
                      id="telefono"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      placeholder="+52 555 123 4567"
                      className="rounded-xl"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="direccion">Dirección</Label>
                  <Input
                    id="direccion"
                    value={formData.direccion}
                    onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                    placeholder="Av. Principal 123, Ciudad"
                    className="rounded-xl"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogAbierto(false)}>
                  Cancelar
                </Button>
                <Button onClick={guardarCliente}>
                  {modoEdicion ? "Guardar Cambios" : "Agregar Cliente"}
                </Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* KPIs Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Clientes */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-blue-500/5 bg-gradient-to-br from-white to-blue-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Clientes</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Users className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalClientes}</div>
            <p className="text-xs text-muted-foreground mt-3">clientes registrados</p>
          </CardContent>
        </Card>

        {/* Clientes VIP */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-violet-500/5 bg-gradient-to-br from-white to-violet-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Clientes VIP</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.clientesVIP}</div>
            <p className="text-xs text-muted-foreground mt-3">
              {((stats.clientesVIP / stats.totalClientes) * 100).toFixed(1)}% del total
            </p>
          </CardContent>
        </Card>

        {/* Ingreso Total */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-emerald-500/5 bg-gradient-to-br from-white to-emerald-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Ingreso Total</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <DollarSign className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${stats.ingresoTotal.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground mt-3">de todos los clientes</p>
          </CardContent>
        </Card>

        {/* Gasto Promedio */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-cyan-500/5 bg-gradient-to-br from-white to-cyan-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Gasto Promedio</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <DollarSign className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${stats.promedioGasto.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground mt-3">por cliente</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de clientes */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5" />
                Listado de Clientes
              </CardTitle>
              <CardDescription className="mt-1">
                {clientesFiltrados.length} clientes encontrados
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Búsqueda */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre, email o teléfono..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="pl-9 bg-muted/30 border-0 rounded-xl focus-visible:ring-1"
            />
          </div>

          {/* Tabla */}
          <div className="rounded-xl border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent bg-muted/50">
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Cliente</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Contacto</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Dirección</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Compras</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Total Gastado</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Última Compra</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Categoría</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clientesFiltrados.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No se encontraron clientes
                    </TableCell>
                  </TableRow>
                ) : (
                  clientesFiltrados.map((cliente) => (
                    <TableRow key={cliente.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="py-4">
                        <div>
                          <p className="font-medium">{cliente.nombre}</p>
                          <p className="text-xs text-muted-foreground">{cliente.email}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{cliente.telefono}</TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">
                        {cliente.direccion}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {cliente.totalCompras}
                      </TableCell>
                      <TableCell className="text-right font-bold">
                        ${cliente.totalGastado.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell className="text-sm">{cliente.ultimaCompra}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            cliente.categoria === "VIP"
                              ? "bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white border-0"
                              : cliente.categoria === "Regular"
                              ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-0"
                              : "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white border-0"
                          }
                        >
                          {cliente.categoria}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => abrirDialogEditar(cliente)}
                            className="hover:bg-blue-500/10 hover:text-blue-600"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => eliminarCliente(cliente.id)}
                            className="hover:bg-red-500/10 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
