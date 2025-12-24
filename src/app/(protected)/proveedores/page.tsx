"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, Plus, Edit, Trash2, Package, Truck, Building2, Phone, Sparkles } from "lucide-react";

// Datos de ejemplo - proveedores
const proveedoresIniciales = [
  {
    id: 1,
    nombre: "Editorial Planeta",
    contacto: "Carlos Méndez",
    email: "ventas@planeta.com",
    telefono: "+52 55 1234 5678",
    direccion: "Av. Insurgentes Sur 1234, CDMX",
    categoria: "Editorial",
    estado: "Activo",
    ultimoPedido: "2025-12-20",
    totalPedidos: 45,
  },
  {
    id: 2,
    nombre: "Distribuidora Nacional de Libros",
    contacto: "Ana García",
    email: "pedidos@dnlibros.mx",
    telefono: "+52 33 2345 6789",
    direccion: "Calle Juárez 456, Guadalajara",
    categoria: "Distribuidor",
    estado: "Activo",
    ultimoPedido: "2025-12-22",
    totalPedidos: 128,
  },
  {
    id: 3,
    nombre: "Penguin Random House",
    contacto: "Roberto Sánchez",
    email: "mexico@penguinrandomhouse.com",
    telefono: "+52 55 3456 7890",
    direccion: "Blvd. Miguel de Cervantes 123, CDMX",
    categoria: "Editorial",
    estado: "Activo",
    ultimoPedido: "2025-12-18",
    totalPedidos: 67,
  },
  {
    id: 4,
    nombre: "Papelería y Artículos El Sol",
    contacto: "María López",
    email: "contacto@papeleriasol.com",
    telefono: "+52 81 4567 8901",
    direccion: "Av. Universidad 789, Monterrey",
    categoria: "Papelería",
    estado: "Activo",
    ultimoPedido: "2025-12-15",
    totalPedidos: 23,
  },
  {
    id: 5,
    nombre: "Grupo Santillana",
    contacto: "Fernando Ruiz",
    email: "pedidos@santillana.com.mx",
    telefono: "+52 55 5678 9012",
    direccion: "Av. Universidad 767, CDMX",
    categoria: "Editorial",
    estado: "Activo",
    ultimoPedido: "2025-12-21",
    totalPedidos: 89,
  },
  {
    id: 6,
    nombre: "Librerías Gandhi",
    contacto: "Patricia Hernández",
    email: "mayoreo@gandhi.com.mx",
    telefono: "+52 55 6789 0123",
    direccion: "Miguel Ángel de Quevedo 121, CDMX",
    categoria: "Distribuidor",
    estado: "Inactivo",
    ultimoPedido: "2025-11-10",
    totalPedidos: 12,
  },
];

export default function ProveedoresPage() {
  const [proveedores, setProveedores] = useState(proveedoresIniciales);
  const [busqueda, setBusqueda] = useState("");
  const [dialogAbierto, setDialogAbierto] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [proveedorEditando, setProveedorEditando] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    nombre: "",
    contacto: "",
    email: "",
    telefono: "",
    direccion: "",
    categoria: "Editorial",
  });

  const proveedoresFiltrados = proveedores.filter((proveedor) => {
    return (
      proveedor.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      proveedor.contacto.toLowerCase().includes(busqueda.toLowerCase()) ||
      proveedor.email.toLowerCase().includes(busqueda.toLowerCase())
    );
  });

  const abrirDialogNuevo = () => {
    setModoEdicion(false);
    setProveedorEditando(null);
    setFormData({
      nombre: "",
      contacto: "",
      email: "",
      telefono: "",
      direccion: "",
      categoria: "Editorial",
    });
    setDialogAbierto(true);
  };

  const abrirDialogEditar = (proveedor: typeof proveedores[0]) => {
    setModoEdicion(true);
    setProveedorEditando(proveedor.id);
    setFormData({
      nombre: proveedor.nombre,
      contacto: proveedor.contacto,
      email: proveedor.email,
      telefono: proveedor.telefono,
      direccion: proveedor.direccion,
      categoria: proveedor.categoria,
    });
    setDialogAbierto(true);
  };

  const guardarProveedor = () => {
    if (modoEdicion && proveedorEditando) {
      setProveedores(
        proveedores.map((p) =>
          p.id === proveedorEditando
            ? { ...p, ...formData }
            : p
        )
      );
    } else {
      const nuevoProveedor = {
        id: Math.max(...proveedores.map((p) => p.id)) + 1,
        ...formData,
        estado: "Activo",
        ultimoPedido: new Date().toISOString().split("T")[0],
        totalPedidos: 0,
      };
      setProveedores([...proveedores, nuevoProveedor]);
    }
    setDialogAbierto(false);
  };

  const eliminarProveedor = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este proveedor?")) {
      setProveedores(proveedores.filter((p) => p.id !== id));
    }
  };

  const stats = {
    totalProveedores: proveedores.length,
    proveedoresActivos: proveedores.filter((p) => p.estado === "Activo").length,
    editoriales: proveedores.filter((p) => p.categoria === "Editorial").length,
    distribuidores: proveedores.filter((p) => p.categoria === "Distribuidor").length,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Proveedores</h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Gestión de proveedores y editoriales
          </p>
        </div>
        <Dialog open={dialogAbierto} onOpenChange={setDialogAbierto}>
          <DialogTrigger asChild>
            <Button onClick={abrirDialogNuevo} size="lg" className="shadow-lg">
              <Plus className="h-4 w-4 mr-2" />
              Agregar Proveedor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl rounded-xl p-2">
            <div className="p-4">
              <DialogHeader>
                <DialogTitle>
                  {modoEdicion ? "Editar Proveedor" : "Agregar Nuevo Proveedor"}
                </DialogTitle>
                <DialogDescription>
                  {modoEdicion
                    ? "Modifica la información del proveedor"
                    : "Completa los datos del nuevo proveedor"
                  }
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre de la Empresa</Label>
                  <Input
                    id="nombre"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    placeholder="Editorial o Distribuidora"
                    className="rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contacto">Persona de Contacto</Label>
                    <Input
                      id="contacto"
                      value={formData.contacto}
                      onChange={(e) => setFormData({ ...formData, contacto: e.target.value })}
                      placeholder="Juan Pérez"
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="categoria">Categoría</Label>
                    <select
                      id="categoria"
                      value={formData.categoria}
                      onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                      className="w-full h-10 px-3 rounded-xl border border-input bg-background text-sm"
                    >
                      <option value="Editorial">Editorial</option>
                      <option value="Distribuidor">Distribuidor</option>
                      <option value="Papelería">Papelería</option>
                      <option value="Otro">Otro</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ventas@empresa.com"
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telefono">Teléfono</Label>
                    <Input
                      id="telefono"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      placeholder="+52 55 1234 5678"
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
                <Button onClick={guardarProveedor}>
                  {modoEdicion ? "Guardar Cambios" : "Agregar Proveedor"}
                </Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* KPIs Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-blue-500/5 bg-gradient-to-br from-white to-blue-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Proveedores</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Package className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalProveedores}</div>
            <p className="text-xs text-muted-foreground mt-3">proveedores registrados</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg shadow-emerald-500/5 bg-gradient-to-br from-white to-emerald-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Proveedores Activos</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <Truck className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.proveedoresActivos}</div>
            <p className="text-xs text-muted-foreground mt-3">con pedidos recientes</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg shadow-violet-500/5 bg-gradient-to-br from-white to-violet-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Editoriales</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <Building2 className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.editoriales}</div>
            <p className="text-xs text-muted-foreground mt-3">editoriales asociadas</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg shadow-amber-500/5 bg-gradient-to-br from-white to-amber-50/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full -mr-16 -mt-16" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Distribuidores</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <Phone className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.distribuidores}</div>
            <p className="text-xs text-muted-foreground mt-3">distribuidoras activas</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de proveedores */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <Package className="h-5 w-5" />
                Listado de Proveedores
              </CardTitle>
              <CardDescription className="mt-1">
                {proveedoresFiltrados.length} proveedores encontrados
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre, contacto o email..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="pl-9 bg-muted/30 border-0 rounded-xl focus-visible:ring-1"
            />
          </div>

          <div className="rounded-xl border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent bg-muted/50">
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Proveedor</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Contacto</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Teléfono</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Categoría</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Pedidos</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Último Pedido</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Estado</TableHead>
                  <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {proveedoresFiltrados.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No se encontraron proveedores
                    </TableCell>
                  </TableRow>
                ) : (
                  proveedoresFiltrados.map((proveedor) => (
                    <TableRow key={proveedor.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="py-4">
                        <div>
                          <p className="font-medium">{proveedor.nombre}</p>
                          <p className="text-xs text-muted-foreground">{proveedor.email}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{proveedor.contacto}</TableCell>
                      <TableCell className="text-sm">{proveedor.telefono}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            proveedor.categoria === "Editorial"
                              ? "border-violet-500/50 text-violet-600 bg-violet-50"
                              : proveedor.categoria === "Distribuidor"
                              ? "border-blue-500/50 text-blue-600 bg-blue-50"
                              : "border-amber-500/50 text-amber-600 bg-amber-50"
                          }
                        >
                          {proveedor.categoria}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {proveedor.totalPedidos}
                      </TableCell>
                      <TableCell className="text-sm">{proveedor.ultimoPedido}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            proveedor.estado === "Activo"
                              ? "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white border-0"
                              : "bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white border-0"
                          }
                        >
                          {proveedor.estado}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => abrirDialogEditar(proveedor)}
                            className="hover:bg-blue-500/10 hover:text-blue-600"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => eliminarProveedor(proveedor.id)}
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
