import { useEffect, useState } from "react";
import api from "../services/api";
import HotelCard from "../components/HotelCard";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";
import Sort from "../components/Sort";

function Home() {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetchHotels();
  }, []);

  useEffect(() => {
    let data = [...hotels];

    if (search) {
      data = data.filter((hotel) =>
        hotel.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sort === "low") {
      data.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sort === "high") {
      data.sort((a, b) => Number(b.price) - Number(a.price));
    }

    if (sort === "rating") {
      data.sort((a, b) => b.rating - a.rating);
    }

    setFilteredHotels(data);
  }, [search, sort, hotels]);

  const fetchHotels = async () => {
    try {
      const response = await api.get("/hotels/");
      setHotels(response.data.data);
      setFilteredHotels(response.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <div className="top-bar">
        <SearchBar search={search} setSearch={setSearch} />
        <Sort sort={sort} setSort={setSort} />
      </div>

     <div className="container">
  {filteredHotels.length > 0 ? (
    filteredHotels.map((hotel) => (
      <HotelCard key={hotel.id} hotel={hotel} />
    ))
  ) : (
    <h2>No Hotels Found</h2>
  )}
</div>
    </>
  );
}

export default Home;