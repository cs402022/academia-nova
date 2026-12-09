import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

type Curso = { id: number; nombre: string };
type Inscrito = { id: number; estudiante: string; estado: string };

export default function Panel() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [cursoId, setCursoId] = useState("");
  const [estado, setEstado] = useState("");
  const [lista, setLista] = useState<Inscrito[] | null>(null);
  const [error, setError] = useState("");

  const fallo = (e: Error) => setError(e.message);

  // Carga los cursos al abrir
  useEffect(() => {
    api<{ data: Curso[] }>("/cursos?limit=50").then(r => setCursos(r.data)).catch(fallo);
  }, []);

  // Carga los inscritos del curso elegido
  const cargar = useCallback(async () => {
    if (!cursoId) return;
    const filtro = estado ? `?estado=${estado}` : "";
    await api<Inscrito[]>(`/cursos/${cursoId}/inscripciones${filtro}`).then(setLista).catch(fallo);
  }, [cursoId, estado]);

  useEffect(() => { setLista(null); setError(""); cargar(); }, [cargar]);

  async function cambiar(id: number, nuevo: "confirmada" | "anulada") {
    setError("");
    await api(`/inscripciones/${id}/estado`, "PATCH", { estado: nuevo }).catch(fallo);
    await cargar(); // refresca sin recargar la página
  }

  return (
    <section>
      <h2>Panel del coordinador</h2>
      <select value={cursoId} onChange={e => setCursoId(e.target.value)}>
        <option value="">Elige un curso</option>
        {cursos.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
      </select>
      <select value={estado} onChange={e => setEstado(e.target.value)}>
        <option value="">Todos</option>
        <option value="pendiente_pago">Pendiente de pago</option>
        <option value="confirmada">Confirmada</option>
        <option value="anulada">Anulada</option>
      </select>

      {error && <p>{error}</p>}
      {cursoId && !lista && !error && <p>Cargando...</p>}
      {lista?.length === 0 && <p>No hay inscritos</p>}

      <ul>
        {lista?.map(i => (
          <li key={i.id}>
            {i.estudiante}: {i.estado}
            {i.estado === "pendiente_pago" && <button onClick={() => cambiar(i.id, "confirmada")}>Confirmar</button>}
            {i.estado !== "anulada" && <button onClick={() => cambiar(i.id, "anulada")}>Anular</button>}
          </li>
        ))}
      </ul>
    </section>
  );
}