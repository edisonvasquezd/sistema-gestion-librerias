"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, AlertTriangle, TrendingDown, Search, Loader2 } from "lucide-react";
import { formatCLP } from "@/lib/utils/currency";

interface Producto {
  id: string;
  codigo: string | null;
  isbn: string;
  nombre: string;
  autor: string | null;
  precio: number;
  stock: number;
  stockMinimo: number;
  categoria: string | null;
  editorial: string | null;
}

interface ProductosResponse {
  productos: Producto[];
}

export default function InventarioPage() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState("");

  // Cargar productos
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
        setLoading(false);
      }
    }
    fetchProductos();
  }, []);

  // Productos con stock bajo
  const productosStockBajo = productos.filter((p) => p.stock < p.stockMinimo);

  // Calcular valor total del inventario (asumiendo costo = 60% del precio)
  const valorTotalInventario = productos.reduce(
    (sum, p) => sum + p.stock * (p.precio * 0.6),
    0
  );

  // Filtrar inventario
  const inventarioFiltrado = productos.filter((producto) => {
    return (
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      (producto.autor && producto.autor.toLowerCase().includes(busqueda.toLowerCase())) ||
      (producto.codigo && producto.codigo.toLowerCase().includes(busqueda.toLowerCase())) ||
      (producto.isbn && producto.isbn.toLowerCase().includes(busqueda.toLowerCase()))
    );
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Inventario</h1>
        <p className="text-muted-foreground">Control de stock y productos</p>
      </div>

      {/* KPIs de Inventario */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Productos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{productos.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              productos en catálogo
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Estimado</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCLP(valorTotalInventario)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              en inventario (costo)
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Bajo</CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{productosStockBajo.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              productos por debajo del mínimo
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs principales */}
      <Tabs defaultValue="stock" className="space-y-4">
        <TabsList>
          <TabsTrigger value="stock">Stock Actual</TabsTrigger>
          <TabsTrigger value="alertas">
            Alertas de Stock
            {productosStockBajo.length > 0 && (
              <Badge variant="destructive" className="ml-2">
                {productosStockBajo.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        {/* Tab Stock Actual */}
        <TabsContent value="stock" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Inventario General</CardTitle>
              <CardDescription>Vista completa del stock disponible</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Búsqueda */}
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[300px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar por nombre, autor, código o ISBN..."
                      value={busqueda}
                      onChange={(e) => setBusqueda(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
              </div>

              {/* Tabla de inventario */}
              <div className="border rounded-md max-h-[500px] overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Producto</TableHead>
                      <TableHead>Autor</TableHead>
                      <TableHead>Editorial</TableHead>
                      <TableHead className="text-right">Stock</TableHead>
                      <TableHead className="text-right">Mínimo</TableHead>
                      <TableHead className="text-right">Precio Venta</TableHead>
                      <TableHead className="text-right">Estado</TableHead>
                      <TableHead className="text-right">ISBN</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {inventarioFiltrado.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                          No se encontraron productos
                        </TableCell>
                      </TableRow>
                    ) : (
                      inventarioFiltrado.map((producto) => {
                        const estadoStock =
                          producto.stock <= 0
                            ? "agotado"
                            : producto.stock < producto.stockMinimo
                              ? "bajo"
                              : "normal";

                        return (
                          <TableRow key={producto.id}>
                            <TableCell className="font-medium">{producto.nombre}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {producto.autor || "-"}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {producto.editorial || "-"}
                            </TableCell>
                            <TableCell className="text-right font-bold">
                              {producto.stock}
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {producto.stockMinimo}
                            </TableCell>
                            <TableCell className="text-right font-medium">
                              {formatCLP(producto.precio)}
                            </TableCell>
                            <TableCell className="text-right">
                              <Badge
                                variant={
                                  estadoStock === "agotado"
                                    ? "destructive"
                                    : estadoStock === "bajo"
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {estadoStock === "agotado" && "Agotado"}
                                {estadoStock === "bajo" && "Stock Bajo"}
                                {estadoStock === "normal" && "Normal"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right font-mono text-xs text-muted-foreground">
                              {producto.isbn || "-"}
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab Alertas de Stock */}
        <TabsContent value="alertas" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
                Productos con Stock Bajo
              </CardTitle>
              <CardDescription>
                Productos que requieren reposición
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Producto</TableHead>
                      <TableHead>Autor</TableHead>
                      <TableHead className="text-right">Stock Actual</TableHead>
                      <TableHead className="text-right">Stock Mínimo</TableHead>
                      <TableHead className="text-right">Faltante</TableHead>
                      <TableHead className="text-right">Prioridad</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productosStockBajo.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No hay productos con stock bajo
                        </TableCell>
                      </TableRow>
                    ) : (
                      productosStockBajo.map((producto) => {
                        const faltante = producto.stockMinimo - producto.stock;
                        const porcentajeFaltante =
                          (faltante / producto.stockMinimo) * 100;
                        const prioridad =
                          producto.stock <= 0
                            ? "Crítica"
                            : porcentajeFaltante > 70
                              ? "Alta"
                              : porcentajeFaltante > 40
                                ? "Media"
                                : "Baja";

                        return (
                          <TableRow key={producto.id}>
                            <TableCell className="font-medium">{producto.nombre}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {producto.autor || "-"}
                            </TableCell>
                            <TableCell className="text-right">
                              <Badge variant="destructive">{producto.stock}</Badge>
                            </TableCell>
                            <TableCell className="text-right font-medium">
                              {producto.stockMinimo}
                            </TableCell>
                            <TableCell className="text-right">
                              <span className="flex items-center justify-end gap-1">
                                <TrendingDown className="h-3 w-3 text-destructive" />
                                {faltante}
                              </span>
                            </TableCell>
                            <TableCell className="text-right">
                              <Badge
                                variant={
                                  prioridad === "Crítica" || prioridad === "Alta"
                                    ? "destructive"
                                    : prioridad === "Media"
                                      ? "secondary"
                                      : "outline"
                                }
                              >
                                {prioridad}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
