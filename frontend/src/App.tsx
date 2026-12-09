import { useState, type FormEvent } from "react";
import { api } from "./api";
import Catalogo from "./Catalogo";
import MisInscripciones from "./MisInscripciones";
import Panel from "./Panel";
type Usuario = { id: number; nombre: string; rol: "estudiante" | "coordinador" };

export default function App() {
  // Estados: al cambiar, la pantalla se redibuja
  const [usuario, setUsuario] = useState<Usuario | null>(
    JSON.parse(sessionStorage.getItem("usuario") ?? "null"));
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const [vista, setVista] = useState("cursos");



  // Se ejecuta al enviar el formulario
  async function entrar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); // evita que la página se recargue
    const f = new FormData(e.currentTarget);
    setCargando(true);
    setError("");
    try {
      const r = await api<{ token: string; usuario: Usuario }>("/auth/login", "POST",
        { email: f.get("email"), password: f.get("password") });
      sessionStorage.setItem("token", r.token);
      sessionStorage.setItem("usuario", JSON.stringify(r.usuario));
      setUsuario(r.usuario);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setCargando(false);
    }
  }

  function salir() {
    sessionStorage.clear();
    setUsuario(null);
  }

  // Sin sesión: muestra el login
  if (!usuario) return (
    <form onSubmit={entrar}>
      <h1>Academia Nova</h1>
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Contraseña" required />
      <button disabled={cargando}>{cargando ? "Entrando..." : "Entrar"}</button>
      <p>{error}</p>
    </form>
  );

  // Con sesión: muestra el saludo
  return (
    <main>
      <h1>Hola, {usuario.nombre} ({usuario.rol})</h1>
      <button onClick={salir}>Salir</button>

{usuario.rol === "estudiante" && (
  <>
    <button onClick={() => setVista("cursos")}>Catálogo</button>
    <button onClick={() => setVista("mias")}>Mis inscripciones</button>
    {vista === "cursos" ? <Catalogo /> : <MisInscripciones />}
  </>
)}  

{usuario.rol === "coordinador" && <Panel />}

 </main>
  );
} 