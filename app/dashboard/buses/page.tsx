import { getBuses } from "@/app/actions/buses";
import { getRutas } from "@/app/actions/rutas";
import { BusActions } from "@/components/BusActions";
import BusForm from "@/components/BusForm";
import { BusStatusSelect } from "@/components/BusStatusSelect";
import { Card } from "@/components/ui/card";

export default async function BusesPage() {
  const { data: buses } = await getBuses();
  const { data: rutas } = await getRutas();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Buses</h1>
        <p className="text-muted-foreground">
          Registra buses en tu flota, asígnalos a rutas y programa su hora de
          salida.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Formulario de Registro */}
        <div className="lg:col-span-1">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Registrar Bus</h2>
            <BusForm rutas={rutas || []} />
          </Card>
        </div>

        {/* Lista de Buses */}
        <div className="lg:col-span-2">
          <Card className="p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                  <tr>
                    <th className="px-6 py-4 font-medium">Placa</th>
                    <th className="px-6 py-4 font-medium">Modelo</th>
                    <th className="px-6 py-4 font-medium">Ruta Asignada</th>
                    <th className="px-6 py-4 font-medium">Hora de Salida</th>
                    <th className="px-6 py-4 font-medium">Estado</th>
                    <th className="px-6 py-4 font-medium text-right">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {buses && buses.length > 0 ? (
                    buses.map((bus: any) => (
                      <tr
                        key={bus.id_bus}
                        className="bg-background hover:bg-muted/30 transition-colors"
                      >
                        <td className="px-6 py-4 font-bold text-foreground tracking-wider">
                          {bus.placa_bus}
                        </td>
                        <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                          {bus.modelo_bus || "N/A"}
                        </td>
                        <td className="px-6 py-4 font-medium text-emerald-600 whitespace-nowrap">
                          {bus.ruta ? (
                            bus.ruta.nombre_ruta
                          ) : (
                            <span className="text-muted-foreground font-normal">
                              Sin ruta
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                          {bus.hora_sali
                            ? new Date(bus.hora_sali).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "No asignada"}
                        </td>
                        <td className="px-6 py-4">
                          <BusStatusSelect
                            busId={bus.id_bus}
                            currentStatus={bus.estado_bus}
                          />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <BusActions bus={bus} rutas={rutas || []} />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-8 text-center text-muted-foreground"
                      >
                        No hay buses registrados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
