import { useParams } from "react-router-dom";
import { Alert } from "react-bootstrap";
import { people } from "../data/module-data";     // <-- import Twoich danych
import ProfileCard from "../components/ProfileCard"; // jeśli masz ten komponent

export default function Lab02() {
  const { id } = useParams();

  // 1) Brak parametru
  if (!id) {
    return <Alert variant="warning">brak identyfikatora osoby.</Alert>;
  }

  // 2) Walidacja parametru (u Ciebie id są liczbowe)
  const isInt = /^\d+$/.test(id);
  if (!isInt) {
    return <Alert variant="danger">nieprawidłowy identyfikator.</Alert>;
  }
  const numId = Number(id);

  // 3) Szukamy osoby
  const person = people.find(p => p.id === numId);
  if (!person) {
    return <Alert variant="secondary">nie znaleziono osoby o tym identyfikatorze.</Alert>;
  }
const mapped = {
  fullName: person.name,
  email: person.email,
  phone: person.phone,
  birthdate: person.birthDate,
};
  // 4) Znaleziono – pokaż profil
  return (
  <>
    <h1>Lab02</h1>
    <ProfileCard
      name={person.name}
      email={person.email}
      phone={person.phone}
      birthDate={person.birthDate}
    />
  </>
);

}
