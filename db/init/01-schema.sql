-- Academia Nova: esquema inicial
-- Se ejecuta automáticamente la primera vez que se crea el contenedor de la base de datos.
-- Puedes agregar columnas, índices o tablas desde tu propia API (migraciones) si lo justificas.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE usuarios (
  id            SERIAL PRIMARY KEY,
  nombre        VARCHAR(120) NOT NULL,
  email         VARCHAR(160) NOT NULL UNIQUE,
  password_hash TEXT         NOT NULL,              -- bcrypt
  rol           VARCHAR(20)  NOT NULL CHECK (rol IN ('estudiante', 'coordinador')),
  creado_en     TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE cursos (
  id            SERIAL PRIMARY KEY,
  nombre        VARCHAR(160)  NOT NULL,
  descripcion   TEXT          NOT NULL DEFAULT '',
  modalidad     VARCHAR(20)   NOT NULL CHECK (modalidad IN ('presencial', 'virtual')),
  fecha_inicio  DATE          NOT NULL,
  cupo_total    INTEGER       NOT NULL CHECK (cupo_total > 0),
  precio        NUMERIC(10,2) NOT NULL CHECK (precio >= 0),
  creado_en     TIMESTAMPTZ   NOT NULL DEFAULT now()
);

CREATE TABLE inscripciones (
  id             SERIAL PRIMARY KEY,
  curso_id       INTEGER     NOT NULL REFERENCES cursos(id),
  estudiante_id  INTEGER     NOT NULL REFERENCES usuarios(id),
  estado         VARCHAR(20) NOT NULL DEFAULT 'pendiente_pago'
                 CHECK (estado IN ('pendiente_pago', 'confirmada', 'anulada')),
  creada_en      TIMESTAMPTZ NOT NULL DEFAULT now(),
  actualizada_en TIMESTAMPTZ NOT NULL DEFAULT now()
);
