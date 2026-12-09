 # Academia Nova

## Ejecucion
```
docker compose up --build
```
Frontend: http://localhost:5173 · API: http://localhost:3000
Usuarios de prueba (clave Nova2026!): coordinador@nova.edu, ana.torres@nova.edu

Pruebas (Node 24, con la base encendida y api/.env creado): `cd api`, `npm ci`, `npm test`

## Decisiones tecnicas
- API por capas: rutas, servicios y repositorios con SQL (pg).
- Cupos calculados; transaccion con SELECT ... FOR UPDATE para el ultimo cupo.
- indice unico parcial contra inscripciones activas duplicadas.
- No se permite inscribirse en cursos ya iniciados (409).
- JWT de 2 horas. El secreto por defecto de Docker es solo para desarrollo.
- Si la base ya existia, ejecutar `docker compose down -v` para aplicar los scripts.

## Pendiente y como lo resolver
- Prueba de concurrencia: dos peticiones con Promise.all.
- Controladores separados de las rutas.
- Diseño visual del frontend.
- Limite de intentos de login.