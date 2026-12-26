"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function WelcomeSplash() {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // 2.5 seconds before hiding
    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("saaphzone:splash", "1");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;
  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Saaphzone Technologies"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        background: "rgba(11, 18, 32, 0.6)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg, #0b1220 0%, #111827 50%, #030712 100%)",
          borderRadius: "20px",
          border: "1px solid rgba(99, 102, 241, 0.35)",
          boxShadow: "0 30px 80px rgba(0, 0, 0, 0.6), 0 0 60px rgba(99, 102, 241, 0.25)",
          padding: "2.5rem 2rem",
          textAlign: "center",
          maxWidth: "420px",
          width: "90vw",
        }}
      >
        {/* Square White Logo Container */}
        <div
          style={{
            width: "88px",
            height: "88px",
            margin: "0 auto 1.5rem auto",
            borderRadius: "16px", // Changed from 50% to 16px for a rounded square
            background: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 40px rgba(255, 255, 255, 0.2), 0 0 60px rgba(99, 102, 241, 0.4)",
            padding: "8px", // Reduced padding so the logo gets bigger
          }}
        >
          <Image
            src="/Saaphzone_logo.jpeg"
            alt="Saaphzone Technologies"
            width={72}
            height={72}
            priority
            style={{
              objectFit: "contain",
              width: "100%", // Ensures the image fills the available inner space
              height: "100%",
            }}
          />
        </div>

        <p
          style={{
            fontSize: "0.72rem",
            fontWeight: 600,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "rgba(255, 255, 255, 0.5)",
            marginBottom: "0.6rem",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Welcome to
        </p>

        <h1
          style={{
            fontSize: "1.75rem",
            fontWeight: 900,
            letterSpacing: "-0.02em",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            background: "linear-gradient(90deg, #a5b4fc, #6366f1, #a5b4fc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            lineHeight: 1.15,
            marginBottom: "0.85rem",
          }}
        >
          Saaphzone Technologies
        </h1>

        <p
          style={{
            fontSize: "0.85rem",
            color: "rgba(255, 255, 255, 0.55)",
            fontFamily: "'Inter', sans-serif",
            marginBottom: "2rem",
          }}
        >
          India&apos;s trusted clean-tech partner
        </p>

        <div
          style={{
            width: "160px",
            height: "3px",
            background: "rgba(255, 255, 255, 0.1)",
            borderRadius: "9999px",
            overflow: "hidden",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              height: "100%",
              background: "linear-gradient(90deg, #818cf8, #6366f1)",
              borderRadius: "9999px",
              animation: "splashProgress 2.5s linear forwards",
            }}
          />
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes splashProgress {
              from { width: 0%; }
              to { width: 100%; }
            }
          `,
        }}
      />
    </div>
  );
}