"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, ShoppingCart, Sparkles, Barcode } from "lucide-react";

// Datos de ejemplo - productos disponibles
const productosDisponibles = [
  { id: 1, codigo: "LIB001", nombre: "Cien años de soledad", autor: "Gabriel García Márquez", precio: 200.00, stock: 15 },
  { id: 2, codigo: "LIB002", nombre: "El principito", autor: "Antoine de Saint-Exupéry", precio: 150.00, stock: 25 },
  { id: 3, codigo: "LIB003", nombre: "1984", autor: "George Orwell", precio: 250.00, stock: 12 },
  { id: 4, codigo: "LIB004", nombre: "Harry Potter y la piedra filosofal", autor: "J.K. Rowling", precio: 300.00, stock: 8 },
  { id: 5, codigo: "LIB005", nombre: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", precio: 250.00, stock: 20 },
];

interface ItemCarrito {
  id: number;
  codigo: string;
  nombre: string;
  autor: string;
  precio: number;
  cantidad: number;
  subtotal: number;
}

export default function VentasPage() {
  const [busqueda, setBusqueda] = useState("");
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);
  const [codigoRapido, setCodigoRapido] = useState("");

  // Filtrar productos según búsqueda
  const productosFiltrados = productosDisponibles.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.autor.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  // Agregar producto al carrito
  const agregarAlCarrito = (producto: typeof productosDisponibles[0]) => {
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
        },
      ]);
    }
  };

  // Aumentar cantidad
  const aumentarCantidad = (id: number) => {
    const producto = productosDisponibles.find((p) => p.id === id);
    const item = carrito.find((i) => i.id === id);

    if (producto && item && item.cantidad < producto.stock) {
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
  const disminuirCantidad = (id: number) => {
    setCarrito(
      carrito.map((item) =>
        item.id === id && item.cantidad > 1
          ? { ...item, cantidad: item.cantidad - 1, subtotal: (item.cantidad - 1) * item.precio }
          : item
      )
    );
  };

  // Eliminar producto del carrito
  const eliminarDelCarrito = (id: number) => {
    setCarrito(carrito.filter((item) => item.id !== id));
  };

  // Buscar por código rápido
  const buscarPorCodigo = (e: React.FormEvent) => {
    e.preventDefault();
    const producto = productosDisponibles.find(
      (p) => p.codigo.toLowerCase() === codigoRapido.toLowerCase()
    );
    if (producto) {
      agregarAlCarrito(producto);
      setCodigoRapido("");
    }
  };

  // Calcular totales
  const subtotal = carrito.reduce((sum, item) => sum + item.subtotal, 0);
  const iva = subtotal * 0.16;
  const total = subtotal + iva;

  // Limpiar carrito
  const limpiarCarrito = () => {
    setCarrito([]);
  };

  // Procesar pago
  const procesarPago = (metodo: string) => {
    if (carrito.length === 0) return;
    alert(`Procesando pago de $${total.toFixed(2)} por ${metodo}`);
    setCarrito([]);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/20">
          <Sparkles className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Punto de Venta</h1>
          <p className="text-muted-foreground">Gestiona las ventas de tu librería</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Panel de búsqueda de productos */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20">
                  <Search className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle>Búsqueda de Productos</CardTitle>
                  <CardDescription>Busca productos por nombre, autor o código</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Búsqueda rápida por código */}
              <form onSubmit={buscarPorCodigo} className="flex gap-2">
                <div className="relative flex-1">
                  <Barcode className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Código de barras o código del producto"
                    value={codigoRapido}
                    onChange={(e) => setCodigoRapido(e.target.value)}
                    className="pl-9 bg-muted/30 border-transparent rounded-xl focus-visible:ring-2"
                  />
                </div>
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-lg shadow-blue-500/20"
                >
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
                  className="pl-9 bg-muted/30 border-transparent rounded-xl focus-visible:ring-2"
                />
              </div>

              {/* Lista de productos */}
              <div className="border-0 rounded-xl overflow-hidden bg-muted/20 max-h-[400px] overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-b">
                      <TableHead className="uppercase tracking-wider text-xs font-semibold">Código</TableHead>
                      <TableHead className="uppercase tracking-wider text-xs font-semibold">Producto</TableHead>
                      <TableHead className="uppercase tracking-wider text-xs font-semibold">Autor</TableHead>
                      <TableHead className="text-right uppercase tracking-wider text-xs font-semibold">Precio</TableHead>
                      <TableHead className="text-right uppercase tracking-wider text-xs font-semibold">Stock</TableHead>
                      <TableHead className="text-right uppercase tracking-wider text-xs font-semibold">Acción</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productosFiltrados.map((producto) => (
                      <TableRow key={producto.id} className="hover:bg-muted/30 transition-colors">
                        <TableCell className="font-mono text-xs">{producto.codigo}</TableCell>
                        <TableCell className="font-medium">{producto.nombre}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{producto.autor}</TableCell>
                        <TableCell className="text-right font-medium">
                          ${producto.precio.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge
                            variant={producto.stock < 10 ? "destructive" : "outline"}
                            className={producto.stock < 10 ? "bg-red-500/10 text-red-600 border-0" : "bg-emerald-500/10 text-emerald-600 border-0"}
                          >
                            {producto.stock}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="sm"
                            onClick={() => agregarAlCarrito(producto)}
                            disabled={producto.stock === 0}
                            className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 shadow-lg shadow-emerald-500/20"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Panel del carrito */}
        <div className="space-y-4">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg shadow-purple-500/20">
                    <ShoppingCart className="h-5 w-5 text-white" />
                  </div>
                  <CardTitle>Carrito</CardTitle>
                </div>
                <Badge className="bg-purple-500/10 text-purple-600 border-0 shadow-sm">
                  {carrito.length} items
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Items del carrito */}
              <div className="space-y-3 max-h-[400px] overflow-y-auto">
                {carrito.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/30 mx-auto mb-3">
                      <ShoppingCart className="h-8 w-8 opacity-40" />
                    </div>
                    <p className="text-sm">El carrito está vacío</p>
                  </div>
                ) : (
                  carrito.map((item) => (
                    <div key={item.id} className="border-0 rounded-xl p-3 space-y-2 bg-muted/20 hover:bg-muted/30 transition-colors">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{item.nombre}</p>
                          <p className="text-xs text-muted-foreground">{item.autor}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => eliminarDelCarrito(item.id)}
                          className="hover:bg-red-500/10"
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => disminuirCantidad(item.id)}
                            className="h-8 w-8 p-0 rounded-lg border-0 bg-muted/40 hover:bg-muted/60"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.cantidad}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => aumentarCantidad(item.id)}
                            className="h-8 w-8 p-0 rounded-lg border-0 bg-muted/40 hover:bg-muted/60"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">
                            ${item.precio.toFixed(2)} c/u
                          </p>
                          <p className="font-bold">${item.subtotal.toFixed(2)}</p>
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
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">IVA (16%)</span>
                    <span className="font-medium">${iva.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total</span>
                    <span className="text-emerald-600">${total.toFixed(2)}</span>
                  </div>
                </div>
              )}

              {/* Botones de acción */}
              <div className="space-y-2 pt-4 border-t">
                <Button
                  className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 shadow-lg shadow-emerald-500/20"
                  size="lg"
                  onClick={() => procesarPago("Efectivo")}
                  disabled={carrito.length === 0}
                >
                  <Banknote className="h-4 w-4 mr-2" />
                  Pagar en Efectivo
                </Button>
                <Button
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-lg shadow-blue-500/20"
                  size="lg"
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
