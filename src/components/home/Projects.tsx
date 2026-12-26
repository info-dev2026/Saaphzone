"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    category: "Battery Energy Storage",
    categoryColor: "var(--brand-500)",
    title: "Portable BESS",
    description: "High-capacity lithium storage with solar integration and multi-port AC/DC outputs for seamless backup.",
    image: "/BESS_1.jpeg",
    metric: "2.4 - 4.2 kW Output",
    href: "/services/bess"
  },
  {
    category: "EV Infrastructure",
    categoryColor: "var(--brand-500)",
    title: "240 kW DC Fast Charger",
    description: "Dual-gun ultra-fast charging for highways and fleet hubs, featuring dynamic power sharing.",
    image: "/DC_240k.jpeg",
    metric: "240 kW Max Power",
    href: "/services/chargers/240kw"
  },
  {
    category: "EV Infrastructure",
    categoryColor: "var(--brand-500)",
    title: "120 kW DC Fast Charger",
    description: "Versatile dual-port charger ideal for commercial hubs and public parking.",
    image: "/DC_120k.jpeg",
    metric: "120 kW Max Power",
    href: "/services/chargers/120kw"
  },
  {
    category: "EV Infrastructure",
    categoryColor: "var(--brand-500)",
    title: "60 kW DC Fast Charger",
    description: "Compact DC charging for fleet depots and city infrastructure.",
    image: "/DC_60k.jpeg",
    metric: "60 kW Output",
    href: "/services/chargers/60kw"
  },
  {
    category: "EV Infrastructure",
    categoryColor: "var(--brand-500)",
    title: "30 kW DC Fast Charger",
    description: "Entry-level DC charging for small businesses and parking lots.",
    image: "/DC_30k.jpeg",
    metric: "30 kW Output",
    href: "/services/chargers/30kw"
  },
  {
    category: "EV Infrastructure",
    categoryColor: "var(--brand-500)",
    title: "LEVDC Charger",
    description: "Purpose-built DC fast charging for 2-wheelers and 3-wheelers with smart connectivity.",
    image: "/LEVDC_Charger.jpeg",
    metric: "Dual Connector",
    href: "/services/chargers/levdc"
  },
  {
    category: "EV Infrastructure",
    categoryColor: "var(--brand-500)",
    title: "Smart AC Charger",
    description: "Type-2 AC charging stations for residential complexes, offices, and hotels.",
    image: "/AC_Charger.jpeg",
    metric: "7.2 to 22 kW",
    href: "/services/chargers/ac"
  },
  {
    category: "Air Pollution Control",
    categoryColor: "var(--brand-500)",
    title: "Outdoor Air Purifier",
    description: "Large-scale ambient air cleaning with advanced multi-stage filtration and IoT monitoring.",
    image: "/Air_Analyzer.jpeg",
    metric: "PM2.5 & PM10 Capture",
    href: "/services/air-purifier"
  },
  {
    category: "Environmental Monitoring",
    categoryColor: "var(--brand-500)",
    title: "SPM Dust Analyzer",
    description: "Real-time dust concentration tracking in flue gas using rugged optical technology.",
    image: "/SPM_Analyzer.jpeg",
    metric: "Real-time Data",
    href: "/services/pollution-monitoring/spm"
  },
  {
    category: "Industrial Automation",
    categoryColor: "var(--brand-500)",
    title: "Electromagnetic Flow Meter",
    description: "Precise, obstructionless liquid measurement across demanding water and wastewater applications.",
    image: "/Flow_Meter.jpeg",
    metric: "IP68 Submersible",
    href: "/services/pollution-monitoring/flow-meter"
  },
];

export default function Projects() {
  return (
    <section
      aria-label="Featured Products"
      style={{ padding: "clamp(3.5rem, 7vw, 6rem) 1.25rem", background: "white" }}
    >
      <style>{`
        .project-card {
          background: white;
          border: 1.5px solid var(--border-light);
          border-radius: 20px;
          overflow: hidden;
          cursor: pointer;
          transition: border-color 0.25s, box-shadow 0.3s, transform 0.3s;
          display: flex;
          flex-direction: column;
          text-decoration: none;
        }
        .project-card:hover {
          border-color: var(--brand-300);
          box-shadow: 0 20px 52px rgba(99,102,241,0.12);
          transform: translateY(-6px);
        }
        .project-img-inner {
          transition: transform 0.55s cubic-bezier(0.16,1,0.3,1);
          object-fit: contain;
        }
        .project-card:hover .project-img-inner { transform: scale(1.06); }
        .project-arrow {
          width: 34px; height: 34px;
          border-radius: 50%;
          background: var(--brand-50);
          border: 1px solid var(--brand-100);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          color: var(--brand-500);
        }
        .project-card:hover .project-arrow {
          background: var(--brand-500);
          border-color: var(--brand-500);
          color: white;
        }

        @media (max-width: 640px) {
          .project-card { border-radius: 16px !important; }
        }
      `}</style>

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <span style={{ display: "inline-block", background: "var(--brand-50)", color: "var(--brand-600)", fontSize: "0.75rem", fontWeight: 700, padding: "0.35rem 0.9rem", borderRadius: "100px", letterSpacing: "0.09em", textTransform: "uppercase", marginBottom: "0.875rem", fontFamily: "'Plus Jakarta Sans', sans-serif", border: "1px solid var(--brand-100)" }}>
              Our Solutions
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 900, color: "var(--ink-900)", fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: "-0.025em" }}
          >
            Explore Our Products
          </motion.h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "2rem" }}>
          {PROJECTS.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={project.href} className="project-card">
                <div style={{ position: "relative", width: "100%", height: "320px", overflow: "hidden", background: "var(--surface-canvas)", padding: "16px" }}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="project-img-inner"
                    style={{ objectFit: "contain" }}
                  />
                </div>

                <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, color: project.categoryColor, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {project.category}
                    </span>
                    <div className="project-arrow">
                      <ArrowUpRight size={16} />
                    </div>
                  </div>

                  <h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--ink-900)", marginBottom: "0.5rem", fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: 1.3 }}>
                    {project.title}
                  </h3>
                  
                  <p style={{ fontSize: "0.9rem", color: "var(--ink-500)", lineHeight: 1.6, marginBottom: "1.25rem", flexGrow: 1 }}>
                    {project.description}
                  </p>

                  <div style={{ display: "inline-block", background: "var(--surface-canvas)", padding: "0.35rem 0.75rem", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 700, color: "var(--ink-700)", alignSelf: "flex-start" }}>
                    {project.metric}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}