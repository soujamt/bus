"use client";

import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
// Importamos el CSS de leaflet para que el mapa se vea correctamente
import "leaflet/dist/leaflet.css";

// Fix para los iconos por defecto de Leaflet en Next.js
const iconURL = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const iconRetinaURL =
  "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
const shadowURL =
  "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl: iconURL,
  iconRetinaUrl: iconRetinaURL,
  shadowUrl: shadowURL,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Propiedades que el componente MapView le pasará
interface MapLogicProps {
  buses: any[];
}

export default function MapLogic({ buses }: MapLogicProps) {
  // Centro por defecto: Pucallpa, Perú
  const defaultCenter: [number, number] = [-8.3791, -74.5539];

  return (
    <MapContainer
      center={defaultCenter}
      zoom={13}
      scrollWheelZoom={true}
      style={{ height: "100%", width: "100%", zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Renderizamos cada bus como un marcador en el mapa */}
      {buses.map((bus) => {
        const ubicacion = bus.ultimaUbicacion;

        // Si el bus no tiene ubicación, usamos el centro como punto inicial para que al menos sea visible
        // Una ligera variación aleatoria para que no se superpongan si hay varios nuevos
        const lat = ubicacion
          ? ubicacion.lat_ubca
          : defaultCenter[0] + (Math.random() - 0.5) * 0.01;
        const lng = ubicacion
          ? ubicacion.lng_ubca
          : defaultCenter[1] + (Math.random() - 0.5) * 0.01;
        const lastUpdated = ubicacion
          ? new Date(ubicacion.time_ubca).toLocaleTimeString()
          : "Aún sin ubicación (Punto Inicial)";

        return (
          <Marker key={bus.id_bus} position={[lat, lng]}>
            <Popup>
              <div className="flex flex-col gap-1 p-1">
                <span className="font-bold text-sm">Bus: {bus.placa_bus}</span>
                <span className="text-xs text-muted-foreground">
                  Estado:{" "}
                  <span className="text-primary font-medium">
                    {bus.estado_bus}
                  </span>
                </span>
                {bus.ruta && (
                  <span className="text-xs font-medium text-emerald-600">
                    Ruta: {bus.ruta.nombre_ruta}
                  </span>
                )}
                <span className="text-[10px] text-gray-400 mt-2">
                  Última vez: {lastUpdated}
                </span>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
