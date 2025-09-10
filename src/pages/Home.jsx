import { useEffect, useState, useCallback } from "react"; 
import Moviecard from "../components/Moviecard.jsx";
import Navbar from "./Navbar.jsx";

import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const API_KEY = "80cab7c808373802c510381bcaa55549";
const BASE_URL = "https://api.themoviedb.org/3";

function Home() {
  const [featured, setFeatured] = useState(null);
  const [search, setSearch] = useState("");   // ✅ search state
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particleOptions = { 
    background: { color: { value: "#000000" } },
    fpsLimit: 120,
    interactivity: {
      events: { onHover: { enable: true, mode: "repulse" }, resize: true },
      modes: { repulse: { distance: 100, duration: 0.4 } },
    },
    particles: {
      color: { value: "#ffffff" },
      links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.1, width: 1 },
      move: { direction: "none", enable: true, outModes: { default: "bounce" }, random: false, speed: 3, straight: false },
      number: { density: { enable: true, area: 800 }, value: 80 },
      opacity: { value: 0.2 },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 5 } },
    },
    detectRetina: true,
  };

  // ✅ Fetch movies
  useEffect(() => {
    async function fetchMovies() {
      try {
        let url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`;

        if (search.trim().length > 0) {
          url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
            search.trim()
          )}&page=${page}&include_adult=false&language=en-US`;
        }

        const res = await fetch(url);
        const data = await res.json();

        setMovies(Array.isArray(data.results) ? data.results : []);

        if (!search && data.results?.length > 0) {
          const moviesWithImage = data.results.filter(
            (m) => m.backdrop_path || m.poster_path
          );
          if (moviesWithImage.length > 0) {
            setFeatured(
              moviesWithImage[
                Math.floor(Math.random() * moviesWithImage.length)
              ]
            );
          }
        }
      } catch (err) {
        console.error("Error fetching movies:", err);
        setMovies([]);
      }
    }

    fetchMovies();
  }, [page, search]);

  return (
    <div className="relative min-h-screen text-white">
      {/* ✨ Background Particles */}
      <Particles 
        id="tsparticles" 
        init={particlesInit} 
        options={particleOptions} 
        className="absolute top-0 left-0 w-full h-full z-0" 
      />

      <div className="relative z-10">
        {/* 🔗 Navbar with search props */}
        <Navbar setSearch={setSearch} setPage={setPage} search={search} />

        {/* 🎥 Banner */}
        {featured && !search && (
          <div className="relative w-full h-[70vh] text-white flex items-center">
            <div
              className="absolute top-0 left-0 w-full h-full bg-contain bg-center"
              style={{
                backgroundImage: featured.backdrop_path
                  ? `url(https://image.tmdb.org/t/p/original${featured.backdrop_path})`
                  : featured.poster_path
                  ? `url(https://image.tmdb.org/t/p/original${featured.poster_path})`
                  : "url('https://assets.nflxext.com/ffe/siteui/vlv3/84d7081a-1e15-4c90-8bb3-bff2b9e6d11d/7cba9fbb-d13a-4f1c-815a-bb4721517972/IN-en-20230918-popsignuptwoweeks-perspective_alpha_website_large.jpg')",
              }}
            ></div>

            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80"></div>

            <div className="relative z-20 px-6 md:px-12 max-w-xl">
              <h1 className="text-3xl md:text-5xl font-extrabold mb-4">
                {featured.title}
              </h1>
              <p className="text-sm md:text-lg max-w-md line-clamp-3 mb-6">
                {featured.overview}
              </p>
              <div className="flex space-x-4">
                <button className="bg-white text-black px-6 py-2 rounded-md font-semibold hover:bg-gray-300 transition">
                  ▶ Play
                </button>
                <button className="bg-gray-700 bg-opacity-80 px-6 py-2 rounded-md font-semibold hover:bg-gray-600 transition">
                  ℹ More Info
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 📺 Movies Grid */}
        <div className="px-6 mt-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            {search ? "Search Results" : "Popular Movies"}
          </h2>

          {movies.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {movies.map((movie) => (
                <Moviecard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <p className="text-gray-400">No movies found.</p>
          )}
        </div>

        {/* ⏩ Pagination */}
        <div className="flex justify-between px-6 py-8">
          <button
            disabled={page === 1}
            className="px-6 py-2 bg-gray-800 text-white rounded-md font-semibold disabled:opacity-50 hover:bg-gray-700 transition"
            onClick={() => setPage((prev) => prev - 1)}
          >
            ⬅ Prev
          </button>
          <button
            className="px-6 py-2 bg-red-600 text-white rounded-md font-semibold hover:bg-red-700 transition"
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next ➡
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
