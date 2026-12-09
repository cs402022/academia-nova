-- Academia Nova: datos de prueba
-- Contraseña de todos los usuarios: Nova2026!
-- Los hashes son bcrypt ($2a$, costo 10); se pueden verificar con bcrypt o bcryptjs.

INSERT INTO usuarios (nombre, email, password_hash, rol) VALUES
  ('Carla Mendoza', 'coordinador@nova.edu', crypt('Nova2026!', gen_salt('bf', 10)), 'coordinador'),
  ('Ana Torres',    'ana.torres@nova.edu',  crypt('Nova2026!', gen_salt('bf', 10)), 'estudiante'),
  ('Luis Vera',     'luis.vera@nova.edu',   crypt('Nova2026!', gen_salt('bf', 10)), 'estudiante'),
  ('María Paz',     'maria.paz@nova.edu',   crypt('Nova2026!', gen_salt('bf', 10)), 'estudiante');

INSERT INTO cursos (nombre, descripcion, modalidad, fecha_inicio, cupo_total, precio) VALUES
  ('Excel avanzado para empresas',
   'Tablas dinámicas, fórmulas avanzadas y tableros de control.',
   'virtual', '2027-01-18', 25, 45.00),
  ('Introducción a la programación con JavaScript',
   'Lógica de programación, funciones y manejo del DOM desde cero.',
   'presencial', '2027-01-25', 2, 60.00),
  ('Diseño gráfico con Canva',
   'Piezas para redes sociales, presentaciones y material impreso.',
   'virtual', '2027-02-01', 1, 30.00),
  ('Inglés técnico A2',
   'Vocabulario y lectura de documentación técnica en inglés.',
   'presencial', '2027-02-08', 15, 80.00),
  ('Marketing digital para emprendedores',
   'Estrategia de contenidos, anuncios pagados y métricas básicas.',
   'virtual', '2027-02-15', 30, 50.00),
  ('Atención al cliente de excelencia',
   'Comunicación efectiva, manejo de quejas y servicio postventa.',
   'presencial', '2026-11-10', 20, 35.00);

-- Inscripciones iniciales (usuarios: 2 = Ana, 3 = Luis, 4 = María)
INSERT INTO inscripciones (curso_id, estudiante_id, estado) VALUES
  (1, 2, 'confirmada'),
  (1, 3, 'pendiente_pago'),
  (2, 2, 'pendiente_pago'),
  (3, 3, 'confirmada'),
  (4, 4, 'anulada'),
  (6, 4, 'confirmada');
