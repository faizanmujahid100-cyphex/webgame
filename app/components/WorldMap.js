"use client";
import { COURSES, getCourseStats, getWorldPoints } from "../../lib/gameData";

export default function WorldMap({ worlds, progress, onSelectWorld }) {
  const standalone = worlds.filter((w) => !w.course);

  return (
    <div className="animate-fadeInUp">
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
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
          Each world teaches you a new skill. Complete them all to become a Full Stack Hero!
        </p>
      </div>

      {/* Courses — grouped worlds scored out of a fixed total */}
      {COURSES.map((course) => (
        <CourseSection
          key={course.id}
          courseId={course.id}
          progress={progress}
          onSelectWorld={onSelectWorld}
        />
      ))}

      {/* Standalone worlds */}
      {standalone.length > 0 && (
        <>
          {COURSES.length > 0 && (
            <div style={{ maxWidth: "1100px", margin: "0 auto 20px", display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
              <span className="font-orbitron" style={{ color: "var(--text2)", fontSize: "13px", letterSpacing: "1px" }}>
                MORE WORLDS
              </span>
              <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
            </div>
          )}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
              maxWidth: "1100px",
              margin: "0 auto",
            }}
          >
            {standalone.map((world, idx) => (
              <WorldCard
                key={world.id}
                world={world}
                idx={idx}
                progress={progress[world.id] || {}}
                onSelect={() => onSelectWorld(world)}
              />
            ))}
          </div>
        </>
      )}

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

/* ── A course: a banner scored out of totalPoints, then its worlds ───────── */
function CourseSection({ courseId, progress, onSelectWorld }) {
  const stats = getCourseStats(courseId, progress);
  if (!stats || stats.worlds.length === 0) return null;

  const { course, worlds, earned, total, pct, worldsDone, worldsTotal, isComplete } = stats;

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto 48px" }}>
      {/* Course banner with the X / 500 point counter */}
      <div
        style={{
          background: `linear-gradient(135deg, ${course.color}22, ${course.color}0a)`,
          border: `1px solid ${isComplete ? "#10b98188" : course.color + "55"}`,
          borderRadius: "20px",
          padding: "24px 28px",
          marginBottom: "20px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {isComplete && (
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "160px",
              height: "160px",
              background: "radial-gradient(circle at top right, rgba(16,185,129,0.25), transparent 70%)",
              pointerEvents: "none",
            }}
          />
        )}

        <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap", marginBottom: "18px" }}>
          <div style={{ fontSize: "42px", filter: `drop-shadow(0 0 14px ${course.color}66)` }}>{course.emoji}</div>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <h2
                className="font-orbitron"
                style={{ fontSize: "22px", fontWeight: "900", color: course.color, margin: 0 }}
              >
                {course.name}
              </h2>
              <span
                style={{
                  background: `${course.color}22`,
                  border: `1px solid ${course.color}55`,
                  color: course.color,
                  fontSize: "11px",
                  fontWeight: "700",
                  padding: "3px 10px",
                  borderRadius: "20px",
                  letterSpacing: "0.5px",
                }}
              >
                COURSE
              </span>
              {isComplete && (
                <span
                  style={{
                    background: "rgba(16,185,129,0.2)",
                    border: "1px solid #10b98166",
                    color: "#10b981",
                    fontSize: "11px",
                    fontWeight: "700",
                    padding: "3px 10px",
                    borderRadius: "20px",
                  }}
                >
                  🏆 Course Complete
                </span>
              )}
            </div>
            <p style={{ color: "var(--text2)", fontSize: "13px", margin: "6px 0 0", lineHeight: "1.5" }}>
              {course.description}
            </p>
          </div>

          {/* The big score: earned / 500 */}
          <div style={{ textAlign: "center", minWidth: "120px" }}>
            <div
              className="font-orbitron"
              style={{
                fontSize: "34px",
                fontWeight: "900",
                lineHeight: 1,
                color: isComplete ? "#10b981" : course.color,
              }}
            >
              {earned}
              <span style={{ fontSize: "18px", color: "var(--text2)", fontWeight: "700" }}>/{total}</span>
            </div>
            <div style={{ color: "var(--text2)", fontSize: "11px", marginTop: "4px", letterSpacing: "1px" }}>
              COURSE POINTS
            </div>
          </div>
        </div>

        {/* Course progress bar */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", fontSize: "11px" }}>
            <span style={{ color: "var(--text2)" }}>
              {worldsDone}/{worldsTotal} worlds • {stats.levelsDone}/{stats.levelsTotal} levels
            </span>
            <span style={{ color: isComplete ? "#10b981" : course.color, fontWeight: "700" }}>{pct}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${pct}%`,
                background: isComplete
                  ? "linear-gradient(90deg, #10b981, #34d399)"
                  : `linear-gradient(90deg, ${course.color}, ${course.color}88)`,
              }}
            />
          </div>

          {/* Per-world point chips: 100 points each */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "14px" }}>
            {worlds.map((w) => {
              const done = progress[w.id]?.completedLevels || [];
              const wEarned = w.levels.reduce((s, l) => (done.includes(l.id) ? s + l.xp : s), 0);
              const wTotal = getWorldPoints(w);
              const full = wEarned >= wTotal;
              return (
                <div
                  key={w.id}
                  style={{
                    background: full ? "rgba(16,185,129,0.15)" : "var(--bg3)",
                    border: `1px solid ${full ? "#10b98166" : "var(--border)"}`,
                    borderRadius: "20px",
                    padding: "4px 12px",
                    fontSize: "11px",
                    color: full ? "#10b981" : "var(--text2)",
                    fontWeight: full ? "700" : "400",
                    whiteSpace: "nowrap",
                  }}
                >
                  {w.emoji} {w.name} {wEarned}/{wTotal}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* The course's worlds */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {worlds.map((world, idx) => (
          <WorldCard
            key={world.id}
            world={world}
            idx={idx}
            progress={progress[world.id] || {}}
            onSelect={() => onSelectWorld(world)}
            showPoints
          />
        ))}
      </div>
    </div>
  );
}

/* ── One world card ─────────────────────────────────────────────────────── */
function WorldCard({ world, idx, progress, onSelect, showPoints }) {
  const worldProgress = progress || {};
  const completedLevels = worldProgress.completedLevels || [];
  const completedCount = completedLevels.length;
  const totalLevels = world.levels.length;
  const pct = Math.round((completedCount / totalLevels) * 100);
  const isStarted = completedCount > 0;
  const isComplete = completedCount >= totalLevels;
  const pointsEarned = world.levels.reduce((s, l) => (completedLevels.includes(l.id) ? s + l.xp : s), 0);
  const pointsTotal = getWorldPoints(world);

  return (
    <div
      onClick={onSelect}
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
        {world.levels.map((level) => {
          const done = completedLevels.includes(level.id);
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

      {/* Points / XP earned */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="xp-badge">
          {showPoints ? `🏅 ${pointsEarned}/${pointsTotal} pts` : `⚡ ${worldProgress.xp || 0} XP`}
        </span>
        <span style={{ color: world.color, fontSize: "13px", fontWeight: "600" }}>
          {isComplete ? "Replay →" : isStarted ? "Continue →" : "Start →"}
        </span>
      </div>
    </div>
  );
}
