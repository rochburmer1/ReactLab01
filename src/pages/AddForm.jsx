import { useState } from "react"; // 'useContext' usunięty
import { Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import useDispatch from "../data/useDispatch"; // ✅ ZASTĄPIONE

export default function AddForm() {
  // ✅ ZASTĄPIONE: Pobieramy tylko dispatch
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Stany dla pól formularza
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      // id zostanie nadane przez reducer
      firstName: firstName,
      lastName: lastName,
      email: email,
      rating: 1, // Domyślny rating
    };

    dispatch({ type: "ADD_USER", payload: newUser });
    navigate("/lab04"); // Wracamy do listy
  };

  return (
    <section>
      <h2>Dodaj nowego użytkownika</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Imię</Form.Label>
          <Form.Control
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Nazwisko</Form.Label>
          <Form.Control
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Form.Group>

        <Button variant="success" type="submit">
          Zapisz
        </Button>
      </Form>
    </section>
  );
}