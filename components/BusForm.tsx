"use client";

import { createBus } from "@/app/actions/buses";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BusIcon,
  ClockIcon,
  IdentificationBadgeIcon,
  MapPinLineIcon,
  SpinnerGapIcon,
  TagIcon,
} from "@phosphor-icons/react";
import { useState } from "react";

export default function BusForm({ rutas }: { rutas: any[] }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const placa = (formData.get("placa") as string).toUpperCase();
    const modelo = formData.get("modelo") as string;
    const rutaId = formData.get("rutaId") as string;
    const horaRaw = formData.get("horaSali") as string;

    // Convertir el input time local a Objeto Date para guardar
    let horaSali: Date | undefined;
    if (horaRaw) {
      const hoy = new Date();
      const [horas, minutos] = horaRaw.split(":");
      hoy.setHours(Number(horas), Number(minutos), 0, 0);
      horaSali = hoy;
    }

    const result = await createBus({
      placa,
      modelo: modelo || undefined,
      rutaId: rutaId || undefined,
      horaSali: horaSali,
    });

    if (result.error) {
      setError(result.error);
    } else {
      (e.target as HTMLFormElement).reset();
    }

    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {error && (
        <div className="bg-destructive/10 text-destructive text-sm px-4 py-3 rounded-lg border border-destructive/20 shadow-sm flex items-center gap-2">
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="placa" className="font-semibold text-foreground/80">
          Placa del Bus
        </Label>
        <InputGroup className="hover:border-primary/50 transition-colors">
          <InputGroupAddon>
            <IdentificationBadgeIcon
              weight="duotone"
              className="text-muted-foreground text-blue-500"
            />
          </InputGroupAddon>
          <InputGroupInput
            id="placa"
            name="placa"
            placeholder="AAA-123"
            required
            disabled={loading}
            className="uppercase placeholder:normal-case font-mono tracking-wider"
          />
        </InputGroup>
      </div>

      <div className="space-y-2">
        <Label htmlFor="modelo" className="font-semibold text-foreground/80">
          Modelo o Marca{" "}
          <span className="text-muted-foreground font-normal text-xs">
            (Opcional)
          </span>
        </Label>
        <InputGroup className="hover:border-primary/50 transition-colors">
          <InputGroupAddon>
            <TagIcon weight="duotone" className="text-muted-foreground" />
          </InputGroupAddon>
          <InputGroupInput
            id="modelo"
            name="modelo"
            placeholder="Ej: Mercedes Benz / Volvo"
            disabled={loading}
          />
        </InputGroup>
      </div>

      <div className="space-y-2">
        <Label htmlFor="rutaId" className="font-semibold text-foreground/80">
          Ruta Asignada{" "}
          <span className="text-muted-foreground font-normal text-xs">
            (Opcional)
          </span>
        </Label>
        <div className="relative group w-full">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
            <MapPinLineIcon
              weight="duotone"
              className="size-4 text-emerald-500"
            />
          </div>
          <Select name="rutaId" disabled={loading}>
            <SelectTrigger className="w-full pl-9 hover:border-primary/50 transition-colors">
              <SelectValue placeholder="-- Seleccionar ruta --" />
            </SelectTrigger>
            <SelectContent>
              {rutas.map((ruta) => (
                <SelectItem key={ruta.id_ruta} value={ruta.id_ruta}>
                  {ruta.nombre_ruta}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="horaSali" className="font-semibold text-foreground/80">
          Hora de Salida{" "}
          <span className="text-muted-foreground font-normal text-xs">
            (Opcional)
          </span>
        </Label>
        <InputGroup className="hover:border-primary/50 transition-colors">
          <InputGroupAddon>
            <ClockIcon weight="duotone" className="text-amber-500" />
          </InputGroupAddon>
          <InputGroupInput
            type="time"
            id="horaSali"
            name="horaSali"
            disabled={loading}
            className="w-full"
          />
        </InputGroup>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full mt-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all active:scale-[0.98]"
      >
        {loading ? (
          <SpinnerGapIcon className="size-5 animate-spin mr-2" />
        ) : (
          <BusIcon weight="bold" className="size-5 mr-2" />
        )}
        <span className="font-semibold">
          {loading ? "Guardando datos..." : "Registrar Bus en la Flota"}
        </span>
      </Button>
    </form>
  );
}
