"use client";

import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const links = ["About", "Research", "Publications", "Experience", "Projects", "Skills", "Contact"].map((label) => ({
  label,
  id: label.toLowerCase(),
}));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const line = window.innerHeight * 0.35;
      let id = "";
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= line) id = l.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) id = "contact";
      setCurrent(id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="bar" data-solid={scrolled || open}>
      <div className="wrap h-16 flex items-center justify-between">
        <a href="#hero" aria-label="IJ. Back to top" className="text-xl font-extrabold py-2" onClick={() => setOpen(false)}>
          IJ.
        </a>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden lg:flex items-center">
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} aria-current={current === l.id ? "true" : undefined}>
                {l.label}
              </a>
            ))}
          </nav>
          <button type="button" onClick={toggle} aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"} className="icon-btn">
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            type="button"
            className="icon-btn lg:hidden -mr-2"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="lg:hidden wrap grid grid-cols-2 pb-5">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="!px-0 !text-lg">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
