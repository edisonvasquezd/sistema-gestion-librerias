"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Store,
  User,
  Database,
  Shield,
  Save,
  Building2,
  Mail,
  Phone,
  MapPin,
  Globe,
  Sparkles,
} from "lucide-react";

export default function ConfiguracionPage() {
  const [guardando, setGuardando] = useState(false);

  const [datosNegocio, setDatosNegocio] = useState({
    nombre: "LibreríaApp",
    rut: "76.XXX.XXX-X",
    direccion: "Av. Principal 123",
    ciudad: "Santiago",
    codigoPostal: "8320000",
    telefono: "+56 9 1234 5678",
    email: "contacto@libreriaapp.cl",
    sitioWeb: "www.libreriaapp.cl",
  });

  const [datosUsuario, setDatosUsuario] = useState({
    nombre: "Admin",
    email: "admin@libreria.com",
    telefono: "+56 9 9876 5432",
    rol: "Administrador",
  });

  const [preferencias, setPreferencias] = useState({
    stockBajo: 10,
  });

  const guardarCambios = () => {
    setGuardando(true);
    setTimeout(() => {
      setGuardando(false);
      alert("Configuración guardada correctamente");
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Configuración</h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Configuración del sistema
          </p>
        </div>
        <Button onClick={guardarCambios} disabled={guardando} className="shadow-lg">
          <Save className={`h-4 w-4 mr-2 ${guardando ? "animate-pulse" : ""}`} />
          {guardando ? "Guardando..." : "Guardar Cambios"}
        </Button>
      </div>

      {/* Tabs de configuración */}
      <Tabs defaultValue="negocio" className="space-y-6">
        <TabsList className="bg-muted/50 p-1 rounded-xl">
          <TabsTrigger value="negocio" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <Store className="h-4 w-4 mr-2" />
            Negocio
          </TabsTrigger>
          <TabsTrigger value="usuario" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <User className="h-4 w-4 mr-2" />
            Mi Cuenta
          </TabsTrigger>
          <TabsTrigger value="inventario" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <Database className="h-4 w-4 mr-2" />
            Inventario
          </TabsTrigger>
        </TabsList>

        {/* Tab Negocio */}
        <TabsContent value="negocio" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Información del Negocio
              </CardTitle>
              <CardDescription>
                Datos fiscales y de contacto de tu librería
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre del Negocio</Label>
                  <Input
                    id="nombre"
                    value={datosNegocio.nombre}
                    onChange={(e) => setDatosNegocio({ ...datosNegocio, nombre: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rut">RUT</Label>
                  <Input
                    id="rut"
                    value={datosNegocio.rut}
                    onChange={(e) => setDatosNegocio({ ...datosNegocio, rut: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="direccion" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Dirección
                </Label>
                <Input
                  id="direccion"
                  value={datosNegocio.direccion}
                  onChange={(e) => setDatosNegocio({ ...datosNegocio, direccion: e.target.value })}
                  className="rounded-xl"
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="ciudad">Ciudad</Label>
                  <Input
                    id="ciudad"
                    value={datosNegocio.ciudad}
                    onChange={(e) => setDatosNegocio({ ...datosNegocio, ciudad: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cp">Código Postal</Label>
                  <Input
                    id="cp"
                    value={datosNegocio.codigoPostal}
                    onChange={(e) => setDatosNegocio({ ...datosNegocio, codigoPostal: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="telefono" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Teléfono
                  </Label>
                  <Input
                    id="telefono"
                    value={datosNegocio.telefono}
                    onChange={(e) => setDatosNegocio({ ...datosNegocio, telefono: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Correo Electrónico
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={datosNegocio.email}
                    onChange={(e) => setDatosNegocio({ ...datosNegocio, email: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sitio" className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Sitio Web
                </Label>
                <Input
                  id="sitio"
                  value={datosNegocio.sitioWeb}
                  onChange={(e) => setDatosNegocio({ ...datosNegocio, sitioWeb: e.target.value })}
                  className="rounded-xl"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab Usuario */}
        <TabsContent value="usuario" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Mi Cuenta
              </CardTitle>
              <CardDescription>
                Administra tu información personal
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="nombreUsuario">Nombre</Label>
                  <Input
                    id="nombreUsuario"
                    value={datosUsuario.nombre}
                    onChange={(e) => setDatosUsuario({ ...datosUsuario, nombre: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rol">Rol</Label>
                  <Input
                    id="rol"
                    value={datosUsuario.rol}
                    disabled
                    className="rounded-xl bg-muted/50"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="emailUsuario">Correo Electrónico</Label>
                  <Input
                    id="emailUsuario"
                    type="email"
                    value={datosUsuario.email}
                    onChange={(e) => setDatosUsuario({ ...datosUsuario, email: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="telefonoUsuario">Teléfono</Label>
                  <Input
                    id="telefonoUsuario"
                    value={datosUsuario.telefono}
                    onChange={(e) => setDatosUsuario({ ...datosUsuario, telefono: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="font-semibold flex items-center gap-2 mb-4">
                  <Shield className="h-5 w-5" />
                  Seguridad
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <Button variant="outline" className="justify-start rounded-xl">
                    Cambiar Contraseña
                  </Button>
                  <Button variant="outline" className="justify-start rounded-xl">
                    Activar Autenticación 2FA
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab Inventario */}
        <TabsContent value="inventario" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Alertas de Inventario
              </CardTitle>
              <CardDescription>
                Configura las alertas de stock bajo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2 max-w-md">
                <Label htmlFor="stockBajo">Alerta de stock bajo (unidades)</Label>
                <Input
                  id="stockBajo"
                  type="number"
                  value={preferencias.stockBajo}
                  onChange={(e) => setPreferencias({ ...preferencias, stockBajo: parseInt(e.target.value) || 0 })}
                  className="rounded-xl"
                />
                <p className="text-xs text-muted-foreground">
                  Recibirás una alerta cuando el stock de un producto sea menor a este número
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
