import { useEffect, useState } from "react";
import { Card, Button } from "react-bootstrap";

function PublicacionesCards() {

  // Estado para guardar las publicaciones
  const [posts, setPosts] = useState([]);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {
    cargarPublicaciones();
  }, []);

  // Función para consumir la API con método GET
  const cargarPublicaciones = () => {
    fetch("https://jsonplaceholder.typicode.com/posts") // petición a la API
      .then((res) => res.json()) // convertimos a JSON
      .then((data) => {
        // data ya es un arreglo, por eso usamos directamente slice
        // limitamos a 6 registros 
        setPosts(data.slice(0, 6));
      })
      .catch((error) => console.log(error)); // manejo de errores
  };

  return (
    <div>

      {/* Título */}
      <h2>Listado de Publicaciones</h2>

      {/* Contenedor para organizar las cartas */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>

        {/* Recorremos las publicaciones con map */}
        {posts.map((p) => (

          // Cada publicación se muestra en una carta
          <Card key={p.id} style={{ width: "18rem" }}>

            <Card.Body>

              {/* Título de la publicación */}
              <Card.Title>{p.title}</Card.Title>

              {/* Contenido */}
              <Card.Text>{p.body}</Card.Text>

              {/* Botón  */}
              <Button variant="primary">Ver más</Button>

            </Card.Body>

          </Card>

        ))}

      </div>

    </div>
  );
}

export default PublicacionesCards;