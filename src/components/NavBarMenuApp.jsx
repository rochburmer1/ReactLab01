import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { NavLink } from "react-router-dom";

function NavBarMenuApp() {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={NavLink} to="/home">
          Moja Aplikacja
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/home">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/lab01">
              Laboratorium 1
            </Nav.Link>
            <Nav.Link as={NavLink} to="/lab02">
              Laboratorium 2
            </Nav.Link>
            <Nav.Link as={NavLink} to="/lab03">
              Laboratorium 3
            </Nav.Link>

            {/* Rozwijana lista dla Laboratorium 4 */}
            <NavDropdown title="Laboratorium 4" id="lab4-dropdown">
              <NavDropdown.Item as={NavLink} to="/lab04">
                Lista osób
              </NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to="/lab04/add">
                Dodaj osobę
              </NavDropdown.Item>
            </NavDropdown>

            {/* ✅ NOWOŚĆ: Dodany link do Laboratorium 5 */}
            <Nav.Link as={NavLink} to="/lab5">
              Laboratorium 5
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBarMenuApp;