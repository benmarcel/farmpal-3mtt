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
          <svg
            aria-hidden="true"
            className="w-12 h-12 shrink-0"
            fill="none"
            viewBox="0 0 64 64"
          >
            <circle
              cx="32"
              cy="32"
              fill="#FFFFFF"
              r="30"
              stroke="#004C22"
              strokeWidth="2.5"
            ></circle>
            <circle cx="32" cy="32" fill="#F1F5ED" r="25"></circle>
            {/* Wheat stalks & botanical leaves */}
            <path
              d="M32 12V46"
              stroke="#166534"
              strokeLinecap="round"
              strokeWidth="2.2"
            ></path>
            <path
              d="M24 18C24 22 27 25 32 25C32 20 29 17 24 18Z"
              fill="#84CC16"
            ></path>
            <path
              d="M40 18C40 22 37 25 32 25C32 20 35 17 40 18Z"
              fill="#166534"
            ></path>
            <path
              d="M22 26C22 30 26 32 32 32C32 27 28 24 22 26Z"
              fill="#D97706"
            ></path>
            <path
              d="M42 26C42 30 38 32 32 32C32 27 36 24 42 26Z"
              fill="#D97706"
            ></path>
            {/* FARMPAL banner */}
            <rect
              fill="#004C22"
              height="14"
              rx="3"
              width="50"
              x="7"
              y="29"
            ></rect>
            <text
              fill="#FFFFFF"
              fontFamily="Instrument Sans, sans-serif"
              fontSize="9.5"
              fontWeight="700"
              letterSpacing="0.8"
              textAnchor="middle"
              x="32"
              y="39"
            >
              FARMPAL
            </text>
          </svg>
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
