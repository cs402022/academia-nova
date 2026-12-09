# Academia Nova: archivos base de la prueba técnica

Estos archivos son el punto de partida de la prueba. Crea tu propio repositorio con este contenido
y desarrolla ahí tu solución. El enunciado completo está en el documento que recibiste por correo.

## Qué incluye

```
academia-nova-base/
├── docker-compose.yml      PostgreSQL listo; agrega aquí tu API y tu frontend
├── .env.example            Variables de la base de datos
├── db/init/
│   ├── 01-schema.sql       Tablas: usuarios, cursos, inscripciones
│   └── 02-seed.sql         Datos de prueba
├── api/                    Tu API REST (Node.js + TypeScript)
└── frontend/               Tu frontend (React o Next.js + TypeScript)
```

## Levantar la base de datos

Requisitos: Docker y Docker Compose.

```bash
cp .env.example .env
docker compose up -d db
```

La primera vez, PostgreSQL crea las tablas y carga los datos de prueba automáticamente.

| Dato | Valor |
| --- | --- |
| Host | `localhost` (o `db` desde otro contenedor del compose) |
| Puerto | `5432` |
| Base de datos | `academia_nova` |
| Usuario | `nova` |
| Contraseña | `nova_dev_2026` |

Cadena de conexión:

```
postgresql://nova:nova_dev_2026@localhost:5432/academia_nova
```

Para volver a los datos iniciales (borra todo lo que hayas creado):

```bash
docker compose down -v
docker compose up -d db
```

## Usuarios de prueba

Contraseña de todos: **`Nova2026!`**

| Nombre | Email | Rol |
| --- | --- | --- |
| Carla Mendoza | `coordinador@nova.edu` | coordinador |
| Ana Torres | `ana.torres@nova.edu` | estudiante |
| Luis Vera | `luis.vera@nova.edu` | estudiante |
| María Paz | `maria.paz@nova.edu` | estudiante |

Las contraseñas están guardadas con **bcrypt** en `usuarios.password_hash`.
Para validarlas puedes usar `bcrypt` o `bcryptjs` (por ejemplo `bcrypt.compare(password, hash)`).

## Datos iniciales de cursos

| ID | Curso | Modalidad | Inicio | Cupo total | Inscripciones activas |
| --- | --- | --- | --- | --- | --- |
| 1 | Excel avanzado para empresas | virtual | 2027-01-18 | 25 | 2 |
| 2 | Introducción a la programación con JavaScript | presencial | 2027-01-25 | 2 | 1 |
| 3 | Diseño gráfico con Canva | virtual | 2027-02-01 | 1 | 1 |
| 4 | Inglés técnico A2 | presencial | 2027-02-08 | 15 | 0 (tiene 1 anulada) |
| 5 | Marketing digital para emprendedores | virtual | 2027-02-15 | 30 | 0 |
| 6 | Atención al cliente de excelencia | presencial | 2026-11-10 | 20 | 1 |

Las tablas usan nombres en `snake_case` (`cupo_total`, `fecha_inicio`, `curso_id`…).
En las respuestas de la API puedes exponerlos en `camelCase`, como indica el enunciado.

## Al terminar

Reemplaza o amplía este README con:

1. Cómo ejecutar tu solución completa (`docker compose up`).
2. Decisiones técnicas que tomaste.
3. Lo que quedó pendiente y cómo lo resolverías.
