import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import {
  BusIcon,
  ClockIcon,
  MapTrifoldIcon,
} from "@phosphor-icons/react/dist/ssr";

export const dynamic = "force-dynamic";

export default async function DashboardOverview() {
  const totalBuses = await prisma.tbl_bus.count();
  const rutasActivas = await prisma.tbl_ruta.count();
  const busesEnRuta = await prisma.tbl_bus.count({
    where: { estado_bus: "EN_RUTA" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Resumen General</h1>
        <p className="text-muted-foreground">
          Estadísticas y estado actual de tu flota de buses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 flex flex-col gap-2 shadow-sm">
          <div className="flex items-center gap-2 text-primary">
            <BusIcon weight="fill" className="size-6" />
            <span className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
              Total Buses
            </span>
          </div>
          <span className="text-4xl font-extrabold">{totalBuses}</span>
        </Card>

        <Card className="p-6 flex flex-col gap-2 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-600">
            <MapTrifoldIcon weight="fill" className="size-6" />
            <span className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
              Total Rutas
            </span>
          </div>
          <span className="text-4xl font-extrabold">{rutasActivas}</span>
        </Card>

        <Card className="p-6 flex flex-col gap-2 shadow-sm">
          <div className="flex items-center gap-2 text-amber-500">
            <ClockIcon weight="fill" className="size-6" />
            <span className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
              Buses en Ruta
            </span>
          </div>
          <span className="text-4xl font-extrabold">{busesEnRuta}</span>
        </Card>
      </div>

      {/* Widget Placeholder para próximos buses a salir */}
      <Card className="p-6 shadow-sm border mt-8 bg-card">
        <h3 className="font-semibold text-lg mb-4">Avisos del Sistema</h3>
        <div className="text-sm text-muted-foreground py-8 text-center bg-muted/20 rounded-lg border border-dashed">
          Todo opera con normalidad en la flota.
        </div>
      </Card>
    </div>
  );
}
