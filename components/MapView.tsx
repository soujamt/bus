"use client";

import { getBuses } from "@/app/actions/buses";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Cargamos el mapa dinámicamente para evitar errores de "window is not defined" en Next.js (SSR)
const MapComponent = dynamic(() => import("@/components/MapLogic"), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] w-full bg-muted flex items-center justify-center rounded-xl animate-pulse">
      Cargando mapa...
    </div>
  ),
});

export default function MapView() {
  const [buses, setBuses] = useState<any[]>([]);

  // Función para obtener los buses desde el servidor
  const fetchBusesData = async () => {
    const { data } = await getBuses();
    if (data) {
      const activeBuses = data.filter(
        (bus: any) => bus.estado_bus === "EN_RUTA",
      );
      setBuses(activeBuses);
    }
  };

  useEffect(() => {
    // Primera carga
    fetchBusesData();

    // Polling cada 5 segundos para simular el "Tiempo Real"
    // En producción a gran escala, se recomienda WebSockets o Pusher.
    const intervalId = setInterval(() => {
      fetchBusesData();
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Mapa en Vivo</h2>
          <p className="text-muted-foreground">
            Monitorea la ubicación de todos los buses activos en tiempo real.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          Actualizando en tiempo real
        </div>
      </div>

      <div className="relative h-[600px] w-full rounded-xl overflow-hidden shadow-sm border">
        <MapComponent buses={buses} />
      </div>
    </div>
  );
}
