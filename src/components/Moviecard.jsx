import { useContext, useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { WatchListContext } from "../context/WatchListContext";

function Moviecard({ movie }) {
  const { toggleWatchlist, watchlist } = useContext(WatchListContext);
  const inWatchList = watchlist.some((item) => item.id === movie.id);

  const [hovered, setHovered] = useState(false);
  const [trailerKey, setTrailerKey] = useState(null);

  // ✅ Fetch trailer when hovered
  const fetchTrailer = async () => {
    if (trailerKey || !movie.id) return;

    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=80cab7c808373802c510381bcaa55549`
      );
      const data = await res.json();
      const trailer = data.results.find((vid) => vid.type === "Trailer");
      if (trailer) {
        setTrailerKey(trailer.key);
      }
    } catch (err) {
      console.error("Error fetching trailer:", err);
    }
  };

  return (
    <div
      className="relative bg-gray-900 rounded-lg overflow-hidden cursor-pointer transform transition duration-300 hover:scale-110 hover:z-20"
      onMouseEnter={() => {
        setHovered(true);
        fetchTrailer();
      }}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Poster or Trailer */}
      {!hovered || !trailerKey ? (
        <img
          src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-60 object-cover"
        />
      ) : (
        <iframe
          className="w-full h-60"
          src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerKey}`}
          title="Trailer"
          allow="autoplay; fullscreen"
        ></iframe>
      )}

      {/* Movie Info */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 text-white">
        <h3 className="text-sm font-bold truncate">{movie.title}</h3>
        <p className="text-xs text-gray-300">{movie.release_date}</p>
      </div>

      {/* Watchlist Button */}
      <button
        className="absolute top-2 right-2 text-red-500 text-xl"
        onClick={(e) => {
          e.stopPropagation();
          toggleWatchlist(movie);
        }}
      >
        {inWatchList ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  );
}

export default Moviecard;
