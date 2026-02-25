# 🚌 Next Bus App

**Next Bus App** es un sistema de monitoreo en tiempo real y gestión administrativa de flotas de buses públicos. Permite tanto a administradores como a los usuarios finales rastrear la posición, el historial y el estado de las unidades de transporte asignadas a diversas rutas en la ciudad.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![Framework](https://img.shields.io/badge/Next.js-16.1_Turbopack-black?logo=next.js)
![Database](https://img.shields.io/badge/Prisma-ORM-1B222D?logo=prisma)
![Styling](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)

---

## 🔥 Características Principales

- **Mapa Público en Tiempo Real (`/`)**: Visualiza en vivo en un mapa interactivo la ubicación de todo el transporte público que esté activo (estado `EN_RUTA`).
- **Dashboard Administrativo (`/dashboard`)**: Manejo integral de los datos del sistema usando el App Sidebar.
  - Métricas rápidas mediante conteos dinámicos en vivo.
  - **Gestión de Rutas**: Crear, ver, editar y eliminar recorridos de la ciudad.
  - **Gestión de Unidades**: Altas de buses, asignación a rutas, declaración de horarios de salida y estado (`PARADO`, `EN_RUTA`, `FINALIZADO`).
- **Edición Fluida (Shadcn Modals)**: Toda la gestión del CRUD se da dentro de la aplicación sin perder el contexto gracias a los diálogos modales nativos de Shadcn apoyados fuertemente en `@base-ui`.
- **Modo Oscuro/Claro**: Integrado con soporte de guardado local de persistencia (`next-themes`).

## 🛠️ Stack Tecnológico

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/) (Construido en Radix Primitives & Base UI)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Database ORM**: [Prisma Studio / Client](https://www.prisma.io/)
- **Database Provider**: [PostgreSQL](https://www.postgresql.org/)
- **Icons**: [@phosphor-icons/react](https://phosphoricons.com/)

---

## 🚀 Guía Rápida de Instalación

Asegúrate de tener un servidor **PostgreSQL** corriendo en tu local (o nube) y las herramientas `node` (versión 18+) y `pnpm` instaladas globalmente.

### 1. Clonar y Configurar Entorno

Clona este repositorio o navega a la carpeta y configura la base de datos copiando la plantilla del entorno:

```bash
# Copiar el archivo de entorno de ejemplo
cp .env.example .env
```

Abre `.env` en tu editor preferido y ajusta la variable `DATABASE_URL` con las credenciales de tu propio PostgreSQL.

### 2. Instalar Dependencias

Dado que el proyecto gestiona sus dependencias optimizadamente mediante **pnpm**:

```bash
pnpm install
```

### 3. Sincronizar Base de Datos (Prisma)

Crea las tablas, las relaciones y aplica todos los esquemas (`schema.prisma`) directamente en tu entorno PostgreSQL:

```bash
# Sincroniza el esquema hacia la base de datos
npx prisma db push

# (Opcional) Si quieres ver tu BD vía GUI
npx prisma studio
```

### 4. Arrancar el Servidor

Inicia el proyecto en modo desarrollo con soporte reactivo (Turbopack):

```bash
pnpm dev
```

La aplicación estará lista para usarse escuchando en [http://localhost:3000](http://localhost:3000).
Para ir directo al panel, visita [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

---

## 📂 Visión Rápida de Base de Datos

La arquitectura principal del Prisma Schema usa 3 tablas relacionales:

- **`tbl_ruta`**: Administra catálogo de recorridos `[1]`.
- **`tbl_bus`**: Administra unidades asociadas `[N]` (foráneas) a las rutas.
- **`tbl_ubca`**: Tabla especializada para el historial inmutable de movimientos (lat/lng) de capa física de los buses.
