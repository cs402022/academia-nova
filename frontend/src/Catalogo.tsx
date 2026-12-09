import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

type Curso = { id: number; nombre: string; modalidad: string; cuposDisponibles: number };
type Pagina = { data: Curso[]; total: number; limit: number };

export default function Catalogo() {
  const [buscar, setBuscar] = useState("");
  const [modalidad, setModalidad] = useState("");
  const [page, setPage] = useState(1);
  const [pagina, setPagina] = useState<Pagina | null>(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  // Pide los cursos a la API
  const cargar = useCallback(async () => {
    const q = new URLSearchParams({ buscar, page: String(page), limit: "4" });
    if (modalidad) q.set("modalidad", modalidad);
    try {
      setPagina(await api<Pagina>(`/cursos?${q}`));
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }, [buscar, modalidad, page]);

  // Vuelve a cargar cuando cambian los filtros o la página
  useEffect(() => { cargar(); }, [cargar]);

  async function inscribirme(c: Curso) {
    if (!confirm(`¿Inscribirte en ${c.nombre}?`)) return;
    try {
      await api("/inscripciones", "POST", { cursoId: c.id });
      setMensaje("Inscripción registrada, pendiente de pago");
    } catch (e) {
      setMensaje((e as Error).message);
    }
    cargar(); // actualiza los cupos, haya éxito o error
  }

  return (
    <section>
      <h2>Cursos</h2>
      <input placeholder="Buscar" value={buscar}
        onChange={e => { setBuscar(e.target.value); setPage(1); }} />
      <select value={modalidad} onChange={e => { setModalidad(e.target.value); setPage(1); }}>
        <option value="">Todas</option>
        <option value="virtual">Virtual</option>
        <option value="presencial">Presencial</option>
      </select>

      <p>{mensaje}</p>
      {error && <p>{error}</p>}
      {!pagina && !error && <p>Cargando...</p>}
      {pagina?.data.length === 0 && <p>No hay cursos</p>}

      <ul>
        {pagina?.data.map(c => (
          <li key={c.id}>
            {c.nombre} ({c.modalidad}) - {c.cuposDisponibles > 0 ? `${c.cuposDisponibles} cupos` : "Lleno"}
            <button disabled={c.cuposDisponibles <= 0} onClick={() => inscribirme(c)}>Inscribirme</button>
          </li>
        ))}
      </ul>

      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Anterior</button>
      <span> Página {page} </span>
      <button disabled={!pagina || page * pagina.limit >= pagina.total}
        onClick={() => setPage(page + 1)}>Siguiente</button>
    </section>
  );
}