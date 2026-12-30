import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

function NavItem({ to, label }) {
  return (
    <NavLink to={to} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
      {label}
    </NavLink>
  );
}

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeCount = useSelector(state => state.tasks.tasks.filter(t => !t.completed).length);

  return (
    <>
      <div className={dark ? "navbar-wrapper dark" : "navbar-wrapper"}>
        <header className="navbar">
          <Link to="/" className="logo">📆TaskFlow</Link>
          <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
          <nav className={menuOpen ? "nav open" : "nav"}>
            <NavItem to="/" label="Dashboard" />
            <NavItem to="/add" label={`Ajouter (${activeCount})`} />
            <button className="theme-btn" onClick={() => setDark(!dark)}>
              {dark ? "☀️" : "🌙"}
            </button>
          </nav>
        </header>
      </div>
      <style>{dark ? "body { background: #1e1e2e; color: #eee; }" : ""}</style>
    </>
  );
}