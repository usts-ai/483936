import React from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGavel,
  faEnvelope,
  faPhone,
  faLocationDot,
  faHeart,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

const footerLinks = {
  plateforme: [
    { label: "Comment \u00e7a marche", href: "#fonctionnement" },
    { label: "Ench\u00e8res en direct", href: "#encheres" },
    { label: "Cat\u00e9gories", href: "#categories" },
    { label: "R\u00e9sultats des ventes", href: "#" },
  ],
  support: [
    { label: "Centre d\u2019aide", href: "#" },
    { label: "Conditions g\u00e9n\u00e9rales", href: "#" },
    { label: "Politique de confidentialit\u00e9", href: "#" },
    { label: "FAQ", href: "#" },
  ],
  entreprise: [
    { label: "\u00c0 propos", href: "#" },
    { label: "Carri\u00e8res", href: "#" },
    { label: "Presse", href: "#" },
    { label: "Contact", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#050510", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter */}
        <div className="py-12" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-bold text-xl mb-2">
                Restez inform\u00e9
              </h3>
              <p style={{ color: "rgba(255,255,255,0.45)" }}>
                Recevez les derni\u00e8res ench\u00e8res et offres exclusives.
              </p>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="Votre adresse e-mail"
                className="flex-1 md:w-80 px-5 py-3 rounded-full text-white text-sm focus:outline-none transition-colors"
                style={{
                  backgroundColor: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(230,57,70,0.5)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")
                }
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 text-white font-semibold rounded-full"
                style={{ background: "linear-gradient(90deg, #E63946, #FF6B35)" }}
              >
                <FontAwesomeIcon icon={faArrowRight} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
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
            </div>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              La plateforme de r\u00e9f\u00e9rence pour les ench\u00e8res en
              ligne. Des objets d\u2019exception \u00e0 port\u00e9e de clic.
            </p>
            <div className="space-y-2">
              {[
                { icon: faEnvelope, text: "contact@adn-encheres.fr", href: "mailto:contact@adn-encheres.fr" },
                { icon: faPhone, text: "+33 1 23 45 67 89", href: "tel:+33123456789" },
                { icon: faLocationDot, text: "Paris, France", href: "#accueil" },
              ].map((item) => (
                <a
                  key={item.text}
                  href={item.href}
                  className="flex items-center gap-2 text-sm transition-colors"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.7)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.4)")
                  }
                >
                  <FontAwesomeIcon icon={item.icon} className="w-4" />
                  {item.text}
                </a>
              ))}
            </div>
          </div>

          {/* Plateforme */}
          <div>
            <h4 className="text-white font-semibold mb-4">Plateforme</h4>
            <ul className="space-y-2">
              {footerLinks.plateforme.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition-all inline-block"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "rgba(255,255,255,0.7)";
                      e.currentTarget.style.transform = "translateX(4px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "rgba(255,255,255,0.4)";
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition-all inline-block"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "rgba(255,255,255,0.7)";
                      e.currentTarget.style.transform = "translateX(4px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "rgba(255,255,255,0.4)";
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <h4 className="text-white font-semibold mb-4">Entreprise</h4>
            <ul className="space-y-2">
              {footerLinks.entreprise.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition-all inline-block"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "rgba(255,255,255,0.7)";
                      e.currentTarget.style.transform = "translateX(4px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "rgba(255,255,255,0.4)";
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>
            &copy; 2026 ADN Ench\u00e8res. Tous droits r\u00e9serv\u00e9s.
          </p>
          <p
            className="text-sm flex items-center gap-1"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            Fait avec{" "}
            <FontAwesomeIcon icon={faHeart} className="text-xs" style={{ color: "#E63946" }} />{" "}
            en France
          </p>
        </div>
      </div>
    </footer>
  );
}
