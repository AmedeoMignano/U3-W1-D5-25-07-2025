import {
  Container,
  Row,
  Col,
  Dropdown,
  ButtonGroup,
  Button,
} from "react-bootstrap";
import { CardText, Grid } from "react-bootstrap-icons";

const TvShowsHeader = () => {
  return (
    <Container fluid className="my-5">
      <Row className="justify-content-between align-items-center px-2">
        <Col xs="auto" className="d-flex align-items-center">
          <h1 className="text-light me-4 display-5">Tv Shows</h1>
          <Dropdown as={ButtonGroup}>
            <Dropdown.Toggle variant="outline-light" id="dropdown-basic">
              Genres
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item href="#">Action</Dropdown.Item>
              <Dropdown.Item href="#">Thriller</Dropdown.Item>
              <Dropdown.Item href="#">Horror</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Col>
        <Col xs="auto" className="d-none d-md-flex align-items-center">
          <CardText className="text-light h2 me-2" />
          <Grid className="text-light h2" />
        </Col>
      </Row>
    </Container>
  );
};

export default TvShowsHeader;
