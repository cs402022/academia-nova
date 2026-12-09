import { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../errors";

export const requiereRol = (rol: "estudiante" | "coordinador"): RequestHandler => (req, res, next) => {
  let user: { id: number; rol: string };
  try {
    const token = req.headers.authorization?.replace("Bearer ", "") ?? "";
    user = jwt.verify(token, process.env.JWT_SECRET!) as typeof user;
  } catch {
    throw new AppError(401, "NO_AUTENTICADO", "Inicia sesión");
  }
  if (user.rol !== rol) throw new AppError(403, "SIN_PERMISO", "No tienes permiso");
  res.locals.user = user;
  next();
};