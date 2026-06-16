import { useState } from "react"

function App() {
  const [nombre, setNombre] = useState("")
  const [estudiantes, setEstudiantes] = useState([])
  const [busqueda, setBusqueda] = useState("")

  const registrar = () => {
    if (nombre.trim() === "") return alert("Escribe un nombre")
    setEstudiantes([...estudiantes, nombre.trim()])
    setNombre("")
  }

  const eliminar = (indice) => {
    const nuevaLista = estudiantes.filter((_, i) => i !== indice)
    setEstudiantes(nuevaLista)
  }

  const estudiantesFiltrados = estudiantes.filter((est) =>
    est.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <div>
      <h1>Gestión de Estudiantes</h1>

      <input
        type="text"
        placeholder="Nombre del estudiante"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <button onClick={registrar}>Registrar</button>

      <p>Total: {estudiantes.length}</p>

      <input
        type="text"
        placeholder="Buscar estudiante..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <ul>
        {estudiantesFiltrados.map((est, index) => (
          <li key={index}>
            {est}
            <button onClick={() => eliminar(estudiantes.indexOf(est))}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App