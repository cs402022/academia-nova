import { Router } from "express";
import { z } from "zod";
import { AppError } from "../errors";
import * as service from "../services/cursos";

const filtros = z.object({
  buscar: z.string().default(""),
  modalidad: z.enum(["presencial", "virtual"]).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});
const idSchema = z.coerce.number().int().positive();
export const cursosRouter = Router();

cursosRouter.get("/", async (req, res) => {
  const f = filtros.safeParse(req.query);
  if (!f.success) throw new AppError(400, "VALIDACION", "Filtros inválidos", f.error.issues);
  res.json(await service.listar(f.data.buscar, f.data.modalidad ?? null, f.data.page, f.data.limit));
});

cursosRouter.get("/:id", async (req, res) => {
  const id = idSchema.safeParse(req.params.id);
  if (!id.success) throw new AppError(400, "VALIDACION", "Id inválido", id.error.issues);
  res.json(await service.detalle(id.data));
});