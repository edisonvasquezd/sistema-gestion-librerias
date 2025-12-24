"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Search,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Banknote,
  ShoppingCart,
  User,
  UserPlus,
  X,
  Loader2,
  Building2,
  Phone,
  Mail,
} from "lucide-react";
import { formatCLP } from "@/lib/utils/currency";

interface Producto {
  id: string;
  codigo: string;
  isbn: string | null;
  nombre: string;
  autor: string | null;
  precio: number;
  stock: number;
  stockMinimo: number;
  categoria: string | null;
  editorial: string | null;
}

interface Cliente {
  id: string;
  nombre: string;
  email: string | null;
  telefono: string | null;
  rut: string | null;
  tipoCliente: "persona" | "empresa";
}

interface ProductosResponse {
  productos: Producto[];
}

interface ClientesResponse {
  clientes: Cliente[];
}

interface ItemCarrito {
  id: string;
  codigo: string;
  nombre: string;
  autor: string | null;
  precio: number;
  cantidad: number;
  subtotal: number;
  stockDisponible: number;
}

export default function VentasPage() {
  // Estados de productos
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loadingProductos, setLoadingProductos] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [codigoRapido, setCodigoRapido] = useState("");

  // Estados de cliente
  const [clienteSeleccionado, setClienteSeleccionado] = useState<Cliente | null>(null);
  const [busquedaCliente, setBusquedaCliente] = useState("");
  const [clientesFiltrados, setClientesFiltrados] = useState<Cliente[]>([]);
  const [loadingClientes, setLoadingClientes] = useState(false);
  const [dialogClienteOpen, setDialogClienteOpen] = useState(false);

  // Estados del carrito
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);

  // Cargar productos al montar
  useEffect(() => {
    async function fetchProductos() {
      try {
        const res = await fetch("/api/productos");
        if (res.ok) {
          const data = await res.json() as ProductosResponse;
          setProductos(data.productos || []);
        }
      } catch (error) {
        console.error("Error cargando productos:", error);
      } finally {
        setLoadingProductos(false);
      }
    }
    fetchProductos();
  }, []);

  // Buscar clientes con debounce
  const buscarClientes = useCallback(async (termino: string) => {
    if (termino.length < 2) {
      setClientesFiltrados([]);
      return;
    }

    setLoadingClientes(true);
    try {
      const res = await fetch(`/api/clientes?search=${encodeURIComponent(termino)}`);
      if (res.ok) {
        const data = await res.json() as ClientesResponse;
        setClientesFiltrados(data.clientes || []);
      }
    } catch (error) {
      console.error("Error buscando clientes:", error);
    } finally {
      setLoadingClientes(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      buscarClientes(busquedaCliente);
    }, 300);
    return () => clearTimeout(timer);
  }, [busquedaCliente, buscarClientes]);

  // Filtrar productos según búsqueda
  const productosFiltrados = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      (p.autor && p.autor.toLowerCase().includes(busqueda.toLowerCase())) ||
      (p.codigo && p.codigo.toLowerCase().includes(busqueda.toLowerCase())) ||
      (p.isbn && p.isbn.toLowerCase().includes(busqueda.toLowerCase()))
  );

  // Agregar producto al carrito
  const agregarAlCarrito = (producto: Producto) => {
    const itemExistente = carrito.find((item) => item.id === producto.id);

    if (itemExistente) {
      if (itemExistente.cantidad < producto.stock) {
        setCarrito(
          carrito.map((item) =>
            item.id === producto.id
              ? { ...item, cantidad: item.cantidad + 1, subtotal: (item.cantidad + 1) * item.precio }
              : item
          )
        );
      }
    } else {
      setCarrito([
        ...carrito,
        {
          id: producto.id,
          codigo: producto.codigo,
          nombre: producto.nombre,
          autor: producto.autor,
          precio: producto.precio,
          cantidad: 1,
          subtotal: producto.precio,
          stockDisponible: producto.stock,
        },
      ]);
    }
  };

  // Aumentar cantidad
  const aumentarCantidad = (id: string) => {
    const item = carrito.find((i) => i.id === id);

    if (item && item.cantidad < item.stockDisponible) {
      setCarrito(
        carrito.map((item) =>
          item.id === id
            ? { ...item, cantidad: item.cantidad + 1, subtotal: (item.cantidad + 1) * item.precio }
            : item
        )
      );
    }
  };

  // Disminuir cantidad
  const disminuirCantidad = (id: string) => {
    setCarrito(
      carrito.map((item) =>
        item.id === id && item.cantidad > 1
          ? { ...item, cantidad: item.cantidad - 1, subtotal: (item.cantidad - 1) * item.precio }
          : item
      )
    );
  };

  // Eliminar producto del carrito
  const eliminarDelCarrito = (id: string) => {
    setCarrito(carrito.filter((item) => item.id !== id));
  };

  // Buscar por código rápido
  const buscarPorCodigo = (e: React.FormEvent) => {
    e.preventDefault();
    const producto = productos.find(
      (p) =>
        p.codigo?.toLowerCase() === codigoRapido.toLowerCase() ||
        p.isbn?.toLowerCase() === codigoRapido.toLowerCase()
    );
    if (producto) {
      agregarAlCarrito(producto);
      setCodigoRapido("");
    }
  };

  // Seleccionar cliente
  const seleccionarCliente = (cliente: Cliente) => {
    setClienteSeleccionado(cliente);
    setDialogClienteOpen(false);
    setBusquedaCliente("");
    setClientesFiltrados([]);
  };

  // Quitar cliente
  const quitarCliente = () => {
    setClienteSeleccionado(null);
  };

  // Calcular totales
  const subtotal = carrito.reduce((sum, item) => sum + item.subtotal, 0);
  const iva = subtotal * 0.19; // IVA Chile 19%
  const total = subtotal + iva;

  // Limpiar carrito
  const limpiarCarrito = () => {
    setCarrito([]);
    setClienteSeleccionado(null);
  };

  // Procesar pago
  const procesarPago = (metodo: string) => {
    if (carrito.length === 0) return;

    alert(
      `Procesando venta:\n` +
        `Cliente: ${clienteSeleccionado?.nombre || "Venta sin cliente"}\n` +
        `Items: ${carrito.length}\n` +
        `Total: ${formatCLP(total)}\n` +
        `Método: ${metodo}`
    );
    limpiarCarrito();
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Punto de Venta</h1>
          <p className="text-muted-foreground">Gestiona las ventas de tu librería</p>
        </div>

        {/* Selector de Cliente */}
        <div className="flex items-center gap-2">
          {clienteSeleccionado ? (
            <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-xl border border-primary/20">
              <div className="flex items-center gap-2">
                {clienteSeleccionado.tipoCliente === "empresa" ? (
                  <Building2 className="h-4 w-4 text-primary" />
                ) : (
                  <User className="h-4 w-4 text-primary" />
                )}
                <div>
                  <p className="font-medium text-sm">{clienteSeleccionado.nombre}</p>
                  {clienteSeleccionado.rut && (
                    <p className="text-xs text-muted-foreground">{clienteSeleccionado.rut}</p>
                  )}
                </div>
              </div>
              <Button size="sm" variant="ghost" onClick={quitarCliente} className="h-6 w-6 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Dialog open={dialogClienteOpen} onOpenChange={setDialogClienteOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <UserPlus className="h-4 w-4" />
                  Agregar Cliente
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Seleccionar Cliente</DialogTitle>
                  <DialogDescription>
                    Busca un cliente por nombre, RUT, email o teléfono. El cliente es opcional.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar cliente..."
                      value={busquedaCliente}
                      onChange={(e) => setBusquedaCliente(e.target.value)}
                      className="pl-9"
                      autoFocus
                    />
                  </div>

                  <div className="max-h-[300px] overflow-y-auto space-y-2">
                    {loadingClientes ? (
                      <div className="flex items-center justify-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                      </div>
                    ) : clientesFiltrados.length > 0 ? (
                      clientesFiltrados.map((cliente) => (
                        <button
                          key={cliente.id}
                          onClick={() => seleccionarCliente(cliente)}
                          className="w-full p-3 text-left rounded-lg border hover:bg-accent transition-colors"
                        >
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5">
                              {cliente.tipoCliente === "empresa" ? (
                                <Building2 className="h-5 w-5 text-muted-foreground" />
                              ) : (
                                <User className="h-5 w-5 text-muted-foreground" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium">{cliente.nombre}</p>
                              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                {cliente.rut && <span>{cliente.rut}</span>}
                                {cliente.email && (
                                  <span className="flex items-center gap-1">
                                    <Mail className="h-3 w-3" />
                                    {cliente.email}
                                  </span>
                                )}
                                {cliente.telefono && (
                                  <span className="flex items-center gap-1">
                                    <Phone className="h-3 w-3" />
                                    {cliente.telefono}
                                  </span>
                                )}
                              </div>
                            </div>
                            <Badge variant="outline" className="shrink-0">
                              {cliente.tipoCliente === "empresa" ? "Empresa" : "Persona"}
                            </Badge>
                          </div>
                        </button>
                      ))
                    ) : busquedaCliente.length >= 2 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <User className="h-12 w-12 mx-auto mb-2 opacity-20" />
                        <p>No se encontraron clientes</p>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <Search className="h-12 w-12 mx-auto mb-2 opacity-20" />
                        <p>Escribe al menos 2 caracteres para buscar</p>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t">
                    <Button
                      variant="ghost"
                      className="w-full"
                      onClick={() => setDialogClienteOpen(false)}
                    >
                      Continuar sin cliente
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Panel de búsqueda de productos */}
        <div className="lg:col-span-3 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Búsqueda de Productos</CardTitle>
              <CardDescription>Busca productos por nombre, autor, código o ISBN</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Búsqueda rápida por código */}
              <form onSubmit={buscarPorCodigo} className="flex gap-2">
                <Input
                  placeholder="Código de barras, ISBN o código interno"
                  value={codigoRapido}
                  onChange={(e) => setCodigoRapido(e.target.value)}
                />
                <Button type="submit">
                  <Search className="h-4 w-4 mr-2" />
                  Buscar
                </Button>
              </form>

              {/* Búsqueda por texto */}
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nombre o autor..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Lista de productos */}
              <div className="border rounded-md max-h-[400px] overflow-y-auto">
                {loadingProductos ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-16"></TableHead>
                        <TableHead>Producto</TableHead>
                        <TableHead>Autor</TableHead>
                        <TableHead className="text-right">Precio</TableHead>
                        <TableHead className="text-right">Stock</TableHead>
                        <TableHead className="text-right">ISBN</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {productosFiltrados.length > 0 ? (
                        productosFiltrados.map((producto) => (
                          <TableRow key={producto.id}>
                            <TableCell>
                              <Button
                                size="sm"
                                onClick={() => agregarAlCarrito(producto)}
                                disabled={producto.stock === 0}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </TableCell>
                            <TableCell className="font-medium">{producto.nombre}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {producto.autor || "-"}
                            </TableCell>
                            <TableCell className="text-right font-medium">
                              {formatCLP(producto.precio)}
                            </TableCell>
                            <TableCell className="text-right">
                              <Badge
                                variant={
                                  producto.stock <= 0
                                    ? "destructive"
                                    : producto.stock <= producto.stockMinimo
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {producto.stock}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right font-mono text-xs text-muted-foreground">
                              {producto.isbn || "-"}
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                            No se encontraron productos
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Panel del carrito */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Carrito
                </CardTitle>
                <Badge variant="secondary">{carrito.length} items</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Cliente seleccionado (mini) */}
              {clienteSeleccionado && (
                <div className="p-2 bg-muted/50 rounded-lg text-sm flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{clienteSeleccionado.nombre}</span>
                </div>
              )}

              {/* Items del carrito */}
              <div className="space-y-2 max-h-[250px] overflow-y-auto">
                {carrito.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-20" />
                    <p>El carrito está vacío</p>
                  </div>
                ) : (
                  carrito.map((item) => (
                    <div key={item.id} className="border rounded-lg p-3 space-y-2">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{item.nombre}</p>
                          {item.autor && (
                            <p className="text-xs text-muted-foreground">{item.autor}</p>
                          )}
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => eliminarDelCarrito(item.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => disminuirCantidad(item.id)}
                            disabled={item.cantidad <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.cantidad}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => aumentarCantidad(item.id)}
                            disabled={item.cantidad >= item.stockDisponible}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">
                            {formatCLP(item.precio)} c/u
                          </p>
                          <p className="font-bold">{formatCLP(item.subtotal)}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Totales */}
              {carrito.length > 0 && (
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">{formatCLP(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">IVA (19%)</span>
                    <span className="font-medium">{formatCLP(iva)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total</span>
                    <span>{formatCLP(total)}</span>
                  </div>
                </div>
              )}

              {/* Tipo de documento */}
              {carrito.length > 0 && (
                <div className="pt-2">
                  <Label className="text-sm text-muted-foreground">Tipo de documento</Label>
                  <div className="flex gap-2 mt-1">
                    <Badge variant={clienteSeleccionado ? "outline" : "default"}>Boleta</Badge>
                    <Badge variant={clienteSeleccionado ? "default" : "secondary"}>
                      {clienteSeleccionado ? "Factura disponible" : "Factura (requiere cliente)"}
                    </Badge>
                  </div>
                </div>
              )}

              {/* Botones de acción */}
              <div className="space-y-2 pt-4 border-t">
                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => procesarPago("Efectivo")}
                  disabled={carrito.length === 0}
                >
                  <Banknote className="h-4 w-4 mr-2" />
                  Pagar en Efectivo
                </Button>
                <Button
                  className="w-full"
                  size="lg"
                  variant="outline"
                  onClick={() => procesarPago("Tarjeta")}
                  disabled={carrito.length === 0}
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  Pagar con Tarjeta
                </Button>
                <Button
                  className="w-full"
                  variant="ghost"
                  onClick={limpiarCarrito}
                  disabled={carrito.length === 0}
                >
                  Limpiar Carrito
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
