import { Router } from "express";
import { z } from "zod";
import { AppError } from "../errors";
import { login } from "../services/auth";

const schema = z.object({ email: z.email(), password: z.string().min(1) });
export const authRouter = Router();

authRouter.post("/login", async (req, res) => {
  const datos = schema.safeParse(req.body);
  if (!datos.success) throw new AppError(400, "VALIDACION", "Datos inválidos", datos.error.issues);
  res.json(await login(datos.data.email, datos.data.password));
});