"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

// Obtener todos los buses con su ruta y su última ubicación
export async function getBuses() {
  try {
    const buses = await prisma.tbl_bus.findMany({
      orderBy: { creado_bus: 'desc' },
      include: {
        ruta: true,
        ubicaciones: {
          orderBy: { time_ubca: 'desc' },
          take: 1 // Solo traemos la ubicación más reciente
        }
      }
    })

    // Simplificamos el objeto para el frontend
    const formattedBuses = buses.map((bus: any) => ({
      ...bus,
      ultimaUbicacion: bus.ubicaciones[0] || null
    }))

    return { data: formattedBuses, error: null }
  } catch (error) {
    console.error("Error al obtener los buses:", error)
    return { data: null, error: "No se pudieron obtener los buses." }
  }
}

// Obtener un bus en específico por su id para ver su historial en el mapa
export async function getBusById(id: string) {
  try {
    const bus = await prisma.tbl_bus.findUnique({
      where: { id_bus: id },
      include: {
        ruta: true,
        ubicaciones: {
          orderBy: { time_ubca: 'desc' }, // Historial completo ordenado por la más reciente
          take: 100 // Limitamos a las últimas 100 por seguridad y rendimiento
        }
      }
    })
    return { data: bus, error: null }
  } catch (error) {
    console.error(`Error al obtener el bus ${id}:`, error)
    return { data: null, error: "No se pudo obtener la información del bus." }
  }
}

export async function createBus({
  placa,
  modelo,
  rutaId,
  horaSali
}: {
  placa: string
  modelo?: string
  rutaId?: string // Opcional al principio
  horaSali?: Date // Hora programada de salida
}) {
  try {
    const busData: any = {
      placa_bus: placa,
      modelo_bus: modelo,
    };

    if (rutaId) {
      busData.ruta = { connect: { id_ruta: rutaId } };
    }

    if (horaSali) {
      busData.hora_sali = horaSali;
    }

    const bus = await prisma.tbl_bus.create({
      data: busData
    })
    revalidatePath('/')
    return { data: bus, error: null }
  } catch (error) {
    console.error("Error al registrar bus:", error)
    return { data: null, error: "Ocurrió un error al registrar el bus. Asegúrate de que la placa no esté duplicada." }
  }
}

// Esta es la Action principal que se llamaría desde el dispositivo del chofer del bus
// para enviar sus coordenadas al servidor en tiempo real.
export async function reportBusLocation({
  idBus,
  lat,
  lng,
  rumb,
  estado
}: {
  idBus: string
  lat: number
  lng: number
  rumb?: number
  estado?: "EN_RUTA" | "PARADO" | "FINALIZADO"
}) {
  try {
    // En una transacción, actualizamos el estado del bus y guardamos la nueva ubicación
    const transaction = await prisma.$transaction([
      prisma.tbl_ubca.create({
        data: {
          fk_bus: idBus,
          lat_ubca: lat,
          lng_ubca: lng,
          rumb_ubca: rumb
        }
      }),
      // Si nos envían un nuevo estado, actualizamos el registro del bus
      ...(estado ? [prisma.tbl_bus.update({
        where: { id_bus: idBus },
        data: { estado_bus: estado }
      })] : [])
    ])

    return { success: true, error: null }
  } catch (error) {
    console.error("Error al reportar ubicación:", error)
    return { success: false, error: "No se pudo actualizar la ubicación del bus." }
  }
}

export async function deleteBus(id: string) {
  try {
    await prisma.tbl_bus.delete({
      where: { id_bus: id }
    })
    revalidatePath('/')
    revalidatePath('/dashboard/buses')
    return { success: true, error: null }
  } catch (error) {
    console.error("Error al eliminar bus:", error)
    return { success: false, error: "No se pudo eliminar el bus." }
  }
}

export async function updateBus(id: string, data: { placa: string; modelo?: string; rutaId?: string; horaSali?: Date | null }) {
  try {
    const updateData: any = {
      placa_bus: data.placa,
      modelo_bus: data.modelo || null,
    }

    if (data.rutaId) {
      updateData.ruta = { connect: { id_ruta: data.rutaId } }
    } else {
      updateData.ruta = { disconnect: true }
    }

    if (data.horaSali !== undefined) {
      updateData.hora_sali = data.horaSali
    }

    const bus = await prisma.tbl_bus.update({
      where: { id_bus: id },
      data: updateData
    })
    revalidatePath('/')
    revalidatePath('/dashboard/buses')
    return { data: bus, error: null }
  } catch (error) {
    console.error("Error al actualizar bus:", error)
    return { data: null, error: "Ocurrió un error al actualizar el bus." }
  }
}

export async function updateBusStatus(id: string, estado: "EN_RUTA" | "PARADO" | "FINALIZADO") {
  try {
    const bus = await prisma.tbl_bus.update({
      where: { id_bus: id },
      data: { estado_bus: estado }
    })
    revalidatePath('/')
    revalidatePath('/dashboard/buses')
    return { data: bus, error: null }
  } catch (error) {
    console.error("Error al actualizar estado del bus:", error)
    return { data: null, error: "No se pudo actualizar el estado del bus." }
  }
}
