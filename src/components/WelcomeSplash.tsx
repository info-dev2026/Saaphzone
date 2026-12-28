"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function WelcomeSplash() {
  const [phase, setPhase] = useState<"enter" | "visible" | "exit">("enter");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const t1 = window.setTimeout(() => setPhase("visible"), 60);
    const t2 = window.setTimeout(() => setPhase("exit"), 3200);

    const t3 = window.setTimeout(() => {
      sessionStorage.setItem("saaphzone:splash", "1");
      setMounted(false);
    }, 3900);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (!mounted) return null;

  const isExiting = phase === "exit";
  const isEntering = phase === "enter";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Saaphzone Technologies"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        pointerEvents: isExiting ? "none" : "auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        background: "rgba(6, 10, 24, 0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        opacity: isEntering || isExiting ? 0 : 1,
        transition: isEntering
          ? "opacity 0.4s ease"
          : isExiting
          ? "opacity 0.6s ease 0.1s"
          : "none",
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes splashCardIn {
              0% { opacity: 0; transform: translateY(28px) scale(0.94); }
              100% { opacity: 1; transform: translateY(0) scale(1); }
            }

            @keyframes splashCardOut {
              0% { opacity: 1; transform: scale(1); }
              100% { opacity: 0; transform: scale(0.94) translateY(-16px); }
            }

            @keyframes splashProgress {
              from { width: 0%; }
              to { width: 100%; }
            }

            @keyframes logoPulse {
              0%,100% {
                box-shadow: 0 0 0 0 rgba(56,189,248,0),
                0 0 40px rgba(56,189,248,0.25);
              }
              50% {
                box-shadow: 0 0 0 10px rgba(56,189,248,0),
                0 0 60px rgba(56,189,248,0.45);
              }
            }

            @keyframes shimmerSlide {
              0% { background-position: -200% center; }
              100% { background-position: 200% center; }
            }

            @keyframes orbFloat {
              0%,100% { transform: translate(0, 0) scale(1); }
              50% { transform: translate(10px, -14px) scale(1.06); }
            }

            @keyframes taglineFade {
              0% { opacity: 0; transform: translateY(6px); }
              100% { opacity: 1; transform: translateY(0); }
            }

            @keyframes dotBounce {
              0%,80%,100% { transform: scaleY(0.6); opacity: 0.4; }
              40% { transform: scaleY(1.2); opacity: 1; }
            }
          `,
        }}
      />

      {/* Card */}
      <div
        style={{
          position: "relative",
          background:
            "linear-gradient(145deg, #0b1628 0%, #0f1e38 55%, #060d1c 100%)",
          borderRadius: "28px",
          border: "1px solid rgba(56,189,248,0.2)",
          boxShadow:
            "0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(99,102,241,0.1), 0 0 80px rgba(56,189,248,0.08)",
          padding: "3rem 2.5rem 2.5rem",
          textAlign: "center",
          maxWidth: "400px",
          width: "90vw",
          overflow: "hidden",
          animation: isExiting
            ? "splashCardOut 0.55s cubic-bezier(0.4,0,1,1) forwards"
            : "splashCardIn 0.55s cubic-bezier(0.16,1,0.3,1) forwards",
        }}
      >
        {/* Background decorative orbs */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "-60px",
            right: "-60px",
            width: 200,
            height: 200,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(56,189,248,0.1), transparent 70%)",
            filter: "blur(30px)",
            pointerEvents: "none",
            animation: "orbFloat 6s ease-in-out infinite",
          }}
        />

        <div
          aria-hidden
          style={{
            position: "absolute",
            bottom: "-40px",
            left: "-40px",
            width: 160,
            height: 160,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.12), transparent 70%)",
            filter: "blur(24px)",
            pointerEvents: "none",
            animation: "orbFloat 8s ease-in-out infinite reverse",
          }}
        />

        {/* Top shimmer line */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background:
              "linear-gradient(90deg, transparent, #38bdf8 30%, #6366f1 70%, transparent)",
            borderRadius: "28px 28px 0 0",
            opacity: 0.8,
          }}
        />

        {/* Logo */}
        <div
          style={{
            width: 120,
            height: 120,
            margin: "0 auto 1.75rem",
            position: "relative",
            zIndex: 1,
            animation: "logoPulse 2.5s ease-in-out infinite",
          }}
        >
          <Image
            src="/logo-transparent.png"
            alt="Saaphzone Technologies"
            width={120}
            height={120}
            priority
            style={{
              objectFit: "contain",
              width: "100%",
              height: "100%",
            }}
          />
        </div>

        {/* Welcome label */}
        <p
          style={{
            fontSize: "0.68rem",
            fontWeight: 700,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#38bdf8",
            marginBottom: "0.5rem",
            fontFamily: "'Inter', sans-serif",
            position: "relative",
            zIndex: 1,
          }}
        >
          Welcome to
        </p>

        {/* Brand name */}
        <h1
          style={{
            fontSize: "1.9rem",
            fontWeight: 900,
            letterSpacing: "-0.025em",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            background:
              "linear-gradient(90deg, #93c5fd, #38bdf8, #6366f1, #38bdf8, #93c5fd)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            lineHeight: 1.15,
            marginBottom: "0.6rem",
            animation: "shimmerSlide 3s linear infinite",
            position: "relative",
            zIndex: 1,
          }}
        >
          Saaphzone Technologies
        </h1>

        {/* Tagline */}
        <p
          style={{
            fontSize: "0.88rem",
            color: "rgba(255,255,255,0.45)",
            fontFamily: "'Inter', sans-serif",
            marginBottom: "0.35rem",
            lineHeight: 1.6,
            animation: "taglineFade 0.6s ease 0.4s both",
            position: "relative",
            zIndex: 1,
          }}
        >
          India&apos;s trusted clean-tech partner
        </p>

        {/* Pills */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.5rem",
            marginBottom: "2rem",
            flexWrap: "wrap",
            animation: "taglineFade 0.6s ease 0.6s both",
            position: "relative",
            zIndex: 1,
          }}
        >
          {["Clean Air", "Green Energy", "Smart Tech"].map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "0.65rem",
                fontWeight: 600,
                letterSpacing: "0.06em",
                padding: "0.25rem 0.65rem",
                borderRadius: "100px",
                background: "rgba(56,189,248,0.08)",
                border: "1px solid rgba(56,189,248,0.2)",
                color: "#7dd3fc",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Progress bar */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            height: "3px",
            background: "rgba(255,255,255,0.07)",
            borderRadius: "9999px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              background:
                "linear-gradient(90deg, #38bdf8, #6366f1, #38bdf8)",
              backgroundSize: "200% 100%",
              borderRadius: "9999px",
              animation:
                "splashProgress 3.2s linear forwards, shimmerSlide 1.5s linear infinite",
            }}
          />
        </div>

        {/* Loading dots */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "5px",
            marginTop: "1rem",
            position: "relative",
            zIndex: 1,
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: 4,
                height: 14,
                borderRadius: 2,
                background: "#38bdf8",
                opacity: 0.4,
                display: "inline-block",
                animation: `dotBounce 1s ease-in-out ${i * 0.15}s infinite`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
