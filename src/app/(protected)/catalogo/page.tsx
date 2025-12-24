"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus, Edit, Trash2, BookOpen, Sparkles, Package, AlertTriangle, DollarSign, ChevronLeft, ChevronRight } from "lucide-react";
import { PRODUCTOS_KURKUMA } from "@/lib/data/productos-kurkuma-completo";
import { CATEGORIA_COLORS } from "@/lib/data/catalogs";

// Formato de precio chileno
const formatPrecioCLP = (precio: number) => {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
  }).format(precio);
};

// Productos por pagina
const PRODUCTOS_POR_PAGINA = 20;

export default function CatalogoPage() {
  const [busqueda, setBusqueda] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
  const [editorialFiltro, setEditorialFiltro] = useState("Todas");
  const [edadFiltro, setEdadFiltro] = useState("Todas");
  const [stockFiltro, setStockFiltro] = useState("Todos");
  const [paginaActual, setPaginaActual] = useState(1);

  // Filtrar productos
  const productosFiltrados = useMemo(() => {
    return PRODUCTOS_KURKUMA.filter((producto) => {
      const matchBusqueda =
        (producto.titulo || "").toLowerCase().includes(busqueda.toLowerCase()) ||
        (producto.autor || "").toLowerCase().includes(busqueda.toLowerCase()) ||
        (producto.codigo || "").toLowerCase().includes(busqueda.toLowerCase()) ||
        (producto.isbn || "").toLowerCase().includes(busqueda.toLowerCase());

      const matchCategoria = categoriaFiltro === "Todas" || producto.categoriaNombre === categoriaFiltro;
      const matchEditorial = editorialFiltro === "Todas" || producto.editorialNombre === editorialFiltro;
      const matchEdad = edadFiltro === "Todas" || producto.edadRecomendada === edadFiltro;

      let matchStock = true;
      if (stockFiltro === "Con Stock") matchStock = producto.stockActual > 0;
      if (stockFiltro === "Sin Stock") matchStock = producto.stockActual === 0;
      if (stockFiltro === "Stock Bajo") matchStock = producto.stockActual > 0 && producto.stockActual <= producto.stockMinimo;

      return matchBusqueda && matchCategoria && matchEditorial && matchEdad && matchStock;
    });
  }, [busqueda, categoriaFiltro, editorialFiltro, edadFiltro, stockFiltro]);

  // Paginacion
  const totalPaginas = Math.ceil(productosFiltrados.length / PRODUCTOS_POR_PAGINA);
  const productosEnPagina = productosFiltrados.slice(
    (paginaActual - 1) * PRODUCTOS_POR_PAGINA,
    paginaActual * PRODUCTOS_POR_PAGINA
  );

  // Reset pagina cuando cambian los filtros
  const handleFilterChange = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setPaginaActual(1);
  };

  // Estadisticas
  const productosConStock = PRODUCTOS_KURKUMA.filter(p => p.stockActual > 0).length;
  const productosSinStock = PRODUCTOS_KURKUMA.filter(p => p.stockActual === 0).length;
  const productosStockBajo = PRODUCTOS_KURKUMA.filter(p => p.stockActual > 0 && p.stockActual <= p.stockMinimo).length;
  const valorInventario = PRODUCTOS_KURKUMA.reduce((acc, p) => acc + (p.precioVenta * p.stockActual), 0);

  // Obtener categorias unicas de los productos
  const categoriasUnicas = ["Todas", ...Array.from(new Set(PRODUCTOS_KURKUMA.map(p => p.categoriaNombre).filter((c): c is string => !!c)))];
  const editorialesUnicas = ["Todas", ...Array.from(new Set(PRODUCTOS_KURKUMA.map(p => p.editorialNombre).filter((e): e is string => !!e))).sort()];
  const edadesUnicas = ["Todas", ...Array.from(new Set(PRODUCTOS_KURKUMA.map(p => p.edadRecomendada).filter((e): e is string => !!e)))];

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Catalogo Kurkuma</h1>
              <p className="text-muted-foreground">Libreria infantil - {PRODUCTOS_KURKUMA.length} productos</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="px-3 py-1.5 bg-muted/50">
            {new Date().toLocaleDateString("es-CL", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </Badge>
          <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg shadow-purple-500/20">
            <Plus className="h-4 w-4 mr-2" />
            Agregar Producto
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-md bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-green-500 flex items-center justify-center">
                <Package className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Con Stock</p>
                <p className="text-2xl font-bold text-green-700">{productosConStock}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/20 dark:to-rose-950/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-red-500 flex items-center justify-center">
                <Package className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sin Stock</p>
                <p className="text-2xl font-bold text-red-700">{productosSinStock}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-amber-500 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Stock Bajo</p>
                <p className="text-2xl font-bold text-amber-700">{productosStockBajo}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-blue-500 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Valor Inventario</p>
                <p className="text-2xl font-bold text-blue-700">{formatPrecioCLP(valorInventario)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de productos */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-xl">Productos</div>
              <CardDescription className="mt-1">
                {productosFiltrados.length} productos encontrados
              </CardDescription>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filtros */}
          <div className="flex gap-4 flex-wrap items-center">
            <div className="flex-1 min-w-[250px]">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por titulo, autor, codigo o ISBN..."
                  value={busqueda}
                  onChange={(e) => { setBusqueda(e.target.value); setPaginaActual(1); }}
                  className="pl-9 bg-muted/30 border-transparent rounded-xl focus:border-blue-500"
                />
              </div>
            </div>
            <Select value={categoriaFiltro} onValueChange={handleFilterChange(setCategoriaFiltro)}>
              <SelectTrigger className="w-[160px] bg-muted/30 border-transparent rounded-xl">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {categoriasUnicas.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={editorialFiltro} onValueChange={handleFilterChange(setEditorialFiltro)}>
              <SelectTrigger className="w-[160px] bg-muted/30 border-transparent rounded-xl">
                <SelectValue placeholder="Editorial" />
              </SelectTrigger>
              <SelectContent className="rounded-xl max-h-[300px]">
                {editorialesUnicas.map((ed) => (
                  <SelectItem key={ed} value={ed}>{ed}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={edadFiltro} onValueChange={handleFilterChange(setEdadFiltro)}>
              <SelectTrigger className="w-[140px] bg-muted/30 border-transparent rounded-xl">
                <SelectValue placeholder="Edad" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {edadesUnicas.map((edad) => (
                  <SelectItem key={edad} value={edad}>{edad}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={stockFiltro} onValueChange={handleFilterChange(setStockFiltro)}>
              <SelectTrigger className="w-[140px] bg-muted/30 border-transparent rounded-xl">
                <SelectValue placeholder="Stock" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="Todos">Todos</SelectItem>
                <SelectItem value="Con Stock">Con Stock</SelectItem>
                <SelectItem value="Sin Stock">Sin Stock</SelectItem>
                <SelectItem value="Stock Bajo">Stock Bajo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tabla */}
          <div className="border-0 rounded-xl overflow-hidden bg-muted/10">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-b border-border/50">
                  <TableHead className="uppercase tracking-wider text-xs font-semibold w-[80px]">Codigo</TableHead>
                  <TableHead className="uppercase tracking-wider text-xs font-semibold">Titulo</TableHead>
                  <TableHead className="uppercase tracking-wider text-xs font-semibold">Autor</TableHead>
                  <TableHead className="uppercase tracking-wider text-xs font-semibold">Categoria</TableHead>
                  <TableHead className="uppercase tracking-wider text-xs font-semibold">Editorial</TableHead>
                  <TableHead className="uppercase tracking-wider text-xs font-semibold w-[80px]">Edad</TableHead>
                  <TableHead className="text-right uppercase tracking-wider text-xs font-semibold">Precio</TableHead>
                  <TableHead className="text-right uppercase tracking-wider text-xs font-semibold w-[70px]">Stock</TableHead>
                  <TableHead className="text-right uppercase tracking-wider text-xs font-semibold w-[100px]">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {productosEnPagina.length === 0 ? (
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={9} className="text-center py-12 text-muted-foreground">
                      <div className="flex flex-col items-center gap-2">
                        <BookOpen className="h-12 w-12 text-muted-foreground/20" />
                        <p>No se encontraron productos</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  productosEnPagina.map((producto) => (
                    <TableRow key={producto.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell>
                        <span className="font-mono text-xs bg-muted/40 rounded-lg px-2 py-1">
                          {producto.codigo}
                        </span>
                      </TableCell>
                      <TableCell className="font-medium max-w-[250px] truncate" title={producto.titulo}>
                        {producto.titulo}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[150px] truncate" title={producto.autor}>
                        {producto.autor}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className="rounded-lg text-xs"
                          style={{
                            backgroundColor: `${CATEGORIA_COLORS[producto.categoriaNombre || ""] || "#6b7280"}20`,
                            color: CATEGORIA_COLORS[producto.categoriaNombre || ""] || "#6b7280",
                            borderColor: `${CATEGORIA_COLORS[producto.categoriaNombre || ""] || "#6b7280"}40`,
                          }}
                        >
                          {producto.categoriaNombre || "-"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm max-w-[120px] truncate" title={producto.editorialNombre}>
                        {producto.editorialNombre}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {producto.edadRecomendada || "-"}
                      </TableCell>
                      <TableCell className="text-right font-semibold">
                        {formatPrecioCLP(producto.precioVenta)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge
                          variant={producto.stockActual === 0 ? "destructive" : producto.stockActual <= 2 ? "secondary" : "default"}
                          className={
                            producto.stockActual === 0
                              ? "bg-red-500/10 text-red-700 border-red-500/20 rounded-lg"
                              : producto.stockActual <= 2
                              ? "bg-amber-500/10 text-amber-700 border-amber-500/20 rounded-lg"
                              : "bg-green-500/10 text-green-700 border-green-500/20 rounded-lg"
                          }
                        >
                          {producto.stockActual}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-1 justify-end">
                          <Button size="sm" variant="ghost" className="hover:bg-blue-500/10 hover:text-blue-700 rounded-lg h-8 w-8 p-0">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="hover:bg-red-500/10 hover:text-red-700 rounded-lg h-8 w-8 p-0">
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

          {/* Paginacion */}
          {totalPaginas > 1 && (
            <div className="flex items-center justify-between pt-4">
              <p className="text-sm text-muted-foreground">
                Mostrando {((paginaActual - 1) * PRODUCTOS_POR_PAGINA) + 1} - {Math.min(paginaActual * PRODUCTOS_POR_PAGINA, productosFiltrados.length)} de {productosFiltrados.length} productos
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPaginaActual(p => Math.max(1, p - 1))}
                  disabled={paginaActual === 1}
                  className="rounded-lg"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPaginas) }, (_, i) => {
                    let pageNum: number;
                    if (totalPaginas <= 5) {
                      pageNum = i + 1;
                    } else if (paginaActual <= 3) {
                      pageNum = i + 1;
                    } else if (paginaActual >= totalPaginas - 2) {
                      pageNum = totalPaginas - 4 + i;
                    } else {
                      pageNum = paginaActual - 2 + i;
                    }
                    return (
                      <Button
                        key={pageNum}
                        variant={paginaActual === pageNum ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPaginaActual(pageNum)}
                        className={`rounded-lg w-8 h-8 p-0 ${paginaActual === pageNum ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                      >
                        {pageNum}
                      </Button>
                    );
                  })}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPaginaActual(p => Math.min(totalPaginas, p + 1))}
                  disabled={paginaActual === totalPaginas}
                  className="rounded-lg"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
