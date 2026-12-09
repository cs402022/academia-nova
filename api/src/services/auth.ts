import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppError } from "../errors";
import { buscarPorEmail } from "../repositories/usuarios";

export async function login(email: string, password: string) {
  const u = await buscarPorEmail(email);
  if (!u || !(await bcrypt.compare(password, u.password_hash))) {
    throw new AppError(401, "CREDENCIALES_INVALIDAS", "Email o contraseña incorrectos");
  }
  const token = jwt.sign({ id: u.id, rol: u.rol }, process.env.JWT_SECRET!, { expiresIn: "2h" });
  return { token, usuario: { id: u.id, nombre: u.nombre, rol: u.rol } };
}