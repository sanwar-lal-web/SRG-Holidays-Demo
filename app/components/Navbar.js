"use client";

import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <Link href="/" className="logo">
        SRG <span>HOLIDAYS</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? "nav-links active" : "nav-links"}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
        <Link href="/fleet">Our Fleet</Link>
        <Link href="/contact">Contact</Link>
      </nav>

      <a href="tel:+919649274278" className="nav-call">
        <Phone size={17} /> Call Now
      </a>
    </header>
  );
}