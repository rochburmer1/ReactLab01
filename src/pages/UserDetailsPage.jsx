import { useParams } from "react-router-dom";
import useFetch from "../data/useFetch";
import { Card, Spinner, ListGroup } from "react-bootstrap";

export default function UserDetailsPage() {
  // 1. Pobieramy 'id' z adresu URL (np. /lab5/users/1)
  const { id } = useParams();

  // 2. Używamy hooka useFetch do pobrania DOKŁADNIE tego użytkownika
  const [user] = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`);

  // 3. Obsługa ładowania
  // Twój hook 'useFetch' inicjalizuje stan jako '[]' (pusta tablica).
  // API dla /users/1 zwraca obiekt '{...}'.
  // Musimy poczekać, aż 'user' przestanie być tablicą.
  if (!user || Array.isArray(user)) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Ładowanie danych użytkownika...</span>
        </Spinner>
      </div>
    );
  }

  // 4. Renderowanie danych użytkownika
  return (
    <section>
      <h1>Szczegóły użytkownika</h1>
      <Card>
        <Card.Header as="h2">{user.name}</Card.Header>
        <Card.Body>
          <Card.Title>@{user.username}</Card.Title>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <strong>Email:</strong> {user.email}
            </ListGroup.Item>
            <ListGroup.Item>
              <strong>Phone:</strong> {user.phone}
            </ListGroup.Item>
            <ListGroup.Item>
              <strong>Website:</strong> {user.website}
            </ListGroup.Item>
            <ListGroup.Item>
              <strong>Company:</strong> {user.company.name}
            </ListGroup.Item>
            <ListGroup.Item>
              <strong>Address:</strong> {user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}
            </ListGroup.Item>
          </ListGroup>
        </Card.Body>
      </Card>
    </section>
  );
}