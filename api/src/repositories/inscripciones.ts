import { PoolClient } from "pg";
import { pool } from "../db";

// FOR UPDATE: bloquea el curso hasta terminar la transacción
export async function bloquearCurso(db: PoolClient, cursoId: number) {
  const r = await db.query(
    "SELECT cupo_total, fecha_inicio <= CURRENT_DATE AS iniciado FROM cursos WHERE id = $1 FOR UPDATE", [cursoId]);
  return r.rows[0];
}

export async function contarActivas(db: PoolClient, cursoId: number): Promise<number> {
  const r = await db.query(
    "SELECT COUNT(*)::int AS n FROM inscripciones WHERE curso_id = $1 AND estado <> 'anulada'", [cursoId]);
  return r.rows[0].n;
}

export async function insertar(db: PoolClient, cursoId: number, estudianteId: number) {
  const r = await db.query(
    `INSERT INTO inscripciones (curso_id, estudiante_id) VALUES ($1, $2)
     RETURNING id, curso_id AS "cursoId", estado`, [cursoId, estudianteId]);
  return r.rows[0];
}

export async function listarPorEstudiante(estudianteId: number) {
  const r = await pool.query(
    `SELECT i.id, i.curso_id AS "cursoId", c.nombre AS curso, i.estado
     FROM inscripciones i JOIN cursos c ON c.id = i.curso_id
     WHERE i.estudiante_id = $1 ORDER BY i.id`, [estudianteId]);
  return r.rows;
}