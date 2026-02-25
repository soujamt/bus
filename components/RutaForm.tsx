"use client";

import { createRuta } from "@/app/actions/rutas";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import {
  MapPinIcon,
  NavigationArrowIcon,
  PathIcon,
  PlusIcon,
  SpinnerGapIcon,
} from "@phosphor-icons/react";
import { useState } from "react";

export default function RutaForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const nombre = formData.get("nombre") as string;
    const origen = formData.get("origen") as string;
    const destino = formData.get("destino") as string;

    const result = await createRuta({ nombre, origen, destino });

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
        <Label htmlFor="nombre" className="font-semibold text-foreground/80">
          Nombre de la Ruta
        </Label>
        <InputGroup className="hover:border-primary/50 transition-colors">
          <InputGroupAddon>
            <PathIcon weight="duotone" className="text-muted-foreground" />
          </InputGroupAddon>
          <InputGroupInput
            id="nombre"
            name="nombre"
            placeholder="Ej: Ruta 1 - Centro"
            required
            disabled={loading}
          />
        </InputGroup>
      </div>

      <div className="space-y-2">
        <Label htmlFor="origen" className="font-semibold text-foreground/80">
          Punto de Origen
        </Label>
        <InputGroup className="hover:border-primary/50 transition-colors">
          <InputGroupAddon>
            <MapPinIcon
              weight="duotone"
              className="text-muted-foreground text-emerald-500"
            />
          </InputGroupAddon>
          <InputGroupInput
            id="origen"
            name="origen"
            placeholder="Ej: Terminal Sur"
            required
            disabled={loading}
          />
        </InputGroup>
      </div>

      <div className="space-y-2">
        <Label htmlFor="destino" className="font-semibold text-foreground/80">
          Punto de Destino
        </Label>
        <InputGroup className="hover:border-primary/50 transition-colors">
          <InputGroupAddon>
            <NavigationArrowIcon
              weight="duotone"
              className="text-muted-foreground text-amber-500"
            />
          </InputGroupAddon>
          <InputGroupInput
            id="destino"
            name="destino"
            placeholder="Ej: Plaza de Armas"
            required
            disabled={loading}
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
          <PlusIcon weight="bold" className="size-5 mr-2" />
        )}
        <span className="font-semibold">
          {loading ? "Registrando ruta..." : "Crear Nueva Ruta"}
        </span>
      </Button>
    </form>
  );
}
