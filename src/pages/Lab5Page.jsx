import { useEffect, useReducer } from 'react';
import { Link } from 'react-router-dom'; // ✅ NOWOŚĆ: Importujemy Link
import useFetch from '../data/useFetch';
import { Table, Spinner, Accordion } from 'react-bootstrap'; // ✅ NOWOŚĆ: Importujemy Accordion
import Lab5TableHeader from '../components/Lab5TableHeader';
import { TableDataReducer } from '../data/TableDataReducer';

const initialState = {
  originalData: [], 
  displayData: [],
};

export default function Lab5Page() {
  
  // === KROKI 1-4 (Pobieranie, Reducer, Przetwarzanie, Efekt) - BEZ ZMIAN ===
  const [posts] = useFetch("https://jsonplaceholder.typicode.com/posts");
  const [users] = useFetch("https://jsonplaceholder.typicode.com/users");
  const [comments] = useFetch("https://jsonplaceholder.typicode.com/comments");

  const [state, dispatch] = useReducer(TableDataReducer, initialState);

  const processedData = (posts.length > 0 && users.length > 0 && comments.length > 0)
    ? posts.map((p) => {
        return {
          user: users.find((u) => u.id === p.userId),
          post: p,
          comments: comments.filter((c) => c.postId === p.id),
        };
      })
    : [];

  useEffect(() => {
    if (processedData.length > 0 && state.originalData.length === 0) {
      dispatch({ type: 'SET_DATA', payload: processedData });
    }
  }, [processedData, state.originalData.length, dispatch]);

  // === 5. RENDEROWANIE KOMPONENTU (ZE ZMIANAMI) ===
  return (
    <section>
      <h1>Laboratorium 5 — Pobieranie i sortowanie danych</h1>

      {state.displayData.length === 0 ? (
        <div className="text-center my-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Ładowanie...</span>
          </Spinner>
          <p className="mt-2">Pobieranie danych...</p>
        </div>
      ) : (
        <Table striped bordered hover size="sm" responsive>
          <Lab5TableHeader dispatch={dispatch} />
          
          {/* ✅ ZMIANY W TEJ SEKCJI (tbody) */}
          <tbody>
            {state.displayData.map((row) => (
              <tr key={row.post.id}>
                
                {/* === ZADANIE 5.1: Link do użytkownika === */}
                <td>
                  {row.user ? (
                    <Link to={`/lab5/users/${row.user.id}`}>
                      {row.user.name}
                    </Link>
                  ) : (
                    'Brak danych'
                  )}
                </td>

                {/* === ZADANIE 5.2: Akordeon z treścią posta === */}
                {/* Używamy 'flush' aby akordeon lepiej wpasował się w tabelę */}
                <td>
                  <Accordion flush>
                    <Accordion.Item eventKey={row.post.id.toString()}>
                      {/* 'as="div"' sprawia, że nagłówek jest zwykłym blokiem, 
                          a nie przyciskiem, co lepiej wygląda w tabeli */}
                      <Accordion.Header as="div">
                        {row.post.title}
                      </Accordion.Header>
                      <Accordion.Body>
                        {row.post.body}
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>
                </td>

                {/* === ZADANIE 5.3: Link do komentarzy === */}
                <td>
                  <Link to={`/lab5/posts/${row.post.id}/comments`}>
                    {row.comments.length}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </section>
  );
}