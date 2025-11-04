import { Dropdown, ButtonGroup } from 'react-bootstrap';

// ✅ ZMIANA: Komponent teraz przyjmuje 'dispatch' jako właściwość (prop)
export default function Lab5TableHeader({ dispatch }) {
  return (
    <thead className="table-light">
      <tr>
        {/* === KOLUMNA USER === */}
        <th>
          <Dropdown as={ButtonGroup} size="sm">
            <Dropdown.Toggle id="dropdown-user" variant="light" className="fw-bold border-0">
              User
            </Dropdown.Toggle>
            <Dropdown.Menu>
              {/* ✅ ZMIANA: Dodane akcje onClick */}
              <Dropdown.Item onClick={() => dispatch({ type: 'SORT_ASC', payload: 'user' })}>
                Ascending order
              </Dropdown.Item>
              <Dropdown.Item onClick={() => dispatch({ type: 'SORT_DESC', payload: 'user' })}>
                Descending order
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={() => dispatch({ type: 'RESET_SORT' })}>
                Natural order
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </th>
        
        {/* === KOLUMNA POST TITLE === */}
        <th>
          <Dropdown as={ButtonGroup} size="sm">
            <Dropdown.Toggle id="dropdown-post" variant="light" className="fw-bold border-0">
              Post title
            </Dropdown.Toggle>
            <Dropdown.Menu>
              {/* ✅ ZMIANA: Dodane akcje onClick */}
              <Dropdown.Item onClick={() => dispatch({ type: 'SORT_ASC', payload: 'post' })}>
                Ascending order
              </Dropdown.Item>
              <Dropdown.Item onClick={() => dispatch({ type: 'SORT_DESC', payload: 'post' })}>
                Descending order
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={() => dispatch({ type: 'RESET_SORT' })}>
                Natural order
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </th>

        {/* === KOLUMNA COMMENTS COUNT === */}
        <th>
          <Dropdown as={ButtonGroup} size="sm">
            <Dropdown.Toggle id="dropdown-comments" variant="light" className="fw-bold border-0">
              Comments count
            </Dropdown.Toggle>
            <Dropdown.Menu>
              {/* ✅ ZMIANA: Dodane akcje onClick */}
              <Dropdown.Item onClick={() => dispatch({ type: 'SORT_ASC', payload: 'comments' })}>
                Ascending order
              </Dropdown.Item>
              <Dropdown.Item onClick={() => dispatch({ type: 'SORT_DESC', payload: 'comments' })}>
                Descending order
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={() => dispatch({ type: 'RESET_SORT' })}>
                Natural order
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </th>
      </tr>
    </thead>
  );
}