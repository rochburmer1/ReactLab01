import { Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import ProfileCard from "../components/ProfileCard";
import { people } from "../data/module-data"; // lub ../scripts/module-data.js – dopasuj do swojej struktury

function Lab01() {
  return (
    <section>
      <h1>Laboratorium 1</h1>

      <Row xs={1} sm={2} md={3} lg={4} className="g-3 mt-3">
        {people.map((p) => (
          <Col key={p.id}>
            {/* przekazujemy cały obiekt jako person */}
            <ProfileCard person={p} />

            <div className="text-center mb-4">
              <Button
                as={Link}
                to={`/lab02/${p.id}`}
                variant="outline-primary"
                size="sm"
              >
                Zobacz profil
              </Button>
            </div>
          </Col>
        ))}
      </Row>
    </section>
  );
}

export default Lab01;
