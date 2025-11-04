import { useState, useEffect } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import useData from "../data/useData"; // ✅ NOWY HOOK
import useDispatch from "../data/useDispatch"; // ✅ NOWY HOOK

export default function EditForm() {
  const { id } = useParams(); // Pobieramy 'id' z adresu URL (np. /lab04/edit/3)
  const navigate = useNavigate();
  
  // ✅ ZASTĄPIONE: Pobieramy dane i dispatch
  const items = useData();
  const dispatch = useDispatch();

  // Znajdujemy użytkownika, którego chcemy edytować
  // (musimy zamienić 'id' z URL na liczbę)
  const userToEdit = items.find((item) => item.id === parseInt(id));

  // Stany dla pól formularza
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  // Wypełniamy formularz danymi użytkownika, gdy tylko zostanie znaleziony
  useEffect(() => {
    if (userToEdit) {
      setFirstName(userToEdit.firstName);
      setLastName(userToEdit.lastName);
      setEmail(userToEdit.email);
    }
  }, [userToEdit]); // Efekt uruchomi się ponownie, gdy 'userToEdit' się zmieni

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedUser = {
      id: parseInt(id), // Przekazujemy ID edytowanego użytkownika
      firstName: firstName,
      lastName: lastName,
      email: email,
      rating: userToEdit.rating, // Zachowujemy oryginalny rating (lub dodaj pole formularza)
    };

    // Wysyłamy akcję 'EDIT_USER'
    dispatch({ type: "EDIT_USER", payload: updatedUser });
    navigate("/lab04"); // Wracamy do listy
  };

  // Zabezpieczenie, gdyby ktoś wszedł na zły URL
  if (!userToEdit) {
    return <h2>Nie znaleziono użytkownika.</h2>;
  }

  return (
    <section>
      <h2>Edytuj użytkownika: {userToEdit.firstName} {userToEdit.lastName}</h2>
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
          Zapisz zmiany
        </Button>
      </Form>
    </section>
  );
}