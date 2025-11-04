import MyContainer from "../components/MyContainer";
import ProfileCard from "../components/ProfileCard";
import { people } from "../data/module-data"; // ścieżka do Twoich danych

function Lab03Page() {
  return (
    <div className="container mt-4">
      <h1>Laboratorium 3</h1>
      <MyContainer element={ProfileCard} data={people} />
    </div>
  );
}

export default Lab03Page;
