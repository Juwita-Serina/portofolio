import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaHome, FaUser, FaEnvelope, FaShoppingBag } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";


export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 font-medium transition-all duration-300 ${
      isActive ? "text-primary border-b-2 border-primary" : "hover:text-primary"
    }`;

  return (
    <nav className="navbar bg-base-100 border-b sticky top-0 z-40 shadow-sm">
      <div className="flex-1">
        <Link to="/" className="ml-7 text-2xl font-bold text-primary">      
          Juwitqe
        </Link>
      </div>

      {/* Menu Desktop */}
      <div className="hidden md:flex space-x-6">
        <NavLink to="/" className={linkClass}>
          <FaHome className="inline-block mr-1" /> Beranda
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          <FaUser className="inline-block mr-1" /> Tentang
        </NavLink>
        <NavLink to="/contact" className={linkClass}>
          <FaEnvelope className="inline-block mr-1" /> Kontak
        </NavLink>
        <NavLink to="/shop" className={linkClass}>
        <FaShoppingBag className="inline-block mr-1" /> Belanja
        </NavLink>
      </div>

      {/* Kanan */}
      <div className="flex items-center gap-2 ml-4">
        <ThemeToggle />
        <Link to="#contact" onClick={() => window.location.href = '/login'} className="btn btn-primary">Cek Cuaca</Link>
        

        {/* Toggle Mobile */}
        <button
          className="btn btn-ghost md:hidden"
          onClick={() => setOpen((v) => !v)}
        > 
          ☰
        </button>
      </div>

      {/* Menu Mobile */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-base-100 shadow-md flex flex-col items-center gap-4 py-4 md:hidden">
          <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
            Beranda
          </NavLink>
          <NavLink
            to="/about"
            className={linkClass}
            onClick={() => setOpen(false)}>Tentang</NavLink>
          <NavLink
            to="/contact"
            className={linkClass}
            onClick={() => setOpen(false)}>Kontak</NavLink>
        </div>
      )}
      
    </nav>
  );
}
