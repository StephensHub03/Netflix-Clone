import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { WatchListContext } from "../context/WatchListContext";
import { Menu, X } from "lucide-react"; // for mobile menu toggle

function Navbar({ setSearch, setPage, search }) {
  const { watchlist } = useContext(WatchListContext);
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 bg-black bg-opacity-70 z-50">
      {/* Logo */}
      <div className="flex items-center">
        <Link to="/" className="text-red-600 font-extrabold text-2xl">
          NETFLIX
        </Link>
      </div>

      {/* 🔍 Search Bar (Desktop only) */}
      <div className="hidden md:block w-1/3">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}   // ✅ controlled input
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full px-3 py-2 rounded-md bg-gray-900 bg-opacity-70 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center space-x-6 text-white text-sm font-medium">
        <li>
          <Link to="/" className="hover:text-gray-400 transition">
            Home
          </Link>
        </li>
        <li>
          <Link to="/watchlist" className="hover:text-gray-400 transition">
            My List ({watchlist.length})
          </Link>
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <div className="md:hidden text-white cursor-pointer">
        {open ? (
          <X onClick={() => setOpen(false)} />
        ) : (
          <Menu onClick={() => setOpen(true)} />
        )}
      </div>

      {/* Mobile Menu Drawer */}
      {open && (
        <div className="absolute top-16 right-6 bg-black bg-opacity-90 rounded-lg shadow-lg p-4 space-y-4 md:hidden">
          {/* 🔍 Search in Mobile Menu */}
          <input
            type="text"
            placeholder="Search movies..."
            value={search}   // ✅ controlled input
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full px-3 py-2 rounded-md bg-gray-900 bg-opacity-70 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600 mb-4"
          />
          <Link
            to="/"
            className="block text-white hover:text-gray-400"
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/watchlist"
            className="block text-white hover:text-gray-400"
            onClick={() => setOpen(false)}
          >
            My List ({watchlist.length})
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
