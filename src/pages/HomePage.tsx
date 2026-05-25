import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faFire,
  faArrowRight,
  faArrowDown,
  faStar,
  faQuoteLeft,
  faShield,
  faBolt,
  faGavel,
} from "@fortawesome/free-solid-svg-icons";
import {
  liveAuctions,
  categories,
  testimonials,
  howItWorks,
  stats,
} from "../data/mockData";

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ────────────────── Countdown Timer ────────────────── */

function CountdownTimer({ endTime }: { endTime: Date }) {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const update = () => {
      const diff = endTime.getTime() - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <div className="flex items-center gap-1 font-mono text-sm">
      {[timeLeft.h, timeLeft.m, timeLeft.s].map((v, i) => (
        <React.Fragment key={i}>
          {i > 0 && (
            <span style={{ color: "rgba(255,255,255,0.3)" }}>:</span>
          )}
          <span
            className="px-2 py-0.5 rounded font-bold"
            style={{ backgroundColor: "rgba(230,57,70,0.15)", color: "#E63946" }}
          >
            {pad(v)}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}

/* ────────────────── Animated Counter ────────────────── */

function AnimatedCounter({
  end,
  suffix,
  start,
}: {
  end: number;
  suffix: string;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let current = 0;
    const increment = end / 120;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [start, end]);

  return (
    <span>
      {count.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}

/* ═══════════════════════ HERO ═══════════════════════ */

function HeroSection() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 200]);
  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const contentY = useTransform(scrollY, [0, 400], [0, 80]);

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#0A0A1A" }}
    >
      {/* BG image + parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -top-20">
        <img
          src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1920&q=80"
          alt=""
          className="w-full h-[120%] object-cover"
          style={{ opacity: 0.15 }}
        />
      </motion.div>

      {/* Gradient overlays */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, #0A0A1A, transparent 40%, transparent 60%, #0A0A1A)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to right, rgba(10,10,26,0.85), transparent)",
        }}
      />

      {/* Animated gradient orbs */}
      <motion.div
        className="absolute rounded-full"
        style={{
          top: "20%",
          left: "10%",
          width: 500,
          height: 500,
          background: "rgba(230,57,70,0.08)",
          filter: "blur(120px)",
        }}
        animate={{ x: [0, 60, 0], y: [0, -40, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          bottom: "20%",
          right: "10%",
          width: 400,
          height: 400,
          background: "rgba(255,215,0,0.08)",
          filter: "blur(120px)",
        }}
        animate={{ x: [0, -50, 0], y: [0, 50, 0], scale: [1, 0.8, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 600,
          height: 600,
          background: "rgba(0,180,216,0.05)",
          filter: "blur(150px)",
        }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 max-w-5xl mx-auto px-4 text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{
            backgroundColor: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(8px)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: "#4CAF50" }}
          />
          <span className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>
            Plateforme d&#39;ench\u00e8res en direct
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          <span className="text-white">D\u00e9couvrez l&#39;Art des</span>
          <br />
          <span
            style={{
              background: "linear-gradient(90deg, #E63946, #FF6B35, #FFD700)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Ench\u00e8res en Ligne
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: "rgba(255,255,255,0.55)" }}
        >
          Rejoignez ADN Ench\u00e8res et participez \u00e0 des ventes exclusives
          d&#39;objets d&#39;exception. Art, montres, bijoux, automobiles
          &mdash; ench\u00e9rissez en temps r\u00e9el.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 text-white font-bold rounded-full text-lg flex items-center gap-3"
            style={{
              background: "linear-gradient(90deg, #E63946, #FF6B35)",
              boxShadow: "0 8px 32px rgba(230,57,70,0.35)",
            }}
          >
            Explorer les ench\u00e8res
            <FontAwesomeIcon icon={faArrowRight} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 text-white font-semibold rounded-full text-lg transition-colors"
            style={{
              border: "1px solid rgba(255,255,255,0.2)",
              backdropFilter: "blur(8px)",
            }}
          >
            Comment \u00e7a marche
          </motion.button>
        </motion.div>

        {/* Mini stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-wrap justify-center gap-8 sm:gap-12 mt-16"
        >
          {[
            { value: "15K+", label: "Objets vendus" },
            { value: "8K+", label: "Membres actifs" },
            { value: "98%", label: "Satisfaction" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white">
                {s.value}
              </div>
              <div className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 z-10"
        style={{ transform: "translateX(-50%)" }}
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          <span className="text-xs uppercase tracking-widest">D\u00e9filer</span>
          <FontAwesomeIcon icon={faArrowDown} className="text-sm" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════ LIVE AUCTIONS ═══════════════════ */

function LiveAuctionsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="encheres"
      ref={ref}
      className="py-20 sm:py-28 relative"
      style={{ backgroundColor: "#0A0A1A" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4"
            style={{
              backgroundColor: "rgba(230,57,70,0.1)",
              border: "1px solid rgba(230,57,70,0.2)",
            }}
          >
            <FontAwesomeIcon icon={faFire} className="text-xs" style={{ color: "#E63946" }} />
            <span className="text-sm font-medium" style={{ color: "#E63946" }}>
              En direct
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ench\u00e8res en{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #E63946, #FFD700)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Direct
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg" style={{ color: "rgba(255,255,255,0.45)" }}>
            D\u00e9couvrez nos ench\u00e8res les plus populaires du moment et
            placez vos offres en temps r\u00e9el.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {liveAuctions.map((auction, index) => (
            <motion.div
              key={auction.id}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group rounded-2xl overflow-hidden transition-all duration-300"
              style={{
                backgroundColor: "rgba(17,17,39,0.8)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(230,57,70,0.3)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(230,57,70,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={auction.image}
                  alt={auction.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(17,17,39,1) 0%, transparent 60%)",
                  }}
                />
                {auction.isHot && (
                  <div
                    className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full text-white text-xs font-bold"
                    style={{ backgroundColor: "#E63946" }}
                  >
                    <FontAwesomeIcon icon={faFire} />
                    Populaire
                  </div>
                )}
                <div
                  className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: "rgba(0,0,0,0.5)",
                    backdropFilter: "blur(8px)",
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  {auction.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-white font-bold text-lg mb-3 transition-colors group-hover:text-[#FFD700]">
                  {auction.title}
                </h3>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span
                      className="text-xs uppercase tracking-wider"
                      style={{ color: "rgba(255,255,255,0.35)" }}
                    >
                      Ench\u00e8re actuelle
                    </span>
                    <div className="font-bold text-xl" style={{ color: "#FFD700" }}>
                      {auction.currentBid.toLocaleString("fr-FR")}&nbsp;\u20ac
                    </div>
                  </div>
                  <CountdownTimer endTime={auction.endTime} />
                </div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "rgba(255,255,255,0.35)" }}
                  >
                    <FontAwesomeIcon icon={faUsers} />
                    <span>{auction.participants} ench\u00e9risseurs</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-2 text-white font-semibold rounded-full text-sm"
                    style={{
                      background: "linear-gradient(90deg, #E63946, #FF6B35)",
                      boxShadow: "0 4px 16px rgba(230,57,70,0.25)",
                    }}
                  >
                    Ench\u00e9rir
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 text-white font-semibold rounded-full flex items-center gap-2 mx-auto transition-colors"
            style={{ border: "1px solid rgba(255,255,255,0.2)" }}
          >
            Voir toutes les ench\u00e8res
            <FontAwesomeIcon icon={faArrowRight} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════ CATEGORIES ═══════════════════ */

function CategoriesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="categories"
      ref={ref}
      className="py-20 sm:py-28 relative"
      style={{ backgroundColor: "#111127" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Nos{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #FFD700, #FF6B35)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Cat\u00e9gories
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg" style={{ color: "rgba(255,255,255,0.45)" }}>
            Explorez notre s\u00e9lection diversifi\u00e9e d&#39;objets
            d&#39;exception r\u00e9partis en cat\u00e9gories soigneusement
            organis\u00e9es.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6"
        >
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative h-48 sm:h-64 rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 transition-all duration-500"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
                }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "rgba(230,57,70,0.35)" }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <h3 className="text-white font-bold text-lg sm:text-xl mb-1">
                  {cat.name}
                </h3>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                  {cat.count} articles disponibles
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════ HOW IT WORKS ═══════════════════ */

function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="fonctionnement"
      ref={ref}
      className="py-20 sm:py-28 relative overflow-hidden"
      style={{ backgroundColor: "#0A0A1A" }}
    >
      {/* Decorative blurs */}
      <div
        className="absolute rounded-full"
        style={{
          top: 0,
          right: 0,
          width: 500,
          height: 500,
          background: "rgba(230,57,70,0.04)",
          filter: "blur(200px)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          bottom: 0,
          left: 0,
          width: 400,
          height: 400,
          background: "rgba(255,215,0,0.04)",
          filter: "blur(200px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Comment \u00e7a{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #E63946, #FFD700)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              fonctionne
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg" style={{ color: "rgba(255,255,255,0.45)" }}>
            Participer \u00e0 une ench\u00e8re n&#39;a jamais \u00e9t\u00e9
            aussi simple. Suivez ces quatre \u00e9tapes.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {howItWorks.map((step, index) => (
            <motion.div
              key={step.id}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative text-center group"
            >
              {index < howItWorks.length - 1 && (
                <div
                  className="hidden lg:block absolute top-12 w-full h-px"
                  style={{
                    left: "60%",
                    background:
                      "linear-gradient(to right, rgba(230,57,70,0.3), transparent)",
                  }}
                />
              )}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-24 h-24 mx-auto mb-6 rounded-2xl flex items-center justify-center transition-colors duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(230,57,70,0.15), rgba(255,215,0,0.15))",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <span
                  className="text-3xl font-bold"
                  style={{
                    background: "linear-gradient(90deg, #E63946, #FFD700)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {step.number}
                </span>
              </motion.div>
              <h3 className="text-white font-bold text-xl mb-3">{step.title}</h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════ STATS ═══════════════════ */

function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-20 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #E63946, #FF6B35, #FFD700)" }}
      />
      <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.15)" }} />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full"
        style={{
          top: -80,
          right: -80,
          width: 320,
          height: 320,
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full"
        style={{
          bottom: -80,
          left: -80,
          width: 240,
          height: 240,
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  start={isInView}
                />
              </div>
              <div className="font-medium" style={{ color: "rgba(255,255,255,0.8)" }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ TESTIMONIALS ═══════════════════ */

function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="temoignages"
      ref={ref}
      className="py-20 sm:py-28"
      style={{ backgroundColor: "#111127" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ce que disent nos{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #FFD700, #FF6B35)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              membres
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg" style={{ color: "rgba(255,255,255,0.45)" }}>
            D\u00e9couvrez les t\u00e9moignages de nos utilisateurs satisfaits.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="rounded-2xl p-6 sm:p-8 transition-all duration-300"
              style={{
                backgroundColor: "rgba(26,26,46,0.8)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,215,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
              }}
            >
              <FontAwesomeIcon
                icon={faQuoteLeft}
                className="text-3xl mb-4"
                style={{ color: "rgba(230,57,70,0.3)" }}
              />
              <p className="leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.65)" }}>
                {t.text}
              </p>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <FontAwesomeIcon
                    key={i}
                    icon={faStar}
                    className="text-sm"
                    style={{ color: "#FFD700" }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                  style={{ boxShadow: "0 0 0 2px rgba(230,57,70,0.3)" }}
                />
                <div>
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════ CTA ═══════════════════ */

function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      className="py-20 sm:py-28 relative overflow-hidden"
      style={{ backgroundColor: "#0A0A1A" }}
    >
      <div
        className="absolute rounded-full"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 800,
          height: 800,
          background: "rgba(230,57,70,0.04)",
          filter: "blur(200px)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-4 text-center relative"
      >
        <div
          className="p-8 sm:p-12 md:p-16 rounded-3xl relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #111127, #1A1A2E)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {/* Glow corners */}
          <div
            className="absolute rounded-full"
            style={{
              top: -40,
              left: -40,
              width: 160,
              height: 160,
              background: "rgba(230,57,70,0.1)",
              filter: "blur(80px)",
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              bottom: -40,
              right: -40,
              width: 160,
              height: 160,
              background: "rgba(255,215,0,0.1)",
              filter: "blur(80px)",
            }}
          />

          <div className="relative">
            <div
              className="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #E63946, #FFD700)" }}
            >
              <FontAwesomeIcon icon={faGavel} className="text-white text-2xl" />
            </div>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Pr\u00eat \u00e0 ench\u00e9rir ?
            </h2>
            <p
              className="text-lg max-w-xl mx-auto mb-8"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              Inscrivez-vous gratuitement et acc\u00e9dez \u00e0 des milliers
              d&#39;objets d&#39;exception. Votre prochaine acquisition vous
              attend.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 text-white font-bold rounded-full text-lg"
                style={{
                  background: "linear-gradient(90deg, #E63946, #FF6B35)",
                  boxShadow: "0 8px 32px rgba(230,57,70,0.35)",
                }}
              >
                Cr\u00e9er un compte gratuitement
              </motion.button>
              <div
                className="flex items-center gap-4 text-sm"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                <span className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faShield} />
                  S\u00e9curis\u00e9
                </span>
                <span className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faBolt} />
                  Instantan\u00e9
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════ HOMEPAGE ═══════════════════ */

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <LiveAuctionsSection />
      <CategoriesSection />
      <HowItWorksSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  );
}
