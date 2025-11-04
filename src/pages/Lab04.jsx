import { Button, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import useData from "../data/useData"; // ✅ ZASTĄPIONE
import useDispatch from "../data/useDispatch"; // ✅ ZASTĄPIONE

export default function Lab04() {
  // ✅ ZASTĄPIONE: Pobieramy dane i dispatch naszymi nowymi hookami
  const items = useData();
  const dispatch = useDispatch();

  // Funkcja do obsługi usuwania (bez zmian)
  const handleDelete = (id) => {
    if (window.confirm("Czy na pewno chcesz usunąć tego użytkownika?")) {
      dispatch({ type: "DELETE_USER", payload: id });
    }
  };

  return (
    <section>
      <h1>Laboratorium 4 — Lista użytkowników</h1>

      <div className="text-end mb-3">
        <Button as={Link} to="/lab04/add" variant="success">
          ➕ Dodaj nowego
        </Button>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Imię</th>
            <th>Nazwisko</th>
            <th>Akcje</th>
          </tr>
        </thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.firstName}</td>
              <td>{p.lastName}</td>
              <td>
                <Button
                  as={Link}
                  to={`/lab04/edit/${p.id}`}
                  variant="outline-primary"
                  size="sm"
                  className="me-2"
                >
                  ✏️ Edytuj
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => handleDelete(p.id)}
                >
                  🗑️ Usuń
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </section>
  );
}