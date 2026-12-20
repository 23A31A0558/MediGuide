import { demo } from "./demo";
import React, { useState } from "react";
export const sections = {
  home: "Home",
  departments: "Departments",
  doctors: "Doctors",
  routes: "Directions",
  information: "Visitor info",
  faqs: "FAQs",
  feedback: "Feedback",
};
const paths = {
  departments: "M3 21h18M5 21V4h14v17M10 21v-5h4v5M9 9h6M12 6v6",
  doctors:
    "M4 3v6a5 5 0 0 0 10 0V3M3 3h3M12 3h3M9 14v2a5 5 0 0 0 10 0v-3M21.5 10.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0",
  routes:
    "M12 22s8-8 8-13a8 8 0 0 0-16 0c0 5 8 13 8 13ZM15 9a3 3 0 1 0-6 0 3 3 0 1 0 6 0",
  information: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.2",
  faqs: "M21 14a4 4 0 0 1-4 4H9l-6 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4ZM8 11h.1M12 11h.1M16 11h.1",
  feedback: "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  admin: "M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3M12 14v3",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
};
export function Icon({ name }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
function Brand() {
  return (
    <a className="brand" href="#home">
      <span className="logo">+</span>
      <span>
        MediGuide<small>Willow Park Hospital</small>
      </span>
    </a>
  );
}
export function Navbar({ page }) {
  const [open, set] = useState(false);
  return (
    <header>
      <div
        className="wrap bar"
        onClick={(e) => {
          if (e.target.closest("a")) set(false);
        }}
      >
        <Brand />
        <button
          className="menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          Menu ☰
        </button>
        <nav className={open ? "open" : ""}>
          {Object.entries(sections).filter(([k]) => !demo || k !== "feedback").map(([key, title]) => (
            <a
              key={key}
              aria-current={key === page ? "page" : undefined}
              href={"#" + key}
            >
              {title}
            </a>
          ))}
        </nav>
        {!demo && <a className="adminLink" href="#admin">
          <Icon name="admin" />
          Admin
        </a>}
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap bar">
        <Brand />
        <small>Fictional hospital · Visitor guidance only</small>
        {demo ? <a href="#routes">Directions →</a> : <a href="#feedback">Share feedback →</a>}
      </div>
    </footer>
  );
}
export function SearchBar({ value, onChange, label }) {
  return (
    <div className="search">
      <Icon name="search" />
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
export function Notice({ error }) {
  return error ? (
    <p role="alert" className="error">
      {error}
    </p>
  ) : null;
}
