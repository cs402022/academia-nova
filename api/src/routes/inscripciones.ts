import { Router } from "express";
import { z } from "zod";
import { AppError } from "../errors";
import { requiereRol } from "../middlewares/auth";
import { listarPorEstudiante } from "../repositories/inscripciones";
import { inscribir } from "../services/inscripciones";

const schema = z.object({ cursoId: z.number().int().positive() });
export const inscripcionesRouter = Router();

inscripcionesRouter.post("/", requiereRol("estudiante"), async (req, res) => {
  const d = schema.safeParse(req.body);
  if (!d.success) throw new AppError(400, "VALIDACION", "Datos inválidos", d.error.issues);
  res.status(201).json(await inscribir(d.data.cursoId, res.locals.user.id));
});

inscripcionesRouter.get("/mias", requiereRol("estudiante"), async (_req, res) => {
  res.json(await listarPorEstudiante(res.locals.user.id));
});