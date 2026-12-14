import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";
// import "../farmpal.css";
const links = [
  ["Home", "/"],
  ["Chat", "/chat"],
  ["Contact-expert", "/contact-expert"],
  ["Inventory", "/inventory"],
  ["Weather", "/weather"],
];
export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const closeMenu = () => setIsMenuOpen(false);
  async function handleLogout() {
    await logout();
    closeMenu();
    navigate("/login");
  }
  const linkClass = ({ isActive }) =>
    `font-label text-label-lg py-1 hover:text-light-primary ${isActive ? "text-light-primary border-b-2 border-amber-gold" : "text-light-on-surface-variant"}`;
  const navLinks = links.map(([label, to]) => (
    <NavLink
      key={to}
      to={to}
      end={to === "/"}
      onClick={closeMenu}
      className={linkClass}
    >
      {label}
    </NavLink>
  ));
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-light-outline-variant font-body">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <Link
          aria-label="FarmPal Home"
          className="flex items-center gap-gutter-sm shrink-0"
          to="/"
        >
          <img
            src="/farmpal-logo.png"
            alt="FarmPal logo"
            className="w-12 h-12 object-contain rounded-full bg-white p-1"
          />
          <span className="font-headline text-headline-md text-light-primary tracking-tight">
            FarmPal
          </span>
        </Link>
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          {navLinks}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <button
              onClick={handleLogout}
              className="text-light-primary font-label text-label-lg"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden sm:inline-flex px-4 py-2.5 rounded-full text-light-primary font-label text-label-lg hover:bg-light-secondary-container"
              >
                Login
              </Link>
              <Link
                to="/#roles"
                onClick={closeMenu}
                className="hidden sm:inline-flex px-6 py-2.5 rounded-full bg-light-primary text-white font-label text-label-lg hover:bg-light-primary-container"
              >
                Get Started
              </Link>
            </>
          )}
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMenuOpen((v) => !v)}
            className="lg:hidden text-light-primary p-2"
          >
            <span className="material-symbols-outlined">
              {isMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="lg:hidden flex flex-col items-start gap-4 px-6 py-5 border-t border-light-outline-variant"
        >
          {navLinks}
          {!user && (
            <>
              <Link to="/login" onClick={closeMenu}>
                Login
              </Link>
              <Link to="/#roles" onClick={closeMenu}>
                Get Started
              </Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
