import request from "supertest";
import { afterAll, beforeAll, expect, test } from "vitest";
import app from "../src/app";
import { pool } from "../src/db";

let cursoId: number;
let inscripcionId: number;

const token = async (email: string) =>
  (await request(app).post("/auth/login").send({ email, password: "Nova2026!" })).body.token as string;

const inscribir = async (email: string) =>
  request(app).post("/inscripciones").auth(await token(email), { type: "bearer" }).send({ cursoId });

beforeAll(async () => {
  const r = await pool.query(`INSERT INTO cursos (nombre, modalidad, fecha_inicio, cupo_total, precio)
    VALUES ('Curso de prueba', 'virtual', CURRENT_DATE + 30, 1, 10) RETURNING id`);
  cursoId = r.rows[0].id;
});

afterAll(async () => {
  await pool.query("DELETE FROM inscripciones WHERE curso_id = $1", [cursoId]);
  await pool.query("DELETE FROM cursos WHERE id = $1", [cursoId]);
  await pool.end();
});

test("inscripción exitosa", async () => {
  const res = await inscribir("ana.torres@nova.edu");
  expect(res.status).toBe(201);
  inscripcionId = res.body.id;
});

test("curso sin cupo", async () => {
  const res = await inscribir("luis.vera@nova.edu");
  expect(res.status).toBe(409);
  expect(res.body.error.code).toBe("SIN_CUPO");
});

test("transición de estado inválida", async () => {
  const coord = await token("coordinador@nova.edu");
  const cambiar = (estado: string) => request(app)
    .patch(`/inscripciones/${inscripcionId}/estado`).auth(coord, { type: "bearer" }).send({ estado });
  await cambiar("anulada");
  const res = await cambiar("confirmada");
  expect(res.status).toBe(409);
  expect(res.body.error.code).toBe("TRANSICION_INVALIDA");
});