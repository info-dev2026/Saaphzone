"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Wind, Sparkles, ArrowRight, Volume2, VolumeX, Activity, ShieldCheck, Leaf, Globe, Download } from "lucide-react";

export default function AirPurifierPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (!videoContainerRef.current) return;
      const rect = videoContainerRef.current.getBoundingClientRect();
      if (rect.bottom < 80) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div style={{ background: "#ffffff", minHeight: "100vh" }}>
      
      <div style={{ height: "80px" }} />

      {/* VIDEO SECTION */}
      <div 
        ref={videoContainerRef}
        style={{ 
          width: "100%",
          height: isSticky ? "0px" : "80vh",
          position: "relative",
          overflow: isSticky ? "visible" : "hidden",
          background: "#000",
          transition: "height 0.3s ease"
        }}
      >
        <div style={{
          position: isSticky ? "fixed" : "relative",
          bottom: isSticky ? "24px" : "auto",
          right: isSticky ? "24px" : "auto",
          width: isSticky ? "320px" : "100%",
          height: isSticky ? "auto" : "100%",
          zIndex: isSticky ? 1000 : 1,
          borderRadius: isSticky ? "16px" : "0",
          overflow: "hidden",
          boxShadow: isSticky ? "0 20px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.1)" : "none",
          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
        }}>
          <video 
            ref={videoRef}
            src="/Air_Purification_Intro.mp4"
            autoPlay 
            muted={isMuted} 
            loop 
            playsInline 
            style={{ 
              width: "100%", 
              height: "100%", 
              objectFit: "cover",
              display: "block"
            }} 
          />

          <div style={{ position: "absolute", bottom: "1rem", right: "1rem", display: "flex", gap: "0.5rem" }}>
            <button 
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              style={{
                width: "40px", height: "40px", borderRadius: "50%", background: "rgba(0,0,0,0.6)",
                color: "white", border: "1px solid rgba(255,255,255,0.2)", display: "flex",
                alignItems: "center", justifyContent: "center", cursor: "pointer", backdropFilter: "blur(4px)"
              }}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </div>

          {!isSticky && (
            <div style={{ position: "absolute", top: "2rem", left: "2rem", zIndex: 10 }}>
              <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "#ffffff", background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)", padding: "0.75rem 1.25rem", borderRadius: "100px", textDecoration: "none", fontWeight: 600, fontSize: "0.9rem", border: "1px solid rgba(255,255,255,0.2)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <ArrowLeft size={16} /> Back to Home
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* CENTERED HEADING */}
      <section style={{ 
        background: "linear-gradient(135deg, #e0e7ff 0%, #eef2ff 60%, #f8faff 100%)",
        padding: "5rem 1.5rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{ position: "absolute", top: "-30%", left: "50%", transform: "translateX(-50%)", width: "600px", height: "400px", background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} />

        <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)", padding: "0.5rem 1.25rem", borderRadius: "100px", marginBottom: "1.5rem" }}>
            <Wind size={16} color="var(--brand-600)" />
            <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--brand-600)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Clean Air Technology</span>
          </div>

          <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.03em", color: "var(--ink-900)", marginBottom: "1.5rem", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Outdoor Air <br />
            <span style={{ background: "linear-gradient(90deg, var(--brand-400), var(--brand-600))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Purification System
            </span>
          </h1>

          {/* 🏆 PREMIUM PATENTED BADGE */}
          <div style={{ 
            position: "relative", 
            display: "inline-flex", 
            alignItems: "center", 
            gap: "0.875rem", 
            background: "linear-gradient(135deg, rgba(251,191,36,0.18), rgba(245,158,11,0.08))", 
            border: "1.5px solid rgba(251,191,36,0.55)", 
            padding: "1.1rem 2.25rem", 
            borderRadius: "18px", 
            marginBottom: "2.5rem",
            boxShadow: "0 8px 30px rgba(251,191,36,0.18), inset 0 0 20px rgba(251,191,36,0.06)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            overflow: "hidden",
          }}>
            {/* Shimmer sweep overlay */}
            <div style={{
              position: "absolute",
              inset: 0,
              borderRadius: "18px",
              background: "linear-gradient(105deg, transparent 40%, rgba(251,191,36,0.25) 50%, transparent 60%)",
              backgroundSize: "200% 100%",
              animation: "shimmerSweep 3.5s linear infinite",
              pointerEvents: "none",
            }} />

            <Sparkles size={24} color="#FBBF24" style={{ flexShrink: 0, position: "relative", filter: "drop-shadow(0 0 8px rgba(251,191,36,0.7))" }} />

            <div style={{ position: "relative", textAlign: "left" }}>
              <div style={{
                fontSize: "0.68rem",
                fontWeight: 800,
                color: "#FBBF24",
                textTransform: "uppercase",
                letterSpacing: "0.16em",
                marginBottom: "0.3rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#FBBF24", boxShadow: "0 0 10px rgba(251,191,36,0.9)", display: "inline-block", animation: "pulseDot 2s infinite" }} />
                India&apos;s First · Patented
              </div>
              <div style={{
                fontSize: "1.1rem",
                fontWeight: 900,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                letterSpacing: "-0.01em",
                lineHeight: 1.25,
                backgroundImage: "linear-gradient(90deg, #D97706, #F59E0B, #FBBF24, #F59E0B, #D97706)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "goldShimmer 3.5s linear infinite",
                display: "inline-block",
              }}>
                5-Stage Open Ambient Air Purification System
              </div>
            </div>
          </div>

          {/* ── CTA BUTTONS (compact) ── */}
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/contact"
              style={{
                padding: "0.7rem 1.5rem",
                background: "linear-gradient(135deg, var(--brand-500), var(--brand-600))",
                color: "white",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.9rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                boxShadow: "0 6px 18px rgba(99,102,241,0.3)",
                transition: "all 0.2s",
              }}
            >
              Request a Quote <ArrowRight size={15} />
            </Link>
            <a
              href="/AirPurifier_Catalogue.pdf"
              download
              style={{
                padding: "0.7rem 1.5rem",
                background: "#ffffff",
                color: "var(--brand-600)",
                border: "1.5px solid var(--brand-500)",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.9rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
            >
              Download Catalogue <Download size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION + IMAGE SIDE BY SIDE */}
      <section style={{ padding: "7rem 1.5rem", background: "#ffffff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }} className="responsive-grid">
          
          <div>
            <div style={{ display: "inline-block", background: "var(--brand-50)", color: "var(--brand-600)", fontSize: "0.75rem", fontWeight: 700, padding: "0.4rem 1rem", borderRadius: "100px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1.25rem", border: "1px solid var(--brand-100)" }}>
              Introduction
            </div>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 900, color: "var(--ink-900)", fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: "1.5rem", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
              Ambient Air Purification System
            </h2>
            
            <p style={{ fontSize: "1.05rem", color: "var(--ink-500)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              Saaphzone Technologies' Smart Ambient Air Purification System is an advanced air purification solution designed to improve air quality in outdoor and semi-open environments. Built with innovative five-stage purification technology, it combines Pre-Filtration, Electrostatic Precipitation (ESP), UV-C Germicidal Treatment, Photocatalyst Technology and Ionization to help reduce airborne pollutants, particulate matter, harmful gases, odours and microorganisms.
            </p>
            
            <p style={{ fontSize: "1.05rem", color: "var(--ink-500)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              Equipped with smart IoT-enabled air quality monitoring, the system supports real-time air quality tracking and remote monitoring. Its weather-ready, durable construction and low-maintenance design make it suitable for applications such as smart cities, industrial areas, parks, public spaces, transit hubs and commercial zones.
            </p>
            
            <p style={{ fontSize: "1.05rem", color: "var(--ink-500)", lineHeight: 1.8, marginBottom: "2rem" }}>
              Available in three models – <strong style={{ color: "var(--ink-900)" }}>SAAPH VAYU 20, SAAPH VAYU 40 and SAAPH VAYU 60</strong> – Saaphzone delivers smarter air purification solutions for cleaner surroundings and a healthier tomorrow.
            </p>

            <div style={{ padding: "1rem 1.5rem", background: "var(--brand-50)", borderRadius: "12px", borderLeft: "4px solid var(--brand-500)" }}>
              <p style={{ fontSize: "0.95rem", color: "var(--brand-700)", fontWeight: 700, margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Clean Air | Clean Mobility | Clean Energy | Sustainable Technology
              </p>
            </div>
          </div>

          <div style={{ position: "relative", borderRadius: "32px", overflow: "hidden", boxShadow: "0 30px 60px rgba(11,18,32,0.1)", border: "1px solid var(--border-light)" }}>
            <Image 
              src="/Air_Analyzer.jpeg" 
              alt="Saaphzone Outdoor Air Purifier"
              width={800} 
              height={1000}
              style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
              priority
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(11,18,32,0.25), transparent)" }} />
          </div>

        </div>
      </section>

      {/* KEY FEATURES SECTION */}
      <section style={{ padding: "7rem 1.5rem", background: "var(--surface-canvas)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div style={{ display: "inline-block", background: "var(--brand-50)", color: "var(--brand-600)", fontSize: "0.75rem", fontWeight: 700, padding: "0.4rem 1rem", borderRadius: "100px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1.25rem", border: "1px solid var(--brand-100)" }}>
              Key Features
            </div>
            <h2 style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)", fontWeight: 900, color: "var(--ink-900)", fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: "-0.02em" }}>
              Engineering for a Cleaner Tomorrow
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {[
              { icon: Activity, title: "Five-Stage Advanced Purification", desc: "Combines Pre-Filter, ESP, UV-C, Photocatalyst and Ionizer technologies." },
              { icon: Wind, title: "PM10, PM2.5 & PM0.3 Filtration", desc: "Designed to capture fine airborne particulate matter." },
              { icon: ShieldCheck, title: "Microbe Reduction", desc: "UV-C and photocatalyst technologies help target airborne microbes, including bacteria and viruses." },
              { icon: Leaf, title: "Harmful Gas & Odour Reduction", desc: "Helps reduce VOCs, odours and harmful gases." },
              { icon: Globe, title: "Smart IoT Monitoring", desc: "Real-time air quality monitoring with remote access, alerts and analytics." }
            ].map((feat, i) => (
              <div key={i} className="feature-card" style={{ background: "#ffffff", padding: "2.5rem 2rem", borderRadius: "20px", border: "1px solid var(--border-light)", transition: "all 0.3s ease", boxShadow: "0 4px 20px rgba(11,18,32,0.02)" }}>
                <div style={{ width: 56, height: 56, borderRadius: "16px", background: "var(--brand-50)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem", color: "var(--brand-500)" }}>
                  <feat.icon size={28} />
                </div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--ink-900)", marginBottom: "0.75rem", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{feat.title}</h3>
                <p style={{ color: "var(--ink-500)", fontSize: "0.95rem", lineHeight: 1.7 }}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: "6rem 1.5rem", background: "linear-gradient(135deg, #0b1220, #1e1b4b)", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "100%", height: "100%", backgroundImage: "radial-gradient(circle at center, rgba(99,102,241,0.2) 0%, transparent 60%)", pointerEvents: "none" }} />
        
        <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, color: "#ffffff", fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Breathe Cleaner with Saaphzone
          </h2>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.7)", marginBottom: "2.5rem", lineHeight: 1.6 }}>
            Deploy the SAAPH VAYU series for your smart city, industrial area, or public space.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "1rem 2.5rem",
                background: "#ffffff",
                color: "var(--brand-600)",
                borderRadius: "100px",
                textDecoration: "none",
                fontWeight: 800,
                fontSize: "1rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              }}
            >
              Contact Sales <ArrowRight size={18} />
            </Link>
            <a
              href="/AirPurifier_Catalogue.pdf"
              download
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "1rem 2.5rem",
                background: "rgba(255,255,255,0.1)",
                color: "#ffffff",
                borderRadius: "100px",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "1rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              Download Catalogue <Download size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* GLOBAL STYLES + KEYFRAMES */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 768px) { 
          .responsive-grid { grid-template-columns: 1fr !important; gap: 2rem !important; } 
        }
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(99,102,241,0.08) !important;
          border-color: var(--brand-300) !important;
        }
        @keyframes shimmerSweep {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes goldShimmer {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 0 10px rgba(251,191,36,0.9); }
          50% { opacity: 0.6; transform: scale(0.85); box-shadow: 0 0 4px rgba(251,191,36,0.4); }
        }
      `}} />
    </div>
  );
}