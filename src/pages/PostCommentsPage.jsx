import { useParams } from "react-router-dom";
import useFetch from "../data/useFetch";
import { Spinner, ListGroup, Card } from "react-bootstrap";

export default function PostCommentsPage() {
  // 1. Pobieramy 'id' posta z adresu URL
  const { id } = useParams();

  // 2. Pobieramy DWA zasoby:
  // - Szczegóły posta (do nagłówka)
  const [post] = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  // - Listę komentarzy dla tego posta
  const [comments] = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);

  // 3. Obsługa ładowania
  // Czekamy na oba zasoby. 'comments' będzie tablicą, 'post' będzie obiektem.
  if (comments.length === 0 || !post || Array.isArray(post)) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Ładowanie komentarzy...</span>
        </Spinner>
      </div>
    );
  }

  // 4. Renderowanie strony
  return (
    <section>
      {/* Nagłówek z treścią posta (zgodnie z poleceniem) */}
      <Card className="mb-4 bg-light">
        <Card.Header as="h1" className="h4">Komentarze do postu:</Card.Header>
        <Card.Body>
          <Card.Title>{post.title}</Card.Title>
          <Card.Text>{post.body}</Card.Text>
        </Card.Body>
      </Card>
      
      <h3>Komentarze ({comments.length})</h3>
      {/* Lista komentarzy (zgodnie z poleceniem) */}
      <ListGroup>
        {comments.map((comment) => (
          <ListGroup.Item key={comment.id} className="d-flex flex-column">
            <div className="fw-bold">{comment.name}</div>
            <small className="text-muted mb-2">Autor: {comment.email}</small>
            <p>{comment.body}</p>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </section>
  );
}