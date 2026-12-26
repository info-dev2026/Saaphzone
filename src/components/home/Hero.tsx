"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown, Zap } from "lucide-react";
import { useRef } from "react";

function SplitWords({
  text,
  baseDelay = 0,
  stagger = 0.06,
  className,
  style,
}: {
  text: string;
  baseDelay?: number;
  stagger?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const words = text.split(" ");
  return (
    <span className={className} style={{ display: "inline", ...style }} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} style={{ display: "inline" }}>
          <span
            style={{
              display: "inline-block",
              overflow: "hidden",
              verticalAlign: "bottom",
              lineHeight: "1.2",
              paddingBottom: "0.08em",
            }}
          >
            <motion.span
              style={{ display: "inline-block" }}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.65,
                delay: baseDelay + i * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background:
          "linear-gradient(145deg, #020817 0%, #0c1a3a 45%, #0a2640 75%, #071428 100%)",
        overflow: "visible",
        paddingTop: "80px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

        .hero-grid { grid-template-columns: 1fr 1fr; }
        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-illustration { display: none !important; }
        }
        @media (max-width: 768px) {
          .hero-btn-primary, .hero-btn-ghost {
            padding: 0.8rem 1.4rem !important;
            font-size: 0.9375rem !important;
            width: 100%;
            justify-content: center;
          }
          .hero-stat-divider { display: none !important; }
        }
        @media (max-width: 480px) {
          .hero-badge { font-size: 0.68rem !important; padding: 0.3rem 0.75rem !important; }
        }

        .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          pointer-events: none;
          animation: heroOrbDrift 10s ease-in-out infinite alternate;
        }
        @keyframes heroOrbDrift {
          from { transform: translate(0, 0) scale(1); }
          to   { transform: translate(25px, -35px) scale(1.1); }
        }

        .hero-grid-overlay {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(99,102,241,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.05) 1px, transparent 1px);
          background-size: 52px 52px;
          pointer-events: none;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(99,102,241,0.1);
          border: 1px solid rgba(99,102,241,0.28);
          padding: 0.35rem 0.9rem;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.09em;
          color: var(--brand-400);
          text-transform: uppercase;
          margin-bottom: 1.5rem;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .hero-pulse {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--brand-400);
          box-shadow: 0 0 0 0 rgba(99,102,241,0.5);
          animation: heroPulse 2s infinite;
        }
        @keyframes heroPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(99,102,241,0.5); }
          50%      { box-shadow: 0 0 0 8px rgba(99,102,241,0); }
        }

        .hero-stat-divider {
          width: 1px;
          height: 36px;
          background: rgba(99,102,241,0.2);
        }

        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 1.75rem;
          background: linear-gradient(135deg, var(--brand-500), var(--brand-600));
          color: white;
          border-radius: 10px;
          text-decoration: none;
          font-weight: 700;
          font-size: 1rem;
          font-family: 'Plus Jakarta Sans', sans-serif;
          box-shadow: 0 4px 20px rgba(99,102,241,0.35);
          transition: all 0.28s cubic-bezier(0.16,1,0.3,1);
        }
        .hero-btn-primary:hover {
          background: linear-gradient(135deg, var(--brand-600), var(--brand-700));
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 12px 32px rgba(99,102,241,0.45);
        }

        .hero-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 1.75rem;
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.85);
          border-radius: 10px;
          text-decoration: none;
          font-weight: 700;
          font-size: 1rem;
          font-family: 'Plus Jakarta Sans', sans-serif;
          border: 1.5px solid rgba(255,255,255,0.15);
          transition: all 0.28s cubic-bezier(0.16,1,0.3,1);
        }
        .hero-btn-ghost:hover {
          background: rgba(255,255,255,0.09);
          border-color: rgba(255,255,255,0.4);
          transform: translateY(-3px) scale(1.02);
        }
      `}</style>

      {/* Animated orbs */}
      <motion.div
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, y: bgY, pointerEvents: "none" }}
      >
        <div
          className="hero-orb"
          style={{
            width: 600,
            height: 600,
            background: "rgba(99,102,241,0.07)",
            top: "-180px",
            right: "-100px",
          }}
        />
        <div
          className="hero-orb"
          style={{
            width: 400,
            height: 400,
            background: "rgba(99,102,241,0.05)",
            bottom: "-120px",
            left: "-80px",
            animationDelay: "4s",
          }}
        />
        <div
          className="hero-orb"
          style={{
            width: 200,
            height: 200,
            background: "rgba(99,102,241,0.06)",
            top: "50%",
            left: "40%",
            animationDelay: "2s",
          }}
        />
      </motion.div>

      {/* Grid overlay */}
      <div className="hero-grid-overlay" aria-hidden="true" />

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "180px",
          background: "linear-gradient(to top, rgba(2,8,23,0.6), transparent)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "clamp(2rem, 5vw, 4rem) 1.25rem",
          width: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          className="hero-grid"
          style={{ display: "grid", gap: "4rem", alignItems: "center" }}
        >
          {/* LEFT */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="hero-badge">
                <span className="hero-pulse" />
                India&apos;s Leading Clean-Tech Company
              </div>
            </motion.div>

            {/* Headline */}
            <h1
              style={{
                fontSize: "clamp(2.4rem, 5.2vw, 3.8rem)",
                fontWeight: 900,
                lineHeight: 1.1,
                marginBottom: "1.5rem",
                color: "#fff",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                letterSpacing: "-0.025em",
              }}
            >
              <SplitWords text="Innovating for a" baseDelay={0.18} stagger={0.07} />{" "}
              <span
                style={{
                  background:
                    "linear-gradient(90deg, var(--brand-400), var(--brand-500))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                <SplitWords text="Cleaner &" baseDelay={0.42} stagger={0.065} />
              </span>{" "}
              <span
                style={{
                  background:
                    "linear-gradient(90deg, var(--brand-500), var(--brand-600))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                <SplitWords text="Sustainable" baseDelay={0.52} stagger={0.065} />
              </span>{" "}
              <SplitWords text="Tomorrow" baseDelay={0.72} stagger={0.08} />
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.7,
                delay: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                fontSize: "1.1rem",
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.8,
                marginBottom: "2.5rem",
                maxWidth: "500px",
              }}
            >
              Saaphzone Technologies delivers advanced environmental solutions
              — from pollution control to renewable energy systems — engineered
              for India&apos;s industrial scale.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
            >
              <Link
                href="#services"
                id="hero-explore-btn"
                className="hero-btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToServices();
                }}
              >
                Explore Solutions <ArrowRight size={18} />
              </Link>
              <Link href="/contact" id="hero-contact-btn" className="hero-btn-ghost">
                Contact Us
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.25, duration: 0.6 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1.5rem",
                marginTop: "3rem",
                flexWrap: "wrap",
              }}
            >
              {[
                { num: "350+", label: "Projects" },
                { num: "40+", label: "Industries" },
                { num: "85 MW", label: "Renewable" },
              ].map(({ num, label }, i) => (
                <div
                  key={label}
                  style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.25 + i * 0.1, duration: 0.45 }}
                  >
                    <p
                      style={{
                        fontSize: "1.6rem",
                        fontWeight: 900,
                        color: "var(--brand-400)",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        lineHeight: 1,
                        marginBottom: "0.2rem",
                      }}
                    >
                      {num}
                    </p>
                    <p
                      style={{
                        fontSize: "0.72rem",
                        color: "rgba(255,255,255,0.4)",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      {label}
                    </p>
                  </motion.div>
                  {i < 2 && <div className="hero-stat-divider" />}
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Image */}
          <motion.div
            initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.3, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="hero-illustration"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            <HeroImage />
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.5 }}
          style={{
            position: "absolute",
            bottom: "2rem",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.25rem",
            cursor: "pointer",
          }}
          onClick={scrollToServices}
        >
          <span
            style={{
              fontSize: "0.72rem",
              color: "rgba(255,255,255,0.3)",
              fontWeight: 500,
              letterSpacing: "0.06em",
            }}
          >
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={20} color="rgba(99,102,241,0.5)" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroImage() {
  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 520 }}>
      {/* Glow ring behind card */}
      <div
        style={{
          position: "absolute",
          inset: -2,
          borderRadius: "26px",
          background:
            "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(99,102,241,0.2))",
          filter: "blur(1px)",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "relative",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow:
            "0 32px 80px rgba(0,0,0,0.5), 0 4px 16px rgba(99,102,241,0.15)",
          zIndex: 1,
          background: "linear-gradient(160deg, #060d1f 0%, #0a1a3a 50%, #071428 100%)",
          height: 380,
        }}
      >
        {/* ── Illustrated clean-tech scene ── */}
        <svg
          viewBox="0 0 520 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}
          aria-hidden="true"
        >
          <defs>
            {/* Sky gradient */}
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#060d1f" />
              <stop offset="100%" stopColor="#0d2144" />
            </linearGradient>
            {/* Ground gradient */}
            <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0a2235" />
              <stop offset="100%" stopColor="#050d1a" />
            </linearGradient>
            {/* Solar panel gradient */}
            <linearGradient id="solar" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e40af" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            {/* Glow filter */}
            <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="softglow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            {/* Turbine spin animation */}
            <style>{`
              @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
              @keyframes spinR { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
              @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
              @keyframes pulseGlow { 0%,100% { opacity: 0.6; } 50% { opacity: 1; } }
              @keyframes dash { to { stroke-dashoffset: -40; } }
              @keyframes rise { 0% { opacity: 0; transform: translateY(8px); } 60% { opacity: 1; } 100% { opacity: 0; transform: translateY(-24px); } }
              .blade1 { transform-box: view-box; transform-origin: 90px 180px; animation: spin 4s linear infinite; }
              .blade2 { transform-box: view-box; transform-origin: 410px 165px; animation: spin 6s linear infinite; }
              .blade3 { transform-box: view-box; transform-origin: 480px 195px; animation: spinR 5s linear infinite; }
              .floatEl { animation: float 4s ease-in-out infinite; }
              .glowPulse { animation: pulseGlow 2.5s ease-in-out infinite; }
              .energyFlow { stroke-dasharray: 8 6; animation: dash 1.4s linear infinite; }
              .particleRise { animation: rise 3s ease-out infinite; }
            `}</style>
          </defs>

          {/* Sky */}
          <rect width="520" height="380" fill="url(#sky)" />

          {/* Stars */}
          {[[40,30],[90,18],[150,40],[200,15],[280,28],[340,12],[400,35],[460,20],[500,45],[70,55],[320,50],[480,60]].map(([x,y],i) => (
            <circle key={i} cx={x} cy={y} r={Math.random()*1.2+0.5} fill="white" opacity={0.4+Math.random()*0.4} />
          ))}

          {/* Moon glow */}
          <circle cx="440" cy="48" r="22" fill="#0d2144" />
          <circle cx="450" cy="42" r="18" fill="#e2e8f0" opacity="0.9" filter="url(#softglow)" />
          <circle cx="457" cy="38" r="14" fill="#f8fafc" opacity="0.95" />

          {/* Distant city skyline silhouette */}
          <g opacity="0.35">
            <rect x="0"   y="210" width="30"  height="80"  fill="#0f2744" />
            <rect x="10"  y="195" width="18"  height="15"  fill="#0f2744" />
            <rect x="32"  y="220" width="22"  height="70"  fill="#0f2744" />
            <rect x="56"  y="200" width="28"  height="90"  fill="#0f2744" />
            <rect x="62"  y="188" width="10"  height="12"  fill="#0f2744" />
            <rect x="86"  y="215" width="20"  height="75"  fill="#0f2744" />
            <rect x="108" y="205" width="32"  height="85"  fill="#0f2744" />
            <rect x="118" y="192" width="12"  height="13"  fill="#0f2744" />
            <rect x="142" y="218" width="18"  height="72"  fill="#0f2744" />
            <rect x="162" y="208" width="24"  height="82"  fill="#0f2744" />
            <rect x="168" y="196" width="8"   height="12"  fill="#0f2744" />
            {/* Lit windows */}
            {[[15,215],[60,208],[65,220],[90,222],[112,210],[120,200],[165,218]].map(([wx,wy],i) => (
              <rect key={i} x={wx} y={wy} width="4" height="3" fill="#6366f1" opacity="0.7" />
            ))}
          </g>

          {/* Ground / terrain */}
          <ellipse cx="260" cy="360" rx="300" ry="60" fill="url(#ground)" />
          <rect x="0" y="300" width="520" height="80" fill="url(#ground)" />

          {/* Rolling hills */}
          <ellipse cx="130" cy="310" rx="160" ry="30" fill="#0a1e35" opacity="0.7" />
          <ellipse cx="390" cy="315" rx="180" ry="28" fill="#0a1e35" opacity="0.6" />

          {/* ── Wind turbines ── */}
          {/* Turbine 1 — left */}
          <g>
            <line x1="90" y1="180" x2="90" y2="310" stroke="#1e3a5f" strokeWidth="4" strokeLinecap="round" />
            <g className="blade1" style={{ transformOrigin: "90px 180px" }}>
              <line x1="90" y1="180" x2="90" y2="130" stroke="#3b82f6" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="90" y1="180" x2="130" y2="202" stroke="#3b82f6" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="90" y1="180" x2="50" y2="202" stroke="#3b82f6" strokeWidth="3.5" strokeLinecap="round" />
            </g>
            <circle cx="90" cy="180" r="5" fill="#6366f1" filter="url(#glow)" />
          </g>
          {/* Turbine 2 — right */}
          <g>
            <line x1="410" y1="165" x2="410" y2="300" stroke="#1e3a5f" strokeWidth="4" strokeLinecap="round" />
            <g className="blade2" style={{ transformOrigin: "410px 165px" }}>
              <line x1="410" y1="165" x2="410" y2="112" stroke="#818cf8" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="410" y1="165" x2="456" y2="191" stroke="#818cf8" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="410" y1="165" x2="364" y2="191" stroke="#818cf8" strokeWidth="3.5" strokeLinecap="round" />
            </g>
            <circle cx="410" cy="165" r="5" fill="#818cf8" filter="url(#glow)" />
          </g>
          {/* Turbine 3 — far right small */}
          <g opacity="0.6">
            <line x1="480" y1="195" x2="480" y2="295" stroke="#1e3a5f" strokeWidth="3" strokeLinecap="round" />
            <g className="blade3" style={{ transformOrigin: "480px 195px" }}>
              <line x1="480" y1="195" x2="480" y2="158" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="480" y1="195" x2="512" y2="213" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="480" y1="195" x2="448" y2="213" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <circle cx="480" cy="195" r="4" fill="#6366f1" filter="url(#glow)" />
          </g>

          {/* ── Solar panel farm ── */}
          {[0,1,2,3,4].map(i => (
            <g key={i} transform={`translate(${175 + i * 28}, 262)`}>
              {/* Panel frame */}
              <rect x="0" y="0" width="22" height="14" rx="2" fill="url(#solar)" opacity="0.9" />
              {/* Panel grid lines */}
              <line x1="7" y1="0" x2="7" y2="14" stroke="#1d4ed8" strokeWidth="0.6" opacity="0.5" />
              <line x1="14" y1="0" x2="14" y2="14" stroke="#1d4ed8" strokeWidth="0.6" opacity="0.5" />
              <line x1="0" y1="7" x2="22" y2="7" stroke="#1d4ed8" strokeWidth="0.6" opacity="0.5" />
              {/* Shine */}
              <rect x="1" y="1" width="6" height="4" rx="1" fill="white" opacity="0.12" />
              {/* Support post */}
              <line x1="11" y1="14" x2="11" y2="22" stroke="#1e3a5f" strokeWidth="2" />
              <line x1="5" y1="22" x2="17" y2="22" stroke="#1e3a5f" strokeWidth="2" />
            </g>
          ))}
          {/* Second row of panels, offset */}
          {[0,1,2,3].map(i => (
            <g key={i} transform={`translate(${189 + i * 28}, 285)`} opacity="0.75">
              <rect x="0" y="0" width="22" height="14" rx="2" fill="url(#solar)" />
              <line x1="7" y1="0" x2="7" y2="14" stroke="#1d4ed8" strokeWidth="0.6" opacity="0.5" />
              <line x1="14" y1="0" x2="14" y2="14" stroke="#1d4ed8" strokeWidth="0.6" opacity="0.5" />
              <line x1="0" y1="7" x2="22" y2="7" stroke="#1d4ed8" strokeWidth="0.6" opacity="0.5" />
              <line x1="11" y1="14" x2="11" y2="20" stroke="#1e3a5f" strokeWidth="2" />
              <line x1="5" y1="20" x2="17" y2="20" stroke="#1e3a5f" strokeWidth="2" />
            </g>
          ))}

          {/* ── Energy flow lines ── */}
          <path d="M90 310 Q180 290 260 300" stroke="#6366f1" strokeWidth="1.5" fill="none" strokeOpacity="0.5" className="energyFlow" />
          <path d="M410 300 Q340 285 260 300" stroke="#818cf8" strokeWidth="1.5" fill="none" strokeOpacity="0.5" className="energyFlow" style={{ animationDelay: "0.7s" }} />
          <path d="M260 300 Q260 290 260 240" stroke="#6366f1" strokeWidth="1.5" fill="none" strokeOpacity="0.4" className="energyFlow" style={{ animationDelay: "0.3s" }} />

          {/* ── Central smart hub ── */}
          <g className="floatEl" style={{ transformOrigin: "260px 240px" }}>
            <rect x="230" y="218" width="60" height="44" rx="10" fill="#0d1f40" stroke="#6366f1" strokeWidth="1.5" strokeOpacity="0.8" />
            <rect x="232" y="220" width="56" height="40" rx="8" fill="#0a1830" />
            {/* Screen glow */}
            <rect x="236" y="224" width="48" height="28" rx="5" fill="#111f3f" />
            {/* Chart bars on screen */}
            {[0,1,2,3,4].map(i => (
              <rect key={i} x={239 + i*9} y={240 - [8,14,10,16,12][i]} width="6" height={[8,14,10,16,12][i]} rx="2" fill="#6366f1" opacity="0.8" />
            ))}
            {/* Screen shine */}
            <rect x="236" y="224" width="22" height="8" rx="3" fill="white" opacity="0.04" />
            {/* Hub label */}
            <text x="260" y="270" textAnchor="middle" fill="#818cf8" fontSize="6" fontFamily="monospace" opacity="0.9">SMART HUB</text>
            {/* Antenna */}
            <line x1="260" y1="218" x2="260" y2="208" stroke="#6366f1" strokeWidth="1.5" />
            <circle cx="260" cy="206" r="3" fill="#6366f1" className="glowPulse" filter="url(#glow)" />
          </g>

          {/* ── Air quality particles rising ── */}
          {[[155, 240], [175, 255], [340, 245], [360, 258]].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r="2.5" fill="#34d399" opacity="0.7"
              className="particleRise"
              style={{ animationDelay: `${i * 0.8}s`, animationDuration: `${2.5 + i * 0.4}s` }} />
          ))}

          {/* ── AQI indicator orbs ── */}
          <g filter="url(#glow)">
            <circle cx="155" cy="145" r="18" fill="#052e16" stroke="#34d399" strokeWidth="1.5" opacity="0.9" />
            <text x="155" y="142" textAnchor="middle" fill="#34d399" fontSize="7" fontWeight="bold" fontFamily="monospace">AQI</text>
            <text x="155" y="153" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="bold" fontFamily="monospace">24</text>
          </g>
          <g filter="url(#glow)">
            <circle cx="365" cy="140" r="18" fill="#0c1a3a" stroke="#6366f1" strokeWidth="1.5" opacity="0.9" />
            <text x="365" y="137" textAnchor="middle" fill="#818cf8" fontSize="7" fontWeight="bold" fontFamily="monospace">MW</text>
            <text x="365" y="148" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="bold" fontFamily="monospace">3.2</text>
          </g>

          {/* ── Bottom overlay fade ── */}
          <defs>
            <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#071428" stopOpacity="0" />
              <stop offset="100%" stopColor="#071428" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <rect x="0" y="260" width="520" height="120" fill="url(#fade)" />
        </svg>

        {/* Live monitoring pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "absolute",
            bottom: "1rem",
            left: "1rem",
            right: "1rem",
            background: "rgba(2,8,23,0.6)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(99,102,241,0.25)",
            borderRadius: "14px",
            padding: "0.875rem 1rem",
            display: "flex",
            alignItems: "center",
            gap: "0.875rem",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "10px",
              background:
                "linear-gradient(135deg, var(--brand-500), var(--brand-600))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Zap size={17} color="white" />
          </div>
          <div style={{ flex: 1 }}>
            <p
              style={{
                fontSize: "0.68rem",
                color: "var(--brand-400)",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "0.2rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              Live Monitoring
            </p>
            <p
              style={{
                fontSize: "0.8rem",
                color: "rgba(255,255,255,0.9)",
                fontWeight: 600,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              PM2.5: 24 μg/m³ · Output: 3.2 MW ↑ +4%
            </p>
          </div>
          <motion.span
            animate={{ opacity: [1, 0.3, 1], scale: [1, 0.85, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "var(--brand-400)",
              display: "inline-block",
              boxShadow: "0 0 8px rgba(99,102,241,0.8)",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
