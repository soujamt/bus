import { getRutas } from "@/app/actions/rutas";
import { RutaActions } from "@/components/RutaActions";
import RutaForm from "@/components/RutaForm";
import { Card } from "@/components/ui/card";

export default async function RutasPage() {
  const { data: rutas } = await getRutas();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Rutas</h1>
        <p className="text-muted-foreground">
          Crea, visualiza y elimina las rutas de tu ciudad.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Formulario de Creación */}
        <div className="lg:col-span-1">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Nueva Ruta</h2>
            <RutaForm />
          </Card>
        </div>

        {/* Lista de Rutas */}
        <div className="lg:col-span-2">
          <Card className="p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                  <tr>
                    <th className="px-6 py-4 font-medium">Nombre de la Ruta</th>
                    <th className="px-6 py-4 font-medium">Origen</th>
                    <th className="px-6 py-4 font-medium">Destino</th>
                    <th className="px-6 py-4 font-medium text-center">
                      Buses Asignados
                    </th>
                    <th className="px-6 py-4 font-medium text-right">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {rutas && rutas.length > 0 ? (
                    rutas.map((ruta: any) => (
                      <tr
                        key={ruta.id_ruta}
                        className="bg-background hover:bg-muted/30 transition-colors"
                      >
                        <td className="px-6 py-4 font-medium text-foreground">
                          {ruta.nombre_ruta}
                        </td>
                        <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                          {ruta.origen_ruta}
                        </td>
                        <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                          {ruta.destin_ruta}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="inline-flex items-center justify-center bg-primary/10 text-primary rounded-full px-2.5 py-0.5 text-xs font-semibold">
                            {ruta._count.buses}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <RutaActions ruta={ruta} />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-6 py-8 text-center text-muted-foreground"
                      >
                        No hay rutas creadas.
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
