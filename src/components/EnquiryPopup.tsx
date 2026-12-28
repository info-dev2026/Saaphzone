"use client";

import { useEffect, useState } from "react";
import { X, Send } from "lucide-react";

export default function EnquiryPopup() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Only show when scrolled past 400px
    const onScroll = () => {
      if (window.scrollY > 400) {
        setVisible(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClose = () => {
    setVisible(false);
    setDismissed(true);
    // Notice: We are NOT setting sessionStorage here anymore.
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) return;

    setSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { error?: string }).error ?? "Submission failed.");
      }

      setSubmitted(true);
      setTimeout(() => {
        setVisible(false);
        setDismissed(true);
      }, 3000);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // If dismissed this load, hide it.
  if (dismissed) return null;
  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Quick enquiry form"
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 150,
        width: "min(92vw, 380px)",
        maxHeight: "calc(100vh - 48px)",
        overflowY: "auto",
        background: "#ffffff",
        borderRadius: "16px",
        border: "1px solid #e2e8f0",
        boxShadow: "0 20px 60px rgba(11, 18, 32, 0.18), 0 0 0 1px rgba(99, 102, 241, 0.08)",
        animation: "enquirySlideIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem 1.25rem",
          background: "linear-gradient(135deg, var(--brand-500), var(--brand-600))",
          borderTopLeftRadius: "16px",
          borderTopRightRadius: "16px",
          color: "white",
        }}
      >
        <div>
          <p
            style={{
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              opacity: 0.85,
              marginBottom: "0.15rem",
            }}
          >
            Quick Enquiry
          </p>
          <h3
            style={{
              fontSize: "1rem",
              fontWeight: 800,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Let&apos;s talk
          </h3>
        </div>

<button
  type="button"
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();
    handleClose();
  }}
  aria-label="Close enquiry popup"
  style={{
    background: "rgba(255,255,255,0.2)",
    border: "none",
    color: "white",
    width: "36px",
    height: "36px",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    zIndex: 200,
    pointerEvents: "auto",
    flexShrink: 0,
  }}
>
  <X size={18} />
</button>

      </div>

      {submitted ? (
        <div style={{ padding: "2rem 1.25rem", textAlign: "center" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: "#d1fae5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 0.75rem",
            }}
          >
            <Send size={20} color="#059669" />
          </div>
          <p
            style={{
              fontSize: "0.95rem",
              fontWeight: 700,
              color: "#0b1220",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              marginBottom: "0.35rem",
            }}
          >
            Thank you!
          </p>
          <p style={{ fontSize: "0.8rem", color: "#64748b" }}>
            Our team will reach out shortly.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{
            padding: "1.25rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name *"
            required
            style={inputStyle}
          />
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone number *"
            required
            style={inputStyle}
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email address *"
            required
            style={inputStyle}
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="How can we help? (optional)"
            rows={3}
            style={{ ...inputStyle, resize: "vertical", minHeight: "72px" }}
          />
          {submitError && (
            <p style={{ fontSize: "0.78rem", color: "#ef4444", margin: "0" }}>
              {submitError}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            style={{
              background: "linear-gradient(135deg, var(--brand-500), var(--brand-600))",
              color: "white",
              border: "none",
              padding: "0.75rem",
              borderRadius: "10px",
              fontSize: "0.875rem",
              fontWeight: 700,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              cursor: submitting ? "not-allowed" : "pointer",
              opacity: submitting ? 0.7 : 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
            }}
          >
            {submitting ? (
              <>
                <span style={{ width: 14, height: 14, border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.7s linear infinite", display: "inline-block" }} />
                Sending…
              </>
            ) : "Send Enquiry"}
          </button>
        </form>
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes enquirySlideIn {
              from { opacity: 0; transform: translateY(20px) scale(0.95); }
              to { opacity: 1; transform: translateY(0) scale(1); }
            }
            @keyframes spin { to { transform: rotate(360deg); } }
          `,
        }}
      />
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.6rem 0.75rem",
  borderRadius: "8px",
  border: "1px solid #e2e8f0",
  fontSize: "0.85rem",
  fontFamily: "'Inter', sans-serif",
  color: "#0b1220",
  outline: "none",
  background: "#f8fafc",
};