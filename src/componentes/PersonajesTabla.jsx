import { useEffect, useState } from "react";

function PersonajesTabla() {

  // Estado donde se almacenan los personajes de la API
  const [personajes, setPersonajes] = useState([]);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {
    cargarDatos();
  }, []);

  // Función que consume la API con método GET
  const cargarDatos = () => {
    fetch("https://rickandmortyapi.com/api/character") // petición a la API
      .then((res) => res.json()) // convierte la respuesta a formato JSON
      .then((data) => {
        // data contiene toda la respuesta, los personajes están en data.results
        // slice(0,10) limita a 10 registros 
        setPersonajes(data.results.slice(0, 10));
      })
      .catch((error) => console.log(error)); // manejo de errores
  };

  return (
    <div>

      {/* Título de la tabla */}
      <h2>Listado de Personajes</h2>

      {/* Tabla  */}
      <table border="1" cellPadding="8" cellSpacing="0">

        {/* Encabezado de la tabla */}
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Estado</th>
            <th>Especie</th>
            <th>Género</th>
          </tr>
        </thead>

        {/* Cuerpo de la tabla */}
        <tbody>

          {/* Recorremos el arreglo de personajes con map */}
          {personajes.map((p) => (

            // Cada personaje se muestra en una fila
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.status}</td>
              <td>{p.species}</td>
              <td>{p.gender}</td>
            </tr>

          ))}

        </tbody>
      </table>

    </div>
  );
}

export default PersonajesTabla;