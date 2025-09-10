function GenreFilter({ genreList, setSelectedGenre }) {
  return (
    <select
      className="p-2 px-4 bg-gray-900 bg-opacity-70 backdrop-blur-md text-white border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 transition"
      onChange={(e) => setSelectedGenre(e.target.value)}
    >
      <option value="">All Genres</option>
      {genreList.map((genre) => (
        <option key={genre.id} value={genre.id}>
          {genre.name}
        </option>
      ))}
    </select>
  );
}

export default GenreFilter;
