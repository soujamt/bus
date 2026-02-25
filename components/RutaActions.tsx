"use client";

import { deleteRuta, updateRuta } from "@/app/actions/rutas";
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
  CircleNotch,
  DotsThreeIcon,
  MapPinIcon,
  NavigationArrowIcon,
  PathIcon,
  PencilIcon,
  SpinnerGapIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import { useState, useTransition } from "react";

export function RutaActions({
  ruta,
}: {
  ruta: {
    id_ruta: string;
    nombre_ruta: string;
    origen_ruta: string;
    destin_ruta: string;
  };
}) {
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  const handleDelete = () => {
    if (confirm("¿Estás seguro de que deseas eliminar esta ruta?")) {
      startTransition(async () => {
        await deleteRuta(ruta.id_ruta);
      });
    }
  };

  const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsEditing(true);
    setEditError(null);

    const formData = new FormData(e.currentTarget);
    const nombre = formData.get("nombre") as string;
    const origen = formData.get("origen") as string;
    const destino = formData.get("destino") as string;

    const result = await updateRuta(ruta.id_ruta, { nombre, origen, destino });

    if (result.error) {
      setEditError(result.error);
    } else {
      setOpen(false);
    }
    setIsEditing(false);
  };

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
          <DialogTitle>Editar Ruta</DialogTitle>
          <DialogDescription>
            Modifica la información de la ruta seleccionada.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleEdit} className="flex flex-col gap-4 mt-2">
          {editError && (
            <div className="bg-destructive/10 text-destructive text-sm px-4 py-3 rounded-lg border border-destructive/20 shadow-sm flex items-center gap-2">
              <span>{editError}</span>
            </div>
          )}
          <div className="space-y-2">
            <Label
              htmlFor="nombre"
              className="font-semibold text-foreground/80"
            >
              Nombre de la Ruta
            </Label>
            <InputGroup className="hover:border-primary/50 transition-colors">
              <InputGroupAddon>
                <PathIcon weight="duotone" className="text-muted-foreground" />
              </InputGroupAddon>
              <InputGroupInput
                id="nombre"
                name="nombre"
                defaultValue={ruta.nombre_ruta}
                required
                disabled={isEditing}
              />
            </InputGroup>
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="origen"
              className="font-semibold text-foreground/80"
            >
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
                defaultValue={ruta.origen_ruta}
                required
                disabled={isEditing}
              />
            </InputGroup>
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="destino"
              className="font-semibold text-foreground/80"
            >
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
                defaultValue={ruta.destin_ruta}
                required
                disabled={isEditing}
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
