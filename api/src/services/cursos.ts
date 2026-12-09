import { AppError } from "../errors";
import * as repo from "../repositories/cursos";

export const listar = repo.listar;
export const crear = repo.crear;

export async function detalle(id: number) {
  const curso = await repo.buscarPorId(id);
  if (!curso) throw new AppError(404, "NO_ENCONTRADO", "Curso no existe");
  return curso;
}