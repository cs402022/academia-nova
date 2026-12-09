import { useEffect, useState } from "react";
import { api } from "./api";

type Inscripcion = { id: number; curso: string; estado: string };

export default function MisInscripciones() {
  const [lista, setLista] = useState<Inscripcion[] | null>(null); // null = cargando
  const [error, setError] = useState("");

  // [] significa: ejecutar al abrir la vista
  useEffect(() => {
    api<Inscripcion[]>("/inscripciones/mias")
      .then(setLista)
      .catch((e: Error) => setError(e.message));
  }, []);

  if (error) return <p>{error}</p>;
  if (!lista) return <p>Cargando...</p>;
  if (lista.length === 0) return <p>Aún no tienes inscripciones</p>;

  return (
    <section>
      <h2>Mis inscripciones</h2>
      <ul>
        {lista.map(i => <li key={i.id}>{i.curso}: {i.estado}</li>)}
      </ul>
    </section>
  );
}