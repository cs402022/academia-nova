import { pool } from "../db";
import { AppError } from "../errors";
import * as repo from "../repositories/inscripciones";

export async function inscribir(cursoId: number, estudianteId: number) {
  const db = await pool.connect();
  try {
    await db.query("BEGIN");
    const curso = await repo.bloquearCurso(db, cursoId);
    if (!curso) throw new AppError(404, "NO_ENCONTRADO", "Curso no existe");
    if (curso.iniciado) throw new AppError(409, "CURSO_INICIADO", "El curso ya inició");
    if (await repo.contarActivas(db, cursoId) >= curso.cupo_total)
      throw new AppError(409, "SIN_CUPO", "No hay cupos disponibles");
    const nueva = await repo.insertar(db, cursoId, estudianteId);
    await db.query("COMMIT");
    return nueva;
  } catch (err) {
    await db.query("ROLLBACK");
    if ((err as { code?: string }).code === "23505")
      throw new AppError(409, "YA_INSCRITO", "Ya estás inscrito en este curso");
    throw err;
  } finally {
    db.release();
  }
}

export async function cambiarEstado(id: number, estado: "confirmada" | "anulada") {
  const actualizada = await repo.cambiarEstado(id, estado);
  if (actualizada) return actualizada;
  if (!(await repo.existe(id))) throw new AppError(404, "NO_ENCONTRADO", "Inscripción no existe");
  throw new AppError(409, "TRANSICION_INVALIDA", "Cambio de estado no permitido");
}