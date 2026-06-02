"use client";

export default function WorldMap({ worlds, progress, onSelectWorld }) {
  return (
    <div className="animate-fadeInUp">
      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <h1
          className="font-orbitron"
          style={{
            fontSize: "clamp(24px, 5vw, 40px)",
            fontWeight: "900",
            background: "linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "12px",
          }}
        >
          Choose Your World
        </h1>
        <p style={{ color: "var(--text2)", fontSize: "16px" }}>
          Each world teaches you a new web technology. Complete them all to become a Full Stack Hero!
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {worlds.map((world, idx) => {
          const worldProgress = progress[world.id] || {};
          const completedCount = worldProgress.completedLevels?.length || 0;
          const totalLevels = world.levels.length;
          const pct = Math.round((completedCount / totalLevels) * 100);
          const isStarted = completedCount > 0;
          const isComplete = completedCount >= totalLevels;

          return (
            <div
              key={world.id}
              onClick={() => onSelectWorld(world)}
              style={{
                background: "var(--bg2)",
                border: `1px solid ${world.color}33`,
                borderRadius: "20px",
                padding: "28px",
                cursor: "pointer",
                transition: "all 0.3s",
                position: "relative",
                overflow: "hidden",
                animationDelay: `${idx * 0.1}s`,
              }}
              className="animate-fadeInUp"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.borderColor = world.color + "88";
                e.currentTarget.style.boxShadow = `0 20px 48px ${world.color}22`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = world.color + "33";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Completion glow */}
              {isComplete && (
                <div
                  style={{
                    position: "absolute",
                    top: 0, right: 0,
                    width: "60px", height: "60px",
                    background: `radial-gradient(circle at top right, rgba(16,185,129,0.3), transparent)`,
                    borderRadius: "0 20px 0 0",
                  }}
                />
              )}

              {/* Completion badge */}
              {isComplete && (
                <div
                  style={{
                    position: "absolute",
                    top: "14px",
                    right: "14px",
                    background: "rgba(16,185,129,0.2)",
                    border: "1px solid #10b98166",
                    borderRadius: "8px",
                    padding: "3px 8px",
                    fontSize: "11px",
                    color: "#10b981",
                    fontWeight: "600",
                  }}
                >
                  ✅ Complete
                </div>
              )}

              {/* World emoji */}
              <div
                style={{
                  fontSize: "52px",
                  marginBottom: "16px",
                  filter: `drop-shadow(0 0 12px ${world.color}66)`,
                  animation: isStarted ? "float 3s ease-in-out infinite" : "none",
                  display: "inline-block",
                }}
              >
                {world.emoji}
              </div>

              <h3
                className="font-orbitron"
                style={{
                  fontSize: "20px",
                  fontWeight: "700",
                  color: world.color,
                  marginBottom: "8px",
                }}
              >
                {world.name}
              </h3>

              <p style={{ color: "var(--text2)", fontSize: "13px", marginBottom: "20px", lineHeight: "1.5" }}>
                {world.description}
              </p>

              {/* Level pills */}
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "16px" }}>
                {world.levels.map((level, li) => {
                  const done = (worldProgress.completedLevels || []).includes(level.id);
                  return (
                    <div
                      key={level.id}
                      style={{
                        background: done ? `${world.color}22` : "var(--bg3)",
                        border: `1px solid ${done ? world.color + "66" : "var(--border)"}`,
                        color: done ? world.color : "var(--text2)",
                        padding: "3px 10px",
                        borderRadius: "20px",
                        fontSize: "11px",
                        fontWeight: done ? "600" : "400",
                      }}
                    >
                      {done ? "✓ " : ""}{level.name}
                    </div>
                  );
                })}
              </div>

              {/* Progress bar */}
              <div style={{ marginBottom: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span style={{ color: "var(--text2)", fontSize: "11px" }}>Progress</span>
                  <span style={{ color: world.color, fontSize: "11px", fontWeight: "600" }}>
                    {completedCount}/{totalLevels} levels
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${pct}%`,
                      background: `linear-gradient(90deg, ${world.color}, ${world.color}88)`,
                    }}
                  />
                </div>
              </div>

              {/* XP earned */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="xp-badge">⚡ {worldProgress.xp || 0} XP</span>
                <span style={{ color: world.color, fontSize: "13px", fontWeight: "600" }}>
                  {isComplete ? "Replay →" : isStarted ? "Continue →" : "Start →"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats footer */}
      <div
        style={{
          marginTop: "48px",
          background: "var(--bg2)",
          border: "1px solid var(--border)",
          borderRadius: "16px",
          padding: "20px 24px",
          display: "flex",
          justifyContent: "center",
          gap: "32px",
          flexWrap: "wrap",
        }}
      >
        {[
          { label: "Worlds", value: worlds.length, emoji: "🗺️" },
          { label: "Total Levels", value: worlds.reduce((s, w) => s + w.levels.length, 0), emoji: "⚔️" },
          { label: "Total Quizzes", value: worlds.reduce((s, w) => s + w.levels.reduce((ss, l) => ss + l.lessons.filter(x => x.type === "quiz").length, 0), 0), emoji: "❓" },
          { label: "Max XP", value: worlds.reduce((s, w) => s + w.levels.reduce((ss, l) => ss + l.xp, 0), 0), emoji: "⚡" },
        ].map((stat, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: "24px", marginBottom: "4px" }}>{stat.emoji}</div>
            <div style={{ fontSize: "22px", fontWeight: "800", color: "#a855f7" }}>{stat.value}</div>
            <div style={{ fontSize: "12px", color: "var(--text2)" }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
