import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark, faGavel } from "@fortawesome/free-solid-svg-icons";

const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Ench\u00e8res", href: "#encheres" },
  { label: "Cat\u00e9gories", href: "#categories" },
  { label: "Fonctionnement", href: "#fonctionnement" },
  { label: "T\u00e9moignages", href: "#temoignages" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3"
            : "py-5"
        }`}
        style={{
          backgroundColor: scrolled ? "rgba(10,10,26,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.3)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <motion.a
            href="#accueil"
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #E63946, #FFD700)" }}
            >
              <FontAwesomeIcon icon={faGavel} className="text-white text-lg" />
            </div>
            <span
              className="text-xl font-bold"
              style={{
                background: "linear-gradient(90deg, #E63946, #FFD700)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              ADN Ench\u00e8res
            </span>
          </motion.a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative text-sm font-medium transition-colors"
                style={{ color: "rgba(255,255,255,0.65)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "rgba(255,255,255,0.65)")
                }
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 right-0 h-0.5 origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100"
                  style={{ background: "linear-gradient(90deg, #E63946, #FFD700)" }}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:block px-6 py-2.5 text-white font-semibold rounded-full text-sm"
              style={{
                background: "linear-gradient(90deg, #E63946, #FF6B35)",
                boxShadow: "0 8px 24px rgba(230,57,70,0.3)",
              }}
            >
              Rejoindre
            </motion.button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2"
            >
              <FontAwesomeIcon
                icon={mobileOpen ? faXmark : faBars}
                className="text-xl"
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 lg:hidden"
            style={{ backgroundColor: "rgba(10,10,26,0.97)", backdropFilter: "blur(20px)" }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-semibold transition-colors"
                style={{ color: "rgba(255,255,255,0.8)" }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileOpen(false)}
              className="px-8 py-3 text-white font-semibold rounded-full text-lg"
              style={{ background: "linear-gradient(90deg, #E63946, #FF6B35)" }}
            >
              Rejoindre
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
