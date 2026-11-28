import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { config, waLink } from "../config.js";

const links = [
  ["/", "Home"],
  ["/vehicles", "Buy"],
  ["/sell", "Sell"],
  ["/about", "About"],
];

export default function Layout() {
  const { pathname } = useLocation();
  // useEffect(() => window.scrollTo(0, 0), [pathname]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Every listing checked by our team before it goes live</span>
          <a href={waLink("Hello, I have a question.")} target="_blank" rel="noreferrer">
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">{config.short}</span>
            <span className="brand-name">{config.name}</span>
          </Link>
          <nav className="nav" aria-label="Main">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}>
                {label}
              </NavLink>
            ))}
          </nav>
          <Link to="/sell" className="btn btn-outline btn-sm header-cta">
            Sell your vehicle
          </Link>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <strong>{config.name}</strong>
            <p>{config.tagline}</p>
            <p>{config.region}</p>
          </div>
          <div>
            <strong>Buy</strong>
            <Link to="/vehicles">All vehicles</Link>
            <Link to="/vehicles">New arrivals</Link>
          </div>
          <div>
            <strong>Company</strong>
            <Link to="/sell">Sell your vehicle</Link>
            <Link to="/about">About us</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
          <div>
            <strong>Connect</strong>
            <a href={waLink("Hello, I have a question.")} target="_blank" rel="noreferrer">WhatsApp</a>
            {Object.entries(config.social)
              .filter(([, url]) => url)
              .map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noreferrer" style={{ textTransform: "capitalize" }}>
                  {name}
                </a>
              ))}
          </div>
        </div>
        <div className="container footer-bottom">© {new Date().getFullYear()} {config.name}. All rights reserved.</div>
      </footer>
    </>
  );
}
