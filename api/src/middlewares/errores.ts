import { ErrorRequestHandler } from "express";
import { AppError } from "../errors";

export const manejarErrores: ErrorRequestHandler = (err, _req, res, _next) => {
  const e = err instanceof AppError ? err : new AppError(500, "ERROR_INTERNO", "Error interno");
  if (e.status === 500) console.error(err);
  res.status(e.status).json({ error: { code: e.code, message: e.message, details: e.details } });
};