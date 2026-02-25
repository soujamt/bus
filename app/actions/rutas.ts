"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function getRutas() {
  try {
    const rutas = await prisma.tbl_ruta.findMany({
      orderBy: { creado_ruta: 'desc' },
      include: {
        _count: {
          select: { buses: true }
        }
      }
    })
    return { data: rutas, error: null }
  } catch (error) {
    console.error("Error al obtener las rutas:", error)
    return { data: null, error: "No se pudieron obtener las rutas." }
  }
}

export async function createRuta({
  nombre,
  origen,
  destino
}: {
  nombre: string
  origen: string
  destino: string
}) {
  try {
    const ruta = await prisma.tbl_ruta.create({
      data: {
        nombre_ruta: nombre,
        origen_ruta: origen,
        destin_ruta: destino,
      }
    })

    revalidatePath('/') // Revalidamos la pagina para reflejar los cambios
    return { data: ruta, error: null }
  } catch (error) {
    console.error("Error al crear ruta:", error)
    return { data: null, error: "Ocurrió un error al crear la ruta." }
  }
}

export async function deleteRuta(id: string) {
  try {
    await prisma.tbl_ruta.delete({
      where: { id_ruta: id }
    })
    revalidatePath('/')
    revalidatePath('/dashboard/rutas')
    return { success: true, error: null }
  } catch (error) {
    console.error("Error al eliminar ruta:", error)
    return { success: false, error: "No se pudo eliminar la ruta." }
  }
}

export async function updateRuta(id: string, data: { nombre: string; origen: string; destino: string }) {
  try {
    const ruta = await prisma.tbl_ruta.update({
      where: { id_ruta: id },
      data: {
        nombre_ruta: data.nombre,
        origen_ruta: data.origen,
        destin_ruta: data.destino,
      }
    })
    revalidatePath('/')
    revalidatePath('/dashboard/rutas')
    return { data: ruta, error: null }
  } catch (error) {
    console.error("Error al actualizar ruta:", error)
    return { data: null, error: "Ocurrió un error al actualizar la ruta." }
  }
}
