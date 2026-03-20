import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Container, Nav, Navbar } from "react-bootstrap";
import PersonajesTabla from "./componentes/PersonajesTabla";
import PublicacionesCards from "./componentes/PublicacionesCards";

function App() {
  return (
    // BrowserRouter permite manejar la navegación entre componentes
    <BrowserRouter>
      {/* Barra de navegación principal */}
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>TRABAJO APIS</Navbar.Brand>

          <Nav>
            {/* Enlace para ir a la vista de tabla */}
            <Nav.Link as={Link} to="/">
              Tabla
            </Nav.Link>

            {/* Enlace para ir a la vista de cards */}
            <Nav.Link as={Link} to="/cards">
              Cards
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-4">
        {/* Definición de rutas */}
        <Routes>
          <Route path="/" element={<PersonajesTabla />} />
          <Route path="/cards" element={<PublicacionesCards />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;
