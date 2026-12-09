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

export async function listarPorCurso(cursoId: number, estado: string | null) {
  const r = await pool.query(
    `SELECT i.id, u.nombre AS estudiante, u.email, i.estado
     FROM inscripciones i JOIN usuarios u ON u.id = i.estudiante_id
     WHERE i.curso_id = $1 AND ($2::text IS NULL OR i.estado = $2) ORDER BY i.id`, [cursoId, estado]);
  return r.rows;
}

//  actualiza si la transición es válida (RN-03)
export async function cambiarEstado(id: number, estado: "confirmada" | "anulada") {
  const desde = estado === "confirmada" ? ["pendiente_pago"] : ["pendiente_pago", "confirmada"];
  const r = await pool.query(
    `UPDATE inscripciones SET estado = $2, actualizada_en = now()
     WHERE id = $1 AND estado = ANY($3) RETURNING id, estado`, [id, estado, desde]);
  return r.rows[0];
}

export async function existe(id: number) {
  const r = await pool.query("SELECT 1 FROM inscripciones WHERE id = $1", [id]);
  return r.rows.length > 0;
}