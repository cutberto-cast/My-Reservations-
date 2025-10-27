import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function ComponentsTestPage() {
  return (
    <div className="container mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Componentes UI - Prueba
      </h1>

      {/* Sección: Botones */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Botones</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="default">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
        
        <div className="flex flex-wrap gap-4 mt-4">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </div>

        <div className="flex flex-wrap gap-4 mt-4">
          <Button disabled>Disabled</Button>
          <Button>
            <LoadingSpinner size="sm" className="mr-2" />
            Loading
          </Button>
        </div>
      </section>

      {/* Sección: Inputs y Formularios */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Inputs y Formularios</h2>
        <div className="space-y-4 max-w-md">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="usuario@ejemplo.com"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <Input 
              id="password" 
              type="password" 
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="search">Búsqueda</Label>
            <Input 
              id="search" 
              type="search" 
              placeholder="Buscar servicios..."
            />
          </div>
        </div>
      </section>

      {/* Sección: Cards */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 - Servicio */}
          <Card>
            <CardHeader>
              <CardTitle>Masaje Relajante</CardTitle>
              <CardDescription>
                60 minutos de masaje terapéutico
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold text-blue-600">$800 MXN</p>
              <p className="text-sm text-gray-600 mt-2">
                Profesional certificado con 5 años de experiencia
              </p>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Reservar</Button>
            </CardFooter>
          </Card>

          {/* Card 2 - Usuario */}
          <Card>
            <CardHeader>
              <CardTitle>Perfil de Usuario</CardTitle>
              <CardDescription>
                Información básica del perfil
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <Label className="text-xs text-gray-500">Nombre</Label>
                <p className="font-medium">Juan Pérez</p>
              </div>
              <div>
                <Label className="text-xs text-gray-500">Email</Label>
                <p className="font-medium">juan@ejemplo.com</p>
              </div>
              <div>
                <Label className="text-xs text-gray-500">Rol</Label>
                <p className="font-medium">Cliente</p>
              </div>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button variant="outline" size="sm">Editar</Button>
              <Button size="sm">Ver Perfil</Button>
            </CardFooter>
          </Card>

          {/* Card 3 - Reserva */}
          <Card>
            <CardHeader>
              <CardTitle>Reserva #001</CardTitle>
              <CardDescription>
                Estado: <span className="text-green-600">Confirmada</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <Label className="text-xs text-gray-500">Fecha</Label>
                <p className="font-medium">15 Enero, 2024</p>
              </div>
              <div>
                <Label className="text-xs text-gray-500">Hora</Label>
                <p className="font-medium">14:00 - 15:00</p>
              </div>
              <div>
                <Label className="text-xs text-gray-500">Profesional</Label>
                <p className="font-medium">María González</p>
              </div>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button variant="outline" size="sm">Reagendar</Button>
              <Button variant="destructive" size="sm">Cancelar</Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* Sección: Estados de Carga */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Estados de Carga</h2>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <LoadingSpinner size="sm" />
            <p className="text-xs mt-2">Small</p>
          </div>
          <div className="text-center">
            <LoadingSpinner size="md" />
            <p className="text-xs mt-2">Medium</p>
          </div>
          <div className="text-center">
            <LoadingSpinner size="lg" />
            <p className="text-xs mt-2">Large</p>
          </div>
        </div>
      </section>

      {/* Sección: Combinación Compleja */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Formulario Completo</h2>
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Crear Nuevo Servicio</CardTitle>
            <CardDescription>
              Agrega un nuevo servicio a tu perfil profesional
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="service-name">Nombre del Servicio</Label>
              <Input id="service-name" placeholder="Ej: Masaje Terapéutico" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="service-description">Descripción</Label>
              <Input id="service-description" placeholder="Describe tu servicio..." />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Precio (MXN)</Label>
                <Input id="price" type="number" placeholder="800" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="duration">Duración (min)</Label>
                <Input id="duration" type="number" placeholder="60" />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline">Cancelar</Button>
            <Button>
              <LoadingSpinner size="sm" className="mr-2" />
              Crear Servicio
            </Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  );
}