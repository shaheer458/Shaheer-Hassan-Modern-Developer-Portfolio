"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    const handleScroll = () => setIsScrolled(window.scrollY > 20);

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = ["Home", "About", "Projects", "Skills", "Contact"];

  return (
    <header
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 100,
        background: isScrolled
          ? "linear-gradient(135deg, #02213fff, #0c316dff, #000207ff)"
          : "linear-gradient(135deg, #02213fff, #0c316dff, #000207ff)",
        color: "#fff",
        transition: "all 0.3s ease-in-out",
        boxShadow: isScrolled
          ? "0 4px 14px rgba(0,0,0,0.45)"
          : "0 2px 10px rgba(0,0,0,0.25)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "1rem 1.5rem",
        }}
      >
        {/* Mobile Menu Icon */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              fontSize: "1.8rem",
              color: "#22d3ee",
              background: "none",
              border: "none",
              cursor: "pointer",
              position: "absolute",
              left: "1.5rem",
            }}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        )}

        {/* Desktop Navigation */}
        {!isMobile && (
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "2.5rem",
            }}
          >
            {navItems.map((item) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                style={{
                  padding: "0.5rem 1rem",
                  color: "#fff",
                  fontWeight: 500,
                  textDecoration: "none",
                  fontSize: "1.2rem",
                  letterSpacing: "0.5px",
                  transition: "color 0.3s ease, transform 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#22d3ee";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#fff";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {item}
              </Link>
            ))}
          </nav>
        )}
      </div>

      {/* Mobile Dropdown */}
      {isMobile && menuOpen && (
        <div
          style={{
            background: "linear-gradient(135deg, #02213fff, #0c316dff, #000207ff)",
            padding: "1.2rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
            boxShadow: "0 6px 18px rgba(0,0,0,0.6)",
          }}
        >
          {navItems.map((item) => (
            <Link
              key={item}
              href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              style={{
                color: "#fff",
                fontWeight: 500,
                textDecoration: "none",
                fontSize: "1.1rem",
                letterSpacing: "0.4px",
                transition: "color 0.3s ease",
              }}
              onClick={() => setMenuOpen(false)}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#22d3ee")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
