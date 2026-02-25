"use client";

import { deleteBus, updateBus } from "@/app/actions/buses";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  CircleNotch,
  ClockIcon,
  DotsThreeIcon,
  IdentificationBadgeIcon,
  MapPinLineIcon,
  PencilIcon,
  SpinnerGapIcon,
  TagIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import { useState, useTransition } from "react";

export function BusActions({
  bus,
  rutas,
}: {
  bus: {
    id_bus: string;
    placa_bus: string;
    modelo_bus?: string | null;
    fk_ruta?: string | null;
    hora_sali?: Date | string | null;
  };
  rutas: any[];
}) {
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  const handleDelete = () => {
    if (confirm("¿Estás seguro de que deseas eliminar este bus?")) {
      startTransition(async () => {
        await deleteBus(bus.id_bus);
      });
    }
  };

  const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsEditing(true);
    setEditError(null);

    const formData = new FormData(e.currentTarget);
    const placa = (formData.get("placa") as string).toUpperCase();
    const modelo = formData.get("modelo") as string;
    const rutaId = formData.get("rutaId") as string;
    const horaRaw = formData.get("horaSali") as string;

    // Convertir el input time local a Objeto Date para guardar
    let horaSali: Date | null = null;
    if (horaRaw) {
      const hoy = new Date();
      const [horas, minutos] = horaRaw.split(":");
      hoy.setHours(Number(horas), Number(minutos), 0, 0);
      horaSali = hoy;
    }

    const result = await updateBus(bus.id_bus, {
      placa,
      modelo: modelo || undefined,
      rutaId: rutaId && rutaId !== "none" ? rutaId : undefined,
      horaSali: horaSali,
    });

    if (result.error) {
      setEditError(result.error);
    } else {
      setOpen(false);
    }
    setIsEditing(false);
  };

  let defaultTimeStr = "";
  if (bus.hora_sali) {
    const d = new Date(bus.hora_sali);
    const hrs = String(d.getHours()).padStart(2, "0");
    const mins = String(d.getMinutes()).padStart(2, "0");
    defaultTimeStr = `${hrs}:${mins}`;
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DropdownMenu>
        <DropdownMenuTrigger className="outline-none focus:outline-none focus-visible:outline-none">
          <div
            className={`h-8 w-8 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 cursor-pointer ${
              isPending ? "opacity-50 pointer-events-none" : ""
            }`}
          >
            {isPending ? (
              <CircleNotch className="size-4 animate-spin" />
            ) : (
              <DotsThreeIcon weight="bold" className="size-4" />
            )}
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
            <DialogTrigger className="w-full text-left">
              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                <PencilIcon className="mr-2 size-4" /> Editar
              </DropdownMenuItem>
            </DialogTrigger>
            <DropdownMenuItem
              onClick={handleDelete}
              className="text-destructive focus:bg-destructive focus:text-destructive-foreground"
            >
              <TrashIcon className="mr-2 size-4" /> Eliminar
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar Bus</DialogTitle>
          <DialogDescription>
            Modifica la información de la unidad seleccionada.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleEdit} className="flex flex-col gap-4 mt-2">
          {editError && (
            <div className="bg-destructive/10 text-destructive text-sm px-4 py-3 rounded-lg border border-destructive/20 shadow-sm flex items-center gap-2">
              <span>{editError}</span>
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
                defaultValue={bus.placa_bus}
                required
                disabled={isEditing}
                className="uppercase placeholder:normal-case font-mono tracking-wider"
              />
            </InputGroup>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="modelo"
              className="font-semibold text-foreground/80"
            >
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
                defaultValue={bus.modelo_bus || ""}
                disabled={isEditing}
              />
            </InputGroup>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="rutaId"
              className="font-semibold text-foreground/80"
            >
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
              <Select
                name="rutaId"
                defaultValue={bus.fk_ruta || "none"}
                disabled={isEditing}
              >
                <SelectTrigger className="w-full pl-9 hover:border-primary/50 transition-colors">
                  <SelectValue placeholder="-- Seleccionar ruta --" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">-- Sin ruta --</SelectItem>
                  {rutas.map((r) => (
                    <SelectItem key={r.id_ruta} value={r.id_ruta}>
                      {r.nombre_ruta}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="horaSali"
              className="font-semibold text-foreground/80"
            >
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
                defaultValue={defaultTimeStr}
                disabled={isEditing}
                className="w-full"
              />
            </InputGroup>
          </div>

          <DialogFooter className="mt-4">
            <Button
              type="submit"
              disabled={isEditing}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all active:scale-[0.98]"
            >
              {isEditing ? (
                <SpinnerGapIcon className="size-5 animate-spin mr-2" />
              ) : (
                <PencilIcon weight="bold" className="size-5 mr-2" />
              )}
              <span className="font-semibold">
                {isEditing ? "Guardando..." : "Guardar Cambios"}
              </span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
