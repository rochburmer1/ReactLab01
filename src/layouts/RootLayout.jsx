import { Container } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import NavBarMenu from "../components/NavBarMenuApp";
import Footer from "../components/FooterApp";

export default function RootLayout() {
  return (
    <>
      <NavBarMenu />
      <Container className="mt-4">
        <Outlet />
      </Container>
      <Footer />
    </>
  );
}
