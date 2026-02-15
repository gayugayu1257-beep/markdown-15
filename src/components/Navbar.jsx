import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setIsAdmin(localStorage.getItem("isAdmin") === "true");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    setIsAdmin(false);
    navigate("/");
  };

  return (
    <nav className="nav">
      <div className="nav-inner">
        <h2 className="logo">MD Blog</h2>

        {/* HAMBURGER */}
        <div
          className={`hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </div>

        <ul className={`nav-links ${open ? "open" : ""}`}>
          <li>
            <Link to="/" onClick={() => setOpen(false)}>
              Home
            </Link>
          </li>

          {isAdmin && (
            <li>
              <Link to="/editor" onClick={() => setOpen(false)}>
                Write
              </Link>
            </li>
          )}

          <li>
            <Link to="/category/react" onClick={() => setOpen(false)}>
              React
            </Link>
          </li>

          <li>
            <Link to="/category/css" onClick={() => setOpen(false)}>
              CSS
            </Link>
          </li>

          {!isAdmin && (
            <li>
              <Link to="/login" className="login-btn">
                Login
              </Link>
            </li>
          )}

          {isAdmin && (
            <li>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
