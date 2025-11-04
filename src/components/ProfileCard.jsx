import { useContext } from "react";
import { Card, Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import RatingBar from "./RatingBar";
import AppContext from "../data/AppContext";

function ProfileCard({ person }) {
  const { dispatch } = useContext(AppContext);
  const navigate = useNavigate();

  if (!person) return null;

  const { id, name, email, phone, birthDate, rating, checked } = person;

  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{email}</Card.Subtitle>

        <div className="mb-2">
          <strong>Telefon:</strong> {phone}
        </div>
        <div className="mb-2">
          <strong>Data urodzin:</strong> {birthDate}
        </div>

        <RatingBar rate={rating} />

        <div className="d-flex justify-content-between align-items-center mt-3">
          <Form.Check
            type="checkbox"
            checked={checked}
            onChange={() => dispatch({ type: "check", id })}
            label="Zaznacz"
          />

          <div>
            <Button
              variant="outline-success"
              size="sm"
              onClick={() => dispatch({ type: "rate", id })}
              className="me-2"
            >
              Rate
            </Button>

            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => dispatch({ type: "delete", id })}
              className="me-2"
            >
              Delete
            </Button>

            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => navigate(`/lab4/edit/${id}`)}
            >
              Edit
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProfileCard;
