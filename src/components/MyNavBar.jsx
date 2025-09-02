// per prima cosa creo il componente della mia navbar

import {
  Navbar,
  Nav,
  NavDropdown,
  Form,
  Image,
  Container,
} from "react-bootstrap";
import { Search } from "react-bootstrap-icons";
import { Bell } from "react-bootstrap-icons";
import { CaretDownFill } from "react-bootstrap-icons";
const MyNavBar = function () {
  return (
    <header>
      <Navbar expand="lg" variant="dark" className="bg_black py-2 px-3">
        <Navbar.Brand href="#">
          <Image src="../public/netflix_logo.png" width="150px" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />

        <Navbar.Collapse id="navbar-nav" className=" m-0">
          <Nav className="me-auto">
            <Nav.Link href="#" active className=" p-2">
              Home
            </Nav.Link>
            <Nav.Link className=" p-2" href="#">
              TV Shows
            </Nav.Link>
            <Nav.Link className=" p-2" href="#">
              Movies
            </Nav.Link>
            <Nav.Link className=" p-2" href="#">
              Recently Added
            </Nav.Link>
            <Nav.Link className=" p-2" href="#">
              My List
            </Nav.Link>
          </Nav>

          <Form className="d-flex align-items-center align-content-center">
            <Search color="white" className="text-light" />
            <span className="text-light ms-2">KIDS</span>
            <Bell color="white" className="text-light ms-2" />

            <NavDropdown
              title={
                <span className="d-flex align-items-center ms-2">
                  <Image
                    src="../public/avatar.png"
                    width="40px"
                    className="p-0 mt-3"
                  />
                  <CaretDownFill color="white" />
                </span>
              }
              id="user-dropdown"
              align="end"
            >
              <NavDropdown.Item href="./profile.html">Profile</NavDropdown.Item>
              <NavDropdown.Item href="./settings.html">
                Settings
              </NavDropdown.Item>
            </NavDropdown>
          </Form>
        </Navbar.Collapse>
      </Navbar>
    </header>
  );
};

export default MyNavBar;
