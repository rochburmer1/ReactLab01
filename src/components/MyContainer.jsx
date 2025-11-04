import { Row, Col } from "react-bootstrap";
import { useContext } from "react";
import AppContext from "../data/AppContext";

function MyContainer({ element: Element }) {
  const { items } = useContext(AppContext);

  return (
    <Row xs={1} sm={2} md={3} lg={4} className="g-3 mt-3">
      {items.map((person) => (
        <Col key={person.id}>
          <Element person={person} />
        </Col>
      ))}
    </Row>
  );
}

export default MyContainer;
