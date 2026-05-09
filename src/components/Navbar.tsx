"use client";

import { useState } from "react";
import Link from "next/link";
import { Wand2, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: "PDF Tools", href: "/#pdf-tools" },
    { name: "Image Tools", href: "/#image-tools" },
    { name: "Data Tools", href: "/#data-tools" },
    { name: "Text Tools", href: "/#utility-tools" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Privacy Policy", href: "/privacy-policy" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-primary-600 dark:text-primary-500 font-bold text-xl">
          <Wand2 className="h-6 w-6" />
          <span>FileMagic</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
          <Link href="/about" className="hover:text-primary-600 transition-colors">About</Link>
          <div className="h-4 w-px bg-gray-200 dark:bg-gray-800"></div>
          <Link href="/#pdf-tools" className="hover:text-primary-600 transition-colors">PDF Tools</Link>
          <Link href="/#image-tools" className="hover:text-primary-600 transition-colors">Image Tools</Link>
          <Link href="/#data-tools" className="hover:text-primary-600 transition-colors">Data Tools</Link>
          <Link href="/#utility-tools" className="hover:text-primary-600 transition-colors">Text Tools</Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg transition-colors"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 py-4 px-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block py-2.5 px-4 text-base font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 hover:text-primary-600 rounded-xl transition-all"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
