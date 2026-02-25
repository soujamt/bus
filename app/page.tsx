import MapView from "@/components/MapView";

export default function Page() {
  return (
    <main className="container mx-auto p-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">
          Next Bus App 🚍
        </h1>
        <p className="text-lg text-muted-foreground">
          Sistema de Monitoreo y Seguimiento de Rutas de Autobuses en Tiempo
          Real.
        </p>
      </div>

      <MapView />
    </main>
  );
}
