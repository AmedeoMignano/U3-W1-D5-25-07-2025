// Creo il componente in cui andranno le gallerie dei film

import { Component, createRef } from "react";
import { Container, Row, Spinner, Alert, Col, Carousel } from "react-bootstrap";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

class Galerie extends Component {
  //   adesso imposto uno state per l'oggetto dove finiranno i film, gli errori e i loading
  state = {
    // l'api mi restituisce un oggetto con dentro Search che è un array contente i film
    films: [],
    isLoading: true,
    isError: false,
  };

  // creo una ref per lo scroll
  scrollRef = createRef();

  // creo la funzione per ottenere l'oggetto con i film
  getFilms = () => {
    // qui faccio la fetch per ottenere i film
    // vorrei creare un'unica galleria cui i film cambiano in base al valore di s
    // ricevuto tramite props. Così avrò una galleria al posto di 3
    fetch(`https://www.omdbapi.com/?apikey=43fb7160&s=${this.props.name}`)
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("errore nel recupero dati");
        }
      })
      .then((data) => {
        console.log("Ecco i Film", data);
        this.setState({
          films: data.Search,
          isLoading: false,
          isError: false,
        });
      })
      .catch((err) => {
        console.log("errore", err);
        this.setState({
          isLoading: false,
          isError: true,
        });
      });
  };
  componentDidMount() {
    this.getFilms();
  }
  // creo 2 funzioni per lo scroll tramite bottoni

  scrollLeft = () => {
    // controllo se la ref è assegnata
    if (this.scrollRef.current) {
      this.scrollRef.current.scrollBy({ left: -500, behavior: "smooth" });
    }
  };

  scrollRight = () => {
    // controllo se la ref è assegnata
    if (this.scrollRef.current) {
      this.scrollRef.current.scrollBy({ left: 500, behavior: "smooth" });
    }
  };

  render() {
    const { films, isLoading, isError } = this.state;
    return (
      <Container fluid className="mt-4 position-relative ps-4">
        <h2 className="text-white mb-3">{this.props.name}</h2>

        {isLoading && (
          <div className="text-center mb-3">
            <Spinner animation="border" variant="success" />
          </div>
        )}

        {isError && (
          <Alert variant="danger" className="text-center">
            Errore nel recupero film
          </Alert>
        )}

        {!isLoading && !isError && (
          <div className="position-relative">
            {/* Creo il bottone di sinistra */}
            <button
              onClick={this.scrollLeft}
              className="btn btn-dark position-absolute top-50 start-0 translate-middle-y"
              style={{ zIndex: 10, opacity: 0.7 }}
            >
              <ChevronLeft size={32} />
            </button>

            {/* creo il container scrollabile e assegno la ref*/}
            <div
              ref={this.scrollRef}
              className="d-flex overflow-auto no-scrollbar"
              style={{
                scrollBehavior: "smooth",
              }}
            >
              {films.map((film) => (
                <div
                  key={film.imdbID}
                  className="flex-shrink-0 me-2"
                  style={{ width: "200px", cursor: "pointer" }}
                >
                  <img
                    src={film.Poster}
                    alt={film.Title}
                    className="img-fluid rounded shadow-sm h-100"
                  />
                </div>
              ))}
            </div>

            {/* creo il bottone di destra */}
            <button
              onClick={this.scrollRight}
              className="btn btn-dark position-absolute top-50 end-0 translate-middle-y"
              style={{ zIndex: 10, opacity: 0.7 }}
            >
              <ChevronRight size={32} />
            </button>
          </div>
        )}
      </Container>
    );
  }
}

export default Galerie;
