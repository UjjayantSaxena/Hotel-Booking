import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";

function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHotel();
  }, []);

  const fetchHotel = async () => {
    try {
      const response = await api.get(`/hotels/${id}/`);
      setHotel(response.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="details-container">

      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        className="details-image"
      />

      <h1>{hotel.name}</h1>

      <h3>{hotel.location}</h3>

      <h2>₹ {hotel.price}</h2>

      <h3>⭐ {hotel.rating}</h3>

      <p>{hotel.description}</p>

      <h2>Gallery</h2>

      <div className="gallery">
        {hotel.photos.map((photo, index) => (
          <img key={index} src={photo} alt="hotel" />
        ))}
      </div>

    </div>
  );
}

export default HotelDetails;