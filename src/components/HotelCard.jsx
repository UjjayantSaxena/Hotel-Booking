import { Link } from "react-router-dom";

function HotelCard({ hotel }) {
  return (
    <div className="card">
      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        className="hotel-image"
      />

      <h3>{hotel.name}</h3>

      <p>{hotel.location}</p>

      <p>₹ {hotel.price}</p>

      <p>⭐ {hotel.rating}</p>

      <Link to={`/hotel/${hotel.id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
}

export default HotelCard;