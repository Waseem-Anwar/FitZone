import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Dumbbell,
  Menu,
  X,
  ArrowUpRight,
  LogOut,
  UserCircle,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "./context/AuthContext";
export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const links = [
    ["Home", "/"],
    ["About Us", "/about"],
    ["Programs", "/programs"],
    ["Membership", "/membership"],
    ["Trainers", "/trainers"],
    ["Contact", "/contact"],
  ];
  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <Link className="brand" to="/">
          <Dumbbell />
          <span>
            FIT<span>ZONE</span>
            <small>TRAIN · TRANSFORM · THRIVE</small>
          </span>
        </Link>
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${open ? "show" : ""}`}>
          {links.map(([t, p]) => (
            <NavLink key={p} to={p} onClick={() => setOpen(false)}>
              {t}
            </NavLink>
          ))}
        </div>
        <div className="nav-actions">
          {user ? (
            <>
              <Link
                className="login-link"
                to={user.role === "admin" ? "/admin" : "/dashboard"}
              >
                <UserCircle size={17} /> Dashboard
              </Link>
              <button
                className="btn btn-small btn-outline"
                onClick={() => {
                  logout();
                  nav("/");
                }}
              >
                <LogOut size={15} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link className="login-link" to="/login">
                Login
              </Link>
              <Link className="btn btn-small" to="/register">
                Join Now <ArrowUpRight size={16} />
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link className="brand" to="/">
          <Dumbbell />
          <span>
            FIT<span>ZONE</span>
            <small>TRAIN · TRANSFORM · THRIVE</small>
          </span>
        </Link>
        <p>© {new Date().getFullYear()} FitZone. All rights reserved.</p>
        <div>
          <Link to="/membership">Membership</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
export function SectionTitle({ eyebrow, title, accent, sub }) {
  return (
    <div className="section-title">
      <span>{eyebrow || "FITZONE"}</span>
      <h2>
        {title} <em>{accent}</em>
      </h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}
export function Loader() {
  return <div className="loader">Loading FitZone...</div>;
}
export function Notice({ message, type = "success" }) {
  return message ? <div className={`notice ${type}`}>{message}</div> : null;
}
