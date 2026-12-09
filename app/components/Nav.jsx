"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icons";

const LINKS = [
  { label: "Features", href: "/#features" },
  { label: "Integrations", href: "/integrations" },
  { label: "Compare", href: "/compare" },
  { label: "Tools", href: "/tools" },
  { label: "Benchmarks", href: "/research/high-ticket-sales-benchmarks" },
  { label: "Blog", href: "/blog" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const onChange = (e) => {
      if (!e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className={`nav ${solid || open ? "nav--solid" : ""}`}>
      <div className="container nav__inner">
        <Link href="/" className="nav__logo" aria-label="RevPhlo home">
          <Image src="/logo.png" alt="RevPhlo" width={132} height={26} className="nav__logo-img" priority />
        </Link>
        <nav aria-label="Main" className="nav__links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="nav__link">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nav__right">
          <a href="https://app.revphlo.com" className="btn btn--ghost btn--compact nav__login">
            Login
          </a>
          <Link href="/#book" className="btn btn--primary btn--compact">
            Find Your Data Leaks
            <Icon name="arrow-right" size={16} className="btn__arrow" />
          </Link>
          <button
            ref={triggerRef}
            className="nav__burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" className="nav__menu" hidden={!open}>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="nav__menu-link" onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link href="/about" className="nav__menu-link" onClick={() => setOpen(false)}>
          About
        </Link>
        <a href="https://app.revphlo.com" className="nav__menu-link" onClick={() => setOpen(false)}>
          Login
        </a>
      </nav>
    </header>
  );
}
