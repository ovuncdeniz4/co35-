"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function FloatingContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector(".site-footer");

    function onScroll() {
      const pastHero = window.scrollY > 280;
      const footerTop = footer?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const footerInView = footerTop < window.innerHeight - 24;
      setVisible(pastHero && !footerInView);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <Link className={`float-contact${visible ? " is-visible" : ""}`} href="/#contact">
      Get in touch
    </Link>
  );
}
