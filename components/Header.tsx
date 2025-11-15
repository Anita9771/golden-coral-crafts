"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { WHATSAPP_NUMBER, DEFAULT_WHATSAPP_MESSAGE } from "@/config/constants";

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Prevent body scroll when mobile menu is open
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isMobileMenuOpen
          ? "bg-white shadow-md"
          : isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-serif font-bold text-coral-700"
            onClick={closeMobileMenu}
          >
            Golden Coral Crafts
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`transition-colors ${
                pathname === "/"
                  ? "text-coral-600 font-semibold"
                  : "text-gray-700 hover:text-coral-600"
              }`}
            >
              Home
            </Link>
            <Link
              href="/gallery"
              className={`transition-colors ${
                pathname === "/gallery"
                  ? "text-coral-600 font-semibold"
                  : "text-gray-700 hover:text-coral-600"
              }`}
            >
              Gallery
            </Link>
            <Link
              href="/contact"
              className={`transition-colors ${
                pathname === "/contact"
                  ? "text-coral-600 font-semibold"
                  : "text-gray-700 hover:text-coral-600"
              }`}
            >
              Contact
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                DEFAULT_WHATSAPP_MESSAGE
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-coral-600 text-white px-6 py-2 rounded-full hover:bg-coral-700 transition-colors"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-coral-700 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Backdrop */}
        {isMobileMenuOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black/50 z-40"
            onClick={closeMobileMenu}
          />
        )}

        {/* Mobile Menu */}
        <div
          className={`md:hidden fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 transform transition-transform duration-300 ease-in-out shadow-2xl ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full pt-20 px-6">
            <Link
              href="/"
              onClick={closeMobileMenu}
              className={`text-2xl font-semibold py-4 border-b border-gray-200 transition-colors ${
                pathname === "/"
                  ? "text-coral-600"
                  : "text-coral-700 hover:text-coral-600"
              }`}
            >
              Home
            </Link>
            <Link
              href="/gallery"
              onClick={closeMobileMenu}
              className={`text-2xl font-semibold py-4 border-b border-gray-200 transition-colors ${
                pathname === "/gallery"
                  ? "text-coral-600"
                  : "text-coral-700 hover:text-coral-600"
              }`}
            >
              Gallery
            </Link>
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className={`text-2xl font-semibold py-4 border-b border-gray-200 transition-colors ${
                pathname === "/contact"
                  ? "text-coral-600"
                  : "text-coral-700 hover:text-coral-600"
              }`}
            >
              Contact
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                DEFAULT_WHATSAPP_MESSAGE
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="mt-4 bg-coral-600 text-white px-6 py-4 rounded-full hover:bg-coral-700 transition-colors text-center font-semibold text-lg"
            >
              Order Now on WhatsApp
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
