import { pool } from "../db";

export async function buscarPorEmail(email: string) {
  const r = await pool.query("SELECT * FROM usuarios WHERE email = $1", [email]);
  return r.rows[0];
}