# AGORA — Sistema de Gestión Económica Educativa

Sistema ERP completo para instituciones educativas. Gestiona matrícula, pagos, egresos, caja, bancos, planilla, contabilidad y reportes con una interfaz profesional y datos en tiempo real.

## Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | Next.js 14 (App Router) + React 18 |
| Estilo | Tailwind CSS + shadcn/ui |
| Backend | Next.js API Routes (serverless) |
| ORM | Prisma 5 |
| Base de datos | PostgreSQL 15+ |
| Autenticación | NextAuth.js v4 |
| Reportes PDF | @react-pdf/renderer v4 |
| Reportes Excel | ExcelJS v4 |
| Gráficos | Recharts |
| Tablas | @tanstack/react-table v8 |
| Validaciones | Zod |
| Lenguaje | TypeScript 5 |

## Módulos implementados

| # | Módulo | Ruta |
|---|--------|------|
| 1 | Configuración institucional | `/settings` |
| 2 | Autenticación y usuarios | `/settings/users` |
| 3 | Años académicos y estructura | `/settings/academic` |
| 4 | Alumnos y apoderados | `/students` |
| 5 | Matrícula, cargos y pensiones | `/enrollments` |
| 6 | Pagos, caja y bancos | `/payments`, `/cash`, `/banks` |
| 7 | Egresos | `/expenses` |
| 8 | Trabajadores y asistencia | `/workers`, `/attendance` |
| 9 | Planilla | `/payroll` |
| 10 | Dashboard ejecutivo | `/` |
| 11 | Reportes PDF/Excel | `/reports` |
| 12 | Contabilidad formal | `/accounting` |

## Requisitos

- Node.js 18.17+
- PostgreSQL 15+
- npm 9+

## Instalación rápida

```bash
# 1. Clonar
git clone <repo-url>
cd agora

# 2. Instalar dependencias
npm install

# 3. Configurar entorno
cp .env.example .env
# Editar .env con tus credenciales

# 4. Base de datos
npx prisma migrate deploy
npx prisma db seed

# 5. Ejecutar
npm run dev
```

Acceder en: http://localhost:3000

Credenciales iniciales: `admin@agora.edu.pe` / `admin123`

## Variables de entorno

Ver [.env.example](.env.example) para la lista completa.

```env
DATABASE_URL="postgresql://user:password@localhost:5432/agora"
NEXTAUTH_SECRET="tu-secreto-seguro-aqui"
NEXTAUTH_URL="http://localhost:3000"
```

## Comandos útiles

```bash
npm run dev           # Servidor de desarrollo
npm run build         # Build de producción
npm run start         # Servidor de producción
npx prisma studio     # GUI de base de datos
npx prisma migrate dev --name "nombre"  # Nueva migración
```

## Estructura del proyecto

```
src/
├── app/                    # Rutas Next.js (pages + API)
│   ├── (dashboard)/        # Páginas protegidas
│   ├── api/v1/             # Endpoints REST
│   └── (auth)/             # Páginas de autenticación
├── components/             # Componentes React reutilizables
│   ├── ui/                 # shadcn/ui base
│   ├── dashboard/          # Componentes del dashboard
│   └── reports/            # Templates de reportes PDF
├── modules/                # Lógica de negocio por módulo
│   ├── students/
│   ├── payments/
│   ├── payroll/
│   ├── reports/
│   ├── accounting/
│   └── dashboard/
├── lib/                    # Utilidades y configuración
├── permissions/            # Sistema RBAC
└── services/               # Servicios transversales (audit)
```

## Documentación

- [Instalación detallada](docs/installation/INSTALLATION.md)
- [Base de datos](docs/database/DATABASE.md)
- [API Reference](docs/api/API.md)
- [Seguridad](docs/security/SECURITY.md)
- [Despliegue](docs/deployment/DEPLOYMENT.md)
- [Backups](docs/backups/BACKUPS.md)
- [Planilla](docs/payroll/PAYROLL.md)
- [Contabilidad](docs/accounting/ACCOUNTING.md)
- [Guía de desarrolladores](docs/dev-guides/)
- [Changelog](docs/changelog/CHANGELOG.md)

## Licencia

Uso institucional. Todos los derechos reservados.
