import { Router } from "express";
import { z } from "zod";
import { AppError } from "../errors";
import * as service from "../services/cursos";
import { requiereRol } from "../middlewares/auth";
import { listarPorCurso } from "../repositories/inscripciones";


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

const nuevo = z.object({
  nombre: z.string().trim().min(1).max(160), descripcion: z.string().default(""),
  modalidad: z.enum(["presencial", "virtual"]), fechaInicio: z.iso.date(),
  cupoTotal: z.number().int().positive(), precio: z.number().min(0).max(99999999),
});

cursosRouter.post("/", requiereRol("coordinador"), async (req, res) => {
  const d = nuevo.safeParse(req.body);
  if (!d.success) throw new AppError(400, "VALIDACION", "Datos inválidos", d.error.issues);
  res.status(201).json(await service.crear(d.data));
});

cursosRouter.get("/:id/inscripciones", requiereRol("coordinador"), async (req, res) => {
  const id = idSchema.safeParse(req.params.id);
  const estado = z.enum(["pendiente_pago", "confirmada", "anulada"]).optional().safeParse(req.query.estado);
  if (!id.success || !estado.success) throw new AppError(400, "VALIDACION", "Parámetros inválidos");
  await service.detalle(id.data);
  res.json(await listarPorCurso(id.data, estado.data ?? null));
});