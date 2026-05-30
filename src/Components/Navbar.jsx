import { Navbar, Nav, Container } from "react-bootstrap";
// navbar component

export default function AppNavbar() {
  return (
    <Navbar className="app-navbar" expand="lg">
      <Container>
        <Navbar.Brand className="navbar-brand-text">⚽ FIFA Cards</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link className="nav-link-text" href="#">
              Home
            </Nav.Link>
            <Nav.Link className="nav-link-text" href="#">
              Players
            </Nav.Link>
            <Nav.Link className="nav-link-text" href="#">
              About
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
