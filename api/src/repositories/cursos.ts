import { pool } from "../db";

const SELECT = `SELECT c.id, c.nombre, c.descripcion, c.modalidad,
  c.fecha_inicio::text AS "fechaInicio", c.cupo_total AS "cupoTotal", c.precio::float,
  c.cupo_total - (SELECT COUNT(*)::int FROM inscripciones i
    WHERE i.curso_id = c.id AND i.estado <> 'anulada') AS "cuposDisponibles"
  FROM cursos c`;

export async function listar(buscar: string, modalidad: string | null, page: number, limit: number) {
  const where = `WHERE c.nombre ILIKE $1 AND ($2::text IS NULL OR c.modalidad = $2)`;
  const params = [`%${buscar}%`, modalidad];
  const data = await pool.query(`${SELECT} ${where} ORDER BY c.id LIMIT $3 OFFSET $4`,
    [...params, limit, (page - 1) * limit]);
  const total = await pool.query(`SELECT COUNT(*)::int AS n FROM cursos c ${where}`, params);
  return { data: data.rows, page, limit, total: total.rows[0].n };
}

export async function buscarPorId(id: number) {
  const r = await pool.query(`${SELECT} WHERE c.id = $1`, [id]);
  return r.rows[0];
}

export async function crear(c: { nombre: string; descripcion: string; modalidad: string; fechaInicio: string; cupoTotal: number; precio: number }) {
  const r = await pool.query(
    `INSERT INTO cursos (nombre, descripcion, modalidad, fecha_inicio, cupo_total, precio)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING id`,
    [c.nombre, c.descripcion, c.modalidad, c.fechaInicio, c.cupoTotal, c.precio]);
  return buscarPorId(r.rows[0].id);
}