// adesso mi occupo del footer
import { Container, Row, Col, Button } from "react-bootstrap";
import { Facebook, Instagram, Twitter, Youtube } from "react-bootstrap-icons";

const MyFooter = function () {
  return (
    <footer className="bg_black pt-5">
      <Container>
        <div className="mb-3">
          <span className="me-2">
            <Facebook className="h4 text-secondary" />
          </span>
          <span className="me-2">
            <Instagram className="h4 text-secondary" />
          </span>
          <span className="me-2">
            <Twitter className="h4 text-secondary" />
          </span>
          <span className="me-2">
            <Youtube className="h4 text-secondary" />
          </span>
        </div>

        <Row className="mt-3">
          <Col xs={6} md={3}>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Audio and Subtitles
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Media Center
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Contact Us
                </a>
              </li>
            </ul>
          </Col>
          <Col xs={6} md={3}>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Audio Description
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Investor Relations
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Legal Notices
                </a>
              </li>
            </ul>
          </Col>
          <Col xs={6} md={3}>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Jobs
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Cookie Preferences
                </a>
              </li>
            </ul>
          </Col>
          <Col xs={6} md={3}>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Gift Cards
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary text-decoration-none">
                  Corporate Information
                </a>
              </li>
            </ul>
          </Col>
        </Row>

        <Button variant="outline-secondary" className="text-secondary mt-3">
          Service Code
        </Button>

        <div className="mt-2">
          <span className="text-secondary">
            © 1997–2019 Netflix, Inc. &nbsp; (i-0d00fcda2fdf9c0de)
          </span>
        </div>
      </Container>
    </footer>
  );
};
export default MyFooter;
