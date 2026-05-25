"use client";

import { useState } from "react";
import Link from "next/link";
import { Wand2, Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import LangSwitch from "@/components/LangSwitch";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useI18n();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: t("nav.pdfTools"), href: "/#pdf-tools" },
    { name: t("nav.imageTools"), href: "/#image-tools" },
    { name: t("nav.dataTools"), href: "/#data-tools" },
    { name: t("nav.textTools"), href: "/#utility-tools" },
    { name: t("nav.blog"), href: "/blog" },
    { name: t("nav.about"), href: "/about" },
    { name: t("nav.contact"), href: "/contact" },
    { name: t("nav.privacyPolicy"), href: "/privacy-policy" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-primary-600 dark:text-primary-500 font-bold text-xl flex-shrink-0">
          <Wand2 className="h-6 w-6" />
          <span>FileMagic</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
          <Link href="/about" className="hover:text-primary-600 transition-colors">{t("nav.about")}</Link>
          <Link href="/blog" className="hover:text-primary-600 transition-colors">{t("nav.blog")}</Link>
          <div className="h-4 w-px bg-gray-200 dark:bg-gray-800"></div>          <Link href="/#pdf-tools" className="hover:text-primary-600 transition-colors">{t("nav.pdfTools")}</Link>
          <Link href="/#image-tools" className="hover:text-primary-600 transition-colors">{t("nav.imageTools")}</Link>
          <Link href="/#data-tools" className="hover:text-primary-600 transition-colors">{t("nav.dataTools")}</Link>
          <Link href="/#utility-tools" className="hover:text-primary-600 transition-colors">{t("nav.textTools")}</Link>
          <div className="h-4 w-px bg-gray-200 dark:bg-gray-800"></div>
          <LangSwitch />
        </nav>

        {/* Mobile: LangSwitch + Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <LangSwitch />
          <button
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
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
