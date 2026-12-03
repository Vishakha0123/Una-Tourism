import { useState, useEffect } from "react";
import "./Navbar.css";

const links = [
  ["about", "About"], ["places", "Places"], ["culture", "Culture"],
  ["stay", "Stay"], ["plan", "Plan"], ["map", "Map"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className={`navbar ${scrolled || open ? "scrolled" : ""}`}>
      <a className="brand" href="#top" onClick={() => setOpen(false)}>
        <img src="/images/logo.jpg" alt="" />
        <span>Una Tourism</span>
      </a>
      <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
        <ul>
          {links.map(([id, label]) => (
            <li key={id} className={active === id ? "active" : ""}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}