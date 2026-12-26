"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Wind,
  BatteryFull,
  Sun,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Zap,
  Activity,
} from "lucide-react";

const SERVICES = [
  {
    id: "ev-chargers",
    Icon: Zap,
    title: "EV Chargers",
    tagline: "Charge. The Future.",
    description:
      "High-power DC fast chargers and smart AC chargers engineered for India's growing electric vehicle infrastructure.",
    href: "/services/chargers",
    accent: "var(--brand-500)",
    image: "/DC_240k.jpeg",
  },
  {
    id: "bess",
    Icon: BatteryFull,
    title: "Battery Energy Storage",
    tagline: "Power. Stored Smarter.",
    description:
      "Grid-scale and commercial BESS solutions for reliable, intelligent energy storage that maximises renewable utilisation.",
    href: "/services/bess",
    accent: "var(--brand-500)",
    image: "/BESS_1.jpeg",
  },
  {
    id: "pollution-monitoring",
    Icon: Activity,
    title: "Pollution Monitoring",
    tagline: "Monitor. The Environment.",
    description:
      "Advanced analyzers and sensors including Flow Meters, SPM, Water, and Gas Analyzers for real-time compliance tracking.",
    href: "/services/pollution-monitoring",
    accent: "var(--brand-500)",
    image: "/SPM_Analyzer.jpeg",
  },
  {
    id: "air-purifier",
    Icon: Wind,
    title: "Air Purifier",
    tagline: "Purify. The Outdoors.",
    description:
      "Large-scale outdoor air purification systems for smart cities, industrial areas, and commercial hubs.",
    href: "/services/air-purifier",
    accent: "var(--brand-500)",
    image: "/Air_Analyzer.jpeg",
  },
  {
    id: "solar-wind",
    Icon: Sun,
    title: "Solar & Wind Energy",
    tagline: "Pure Energy.",
    description:
      "Turnkey solar PV, wind turbine, and hybrid renewable energy plants engineered for maximum yield and long-term ROI.",
    href: "/services/solar-wind",
    accent: "var(--brand-500)",
    image: "/project-solar-wind-farm.png",
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const goTo = useCallback(
    (next: number) => {
      setDirection(next > active ? 1 : -1);
      setActive(next);
    },
    [active]
  );

  const prev = useCallback(() => {
    goTo(active === 0 ? SERVICES.length - 1 : active - 1);
  }, [active, goTo]);

  const next = useCallback(() => {
    goTo(active === SERVICES.length - 1 ? 0 : active + 1);
  }, [active, goTo]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        prev();
      } else if (e.key === "ArrowRight") {
        next();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [prev, next]);

  const getIndex = (offset: number) =>
    (active + offset + SERVICES.length) % SERVICES.length;

  return (
    <section
      id="services"
      aria-label="Our Services"
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #f8faff 100%)",
        padding: "6rem 0 5rem",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(var(--brand-100) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          opacity: 0.4,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 1.25rem",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "var(--brand-50)",
              color: "var(--brand-600)",
              fontSize: "0.75rem",
              fontWeight: 700,
              padding: "0.35rem 0.9rem",
              borderRadius: "100px",
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              marginBottom: "1rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              border: "1px solid var(--brand-100)",
            }}
          >
            Our Services
          </div>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              fontWeight: 900,
              color: "var(--ink-900)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              letterSpacing: "-0.025em",
            }}
          >
            Solutions for a Sustainable Future
          </h2>
        </div>

        <div
          style={{
            position: "relative",
            height: "550px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: "1200px",
          }}
        >
          <AnimatePresence initial={false} custom={direction}>
            {[-2, -1, 0, 1, 2].map((offset) => {
              const index = getIndex(offset);
              const service = SERVICES[index];
              const isCenter = offset === 0;
              const absOffset = Math.abs(offset);

              const xPos = offset * 320;
              const scale = isCenter ? 1 : absOffset === 1 ? 0.85 : 0.7;
              const zIndex = 10 - absOffset;
              const opacity = absOffset === 2 ? 0.4 : 1;
              const rotateY = offset * -15;

              return (
                <motion.div
                  key={service.id}
                  custom={direction}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity, scale, x: xPos, rotateY, zIndex }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    position: "absolute",
                    width: "340px",
                    height: "460px",
                    pointerEvents: isCenter ? "auto" : "none",
                  }}
                >
                  <Link
                    href={service.href}
                    style={{
                      textDecoration: "none",
                      display: "block",
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        background: "#ffffff",
                        borderRadius: "24px",
                        border: isCenter
                          ? `2px solid ${service.accent}`
                          : "1px solid var(--border-light)",
                        boxShadow: isCenter
                          ? "0 24px 60px rgba(99,102,241,0.15)"
                          : "0 10px 30px rgba(0,0,0,0.05)",
                        overflow: "hidden",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "240px",
                          background: "var(--surface-canvas)",
                          padding: "12px",
                        }}
                      >
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          style={{ objectFit: "contain" }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            bottom: "1rem",
                            left: "1rem",
                            width: "44px",
                            height: "44px",
                            borderRadius: "12px",
                            background: "#ffffff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                            color: service.accent,
                          }}
                        >
                          <service.Icon size={22} />
                        </div>
                      </div>

                      <div
                        style={{
                          padding: "1.5rem",
                          display: "flex",
                          flexDirection: "column",
                          flexGrow: 1,
                        }}
                      >
                        <div
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            color: service.accent,
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                            marginBottom: "0.5rem",
                          }}
                        >
                          {service.tagline}
                        </div>
                        <h3
                          style={{
                            fontSize: "1.25rem",
                            fontWeight: 800,
                            color: "var(--ink-900)",
                            marginBottom: "0.75rem",
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                            lineHeight: 1.25,
                          }}
                        >
                          {service.title}
                        </h3>
                        <p
                          style={{
                            fontSize: "0.9rem",
                            color: "var(--ink-500)",
                            lineHeight: 1.6,
                            flexGrow: 1,
                          }}
                        >
                          {service.description}
                        </p>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            color: service.accent,
                            fontWeight: 700,
                            fontSize: "0.9rem",
                            marginTop: "1rem",
                          }}
                        >
                          Explore Service <ArrowRight size={16} />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "1rem",
            marginTop: "2rem",
          }}
        >
          <button
            onClick={prev}
            aria-label="Previous service"
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: "#ffffff",
              border: "1.5px solid var(--border-light)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.2s",
              color: "var(--ink-700)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "var(--brand-500)";
              (e.currentTarget as HTMLButtonElement).style.color =
                "var(--brand-500)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "var(--border-light)";
              (e.currentTarget as HTMLButtonElement).style.color =
                "var(--ink-700)";
            }}
          >
            <ChevronLeft size={20} />
          </button>

          <div style={{ display: "flex", gap: "0.5rem" }}>
            {SERVICES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to service ${i + 1}`}
                style={{
                  width: active === i ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "100px",
                  background:
                    active === i
                      ? "var(--brand-500)"
                      : "var(--border-strong)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next service"
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: "#ffffff",
              border: "1.5px solid var(--border-light)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.2s",
              color: "var(--ink-700)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "var(--brand-500)";
              (e.currentTarget as HTMLButtonElement).style.color =
                "var(--brand-500)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "var(--border-light)";
              (e.currentTarget as HTMLButtonElement).style.color =
                "var(--ink-700)";
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
