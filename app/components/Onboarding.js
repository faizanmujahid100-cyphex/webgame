"use client";
import { useState } from "react";

export default function Onboarding({ onStart }) {
  const [name, setName] = useState("");
  const [step, setStep] = useState(0);

  const features = [
    { emoji: "🏆", title: "Earn XP & Level Up", desc: "Complete lessons and quizzes to gain experience points and unlock new worlds" },
    { emoji: "🎮", title: "Learn by Playing", desc: "Fill-in-the-blank, multiple choice, and code matching — never boring!" },
    { emoji: "🗺️", title: "5 Worlds to Explore", desc: "HTML, CSS, JavaScript, PHP, and jQuery — all from your actual syllabus" },
    { emoji: "⚡", title: "Instant Feedback", desc: "Know immediately if you're right or wrong, with full explanations" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background effect */}
      <div
        style={{
          position: "absolute",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: "520px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {step === 0 && (
          <div className="animate-fadeInUp" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "80px", marginBottom: "20px", animation: "float 3s ease-in-out infinite" }}>
              🌐
            </div>
            <h1
              className="font-orbitron"
              style={{
                fontSize: "36px",
                fontWeight: "900",
                background: "linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: "12px",
              }}
            >
              WebQuest
            </h1>
            <p style={{ color: "var(--text2)", fontSize: "18px", marginBottom: "40px", lineHeight: "1.6" }}>
              Your gamified journey to mastering web development
            </p>

            <div style={{ display: "grid", gap: "12px", marginBottom: "32px", textAlign: "left" }}>
              {features.map((f, i) => (
                <div
                  key={i}
                  style={{
                    background: "var(--bg2)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "14px 16px",
                    display: "flex",
                    gap: "12px",
                    alignItems: "center",
                    animationDelay: `${i * 0.1}s`,
                  }}
                  className="animate-slideIn"
                >
                  <span style={{ fontSize: "28px" }}>{f.emoji}</span>
                  <div>
                    <div style={{ fontWeight: "600", fontSize: "14px", marginBottom: "2px" }}>{f.title}</div>
                    <div style={{ color: "var(--text2)", fontSize: "12px" }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn-primary" style={{ width: "100%", padding: "16px", fontSize: "16px" }} onClick={() => setStep(1)}>
              Start My Journey →
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="animate-fadeInUp" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "64px", marginBottom: "20px" }}>🧙</div>
            <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "8px" }}>What's your name?</h2>
            <p style={{ color: "var(--text2)", marginBottom: "32px" }}>
              We'll use it to personalize your learning journey
            </p>

            <input
              type="text"
              placeholder="Enter your name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && name.trim() && onStart(name.trim())}
              style={{
                width: "100%",
                background: "var(--bg2)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "16px 20px",
                fontSize: "18px",
                color: "var(--text)",
                marginBottom: "24px",
                outline: "none",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => e.target.style.borderColor = "#7c3aed"}
              onBlur={(e) => e.target.style.borderColor = "var(--border)"}
              autoFocus
            />

            <button
              className="btn-primary"
              style={{ width: "100%", padding: "16px", fontSize: "16px", opacity: name.trim() ? 1 : 0.5 }}
              onClick={() => name.trim() && onStart(name.trim())}
              disabled={!name.trim()}
            >
              Begin Adventure, {name || "Hero"}! ⚔️
            </button>

            <button
              className="btn-secondary"
              style={{ width: "100%", marginTop: "12px" }}
              onClick={() => setStep(0)}
            >
              ← Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
