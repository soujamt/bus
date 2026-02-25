"use client";

import { updateBusStatus } from "@/app/actions/buses";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CircleNotch } from "@phosphor-icons/react/dist/ssr";
import { useTransition } from "react";

type EstadoBus = "EN_RUTA" | "PARADO" | "FINALIZADO";

export function BusStatusSelect({
  busId,
  currentStatus,
}: {
  busId: string;
  currentStatus: EstadoBus;
}) {
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (value: string | null) => {
    if (!value) return;
    startTransition(async () => {
      await updateBusStatus(busId, value as EstadoBus);
    });
  };

  return (
    <Select
      defaultValue={currentStatus}
      onValueChange={handleStatusChange}
      disabled={isPending}
    >
      <SelectTrigger
        className={`w-[130px] h-8 text-xs font-semibold ${
          currentStatus === "EN_RUTA"
            ? "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400 border-amber-200 dark:border-amber-500/30"
            : currentStatus === "PARADO"
              ? "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400 border-blue-200 dark:border-blue-500/30"
              : "bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400 border-gray-200 dark:border-gray-500/30"
        }`}
      >
        <div className="flex items-center gap-2">
          {isPending && <CircleNotch className="size-3 animate-spin" />}
          <SelectValue />
        </div>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="EN_RUTA">EN RUTA</SelectItem>
        <SelectItem value="PARADO">PARADO</SelectItem>
        <SelectItem value="FINALIZADO">FINALIZADO</SelectItem>
      </SelectContent>
    </Select>
  );
}
