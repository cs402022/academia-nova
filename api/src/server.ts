import express from "express";
import { pool } from "./db";
import { authRouter } from "./routes/auth";
import { cursosRouter } from "./routes/cursos";
import { inscripcionesRouter } from "./routes/inscripciones";
import { manejarErrores } from "./middlewares/errores";


const app = express();
app.use(express.json());

app.get("/health", async (_req, res) => {
  const result = await pool.query("SELECT COUNT(*) FROM cursos");
  res.json({ cursos: Number(result.rows[0].count) });
});

app.use("/auth", authRouter);
app.use("/cursos", cursosRouter);
app.use("/inscripciones", inscripcionesRouter);
app.use(manejarErrores);


app.listen(process.env.PORT || 3000, () => console.log("API lista"));