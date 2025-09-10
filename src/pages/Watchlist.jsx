import { useContext, useState } from "react";
import GenreFilter from "../components/GenreFilter";
import { WatchListContext } from "../context/WatchListContext";
import Moviecard from "../components/Moviecard";

function Watchlist() {
  const { watchlist, genreList } = useContext(WatchListContext);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  const filteredMovies = watchlist
    .filter((movie) =>
      movie.original_title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((movie) => {
      return !selectedGenre || movie.genre_ids.includes(Number(selectedGenre));
    });

  return (
    <div className="bg-black min-h-screen text-white p-4 pt-24">
      {/* 🔍 Search
      <div className="fixed top-20 left-1/2 transform -translate-x-1/2 w-3/4 md:w-1/2 z-20">
        <input
          type="text"
          placeholder="Search in My List..."
          className="w-full p-3 rounded-md bg-gray-900 bg-opacity-70 backdrop-blur-md border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div> */}

      {/* 🎭 Genre Filter */}
      <div className="mt-24 flex justify-center">
        <GenreFilter genreList={genreList} setSelectedGenre={setSelectedGenre} />
      </div>

      {/* 🎞 Watchlist Movies */}
      <div className="mt-12 px-6">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">My List</h2>
        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredMovies.map((movie) => (
              <Moviecard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center mt-12">
            Your watchlist is empty. Start adding movies!
          </p>
        )}
      </div>
    </div>
  );
}

export default Watchlist;
