"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { navItems, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="site-header">
        <Link className="logo" href="/" onClick={() => setOpen(false)}>
          {site.name}
        </Link>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(true)}
        >
          MENU
        </button>
      </header>

      {open ? (
        <div className="menu-overlay" id={menuId} role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="menu-overlay-top">
            <button className="close-btn" type="button" onClick={() => setOpen(false)}>
              CLOSE
            </button>
          </div>
          <nav className="menu-links">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </>
  );
}
