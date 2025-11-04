import { FaStar } from "react-icons/fa";

function RatingBar({ rate }) {
  const stars = Array.from({ length: 10 }, (_, i) => i < rate);

  return (
    <div>
      {stars.map((filled, i) => (
        <FaStar
          key={i}
          color={filled ? "gold" : "lightgray"}
          size={18}
          style={{ marginRight: 2 }}
        />
      ))}
    </div>
  );
}

export default RatingBar;
