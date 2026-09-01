"use client";
import { useState, useEffect } from "react";
import { WORLDS, getTotalXP, getLevel, getCourse, getCourseStats, getWorldPoints } from "../lib/gameData";
import WorldMap from "./components/WorldMap";
import LevelView from "./components/LevelView";
import ProfileBar from "./components/ProfileBar";
import Onboarding from "./components/Onboarding";

export default function Home() {
  const [progress, setProgress] = useState({});
  const [view, setView] = useState("map"); // map | level | world
  const [activeWorld, setActiveWorld] = useState(null);
  const [activeLevel, setActiveLevel] = useState(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [xpAnimation, setXpAnimation] = useState(null);
  const [playerName, setPlayerName] = useState("Hero");

  useEffect(() => {
    const saved = localStorage.getItem("webquest_progress");
    const name = localStorage.getItem("webquest_name");
    const seen = localStorage.getItem("webquest_seen");
    if (saved) setProgress(JSON.parse(saved));
    if (name) setPlayerName(name);
    if (!seen) setShowOnboarding(true);
  }, []);

  const saveProgress = (newProgress) => {
    setProgress(newProgress);
    localStorage.setItem("webquest_progress", JSON.stringify(newProgress));
  };

  const handleLevelComplete = (worldId, levelId, xpEarned) => {
    const newProgress = {
      ...progress,
      [worldId]: {
        ...(progress[worldId] || {}),
        xp: (progress[worldId]?.xp || 0) + xpEarned,
        completedLevels: [...(progress[worldId]?.completedLevels || []), levelId],
      },
    };
    saveProgress(newProgress);
    setXpAnimation(xpEarned);
    setTimeout(() => setXpAnimation(null), 2000);
    setView("world");
    setActiveLevel(null);
  };

  const handleStart = (name) => {
    setPlayerName(name);
    localStorage.setItem("webquest_name", name);
    localStorage.setItem("webquest_seen", "1");
    setShowOnboarding(false);
  };

  const totalXP = getTotalXP(progress);
  const levelInfo = getLevel(totalXP);

  if (showOnboarding) return <Onboarding onStart={handleStart} />;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", position: "relative" }}>
      {/* Animated background particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${8 + Math.random() * 12}s`,
              animationDelay: `${Math.random() * 8}s`,
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
            }}
          />
        ))}
      </div>

      {/* XP popup animation */}
      {xpAnimation && (
        <div
          style={{
            position: "fixed",
            top: "80px",
            right: "24px",
            zIndex: 1000,
            background: "linear-gradient(135deg, #7c3aed, #a855f7)",
            color: "white",
            padding: "12px 24px",
            borderRadius: "12px",
            fontWeight: "800",
            fontSize: "20px",
            animation: "fadeInUp 0.5s ease, confetti-fall 2s ease forwards",
            boxShadow: "0 8px 32px rgba(124,58,237,0.6)",
          }}
        >
          +{xpAnimation} XP ⚡
        </div>
      )}

      <div style={{ position: "relative", zIndex: 1 }}>
        <ProfileBar
          playerName={playerName}
          totalXP={totalXP}
          levelInfo={levelInfo}
          progress={progress}
          onBack={view !== "map" ? () => {
            if (view === "level") { setView("world"); setActiveLevel(null); }
            else { setView("map"); setActiveWorld(null); }
          } : null}
        />

        <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 16px" }}>
          {view === "map" && (
            <WorldMap
              worlds={WORLDS}
              progress={progress}
              onSelectWorld={(world) => {
                setActiveWorld(world);
                setView("world");
              }}
            />
          )}

          {view === "world" && activeWorld && (
            <WorldLevels
              world={activeWorld}
              progress={progress[activeWorld.id] || {}}
              allProgress={progress}
              onSelectLevel={(level) => {
                setActiveLevel(level);
                setView("level");
              }}
              onBack={() => { setView("map"); setActiveWorld(null); }}
            />
          )}

          {view === "level" && activeLevel && activeWorld && (
            <LevelView
              level={activeLevel}
              world={activeWorld}
              onComplete={(xp) => handleLevelComplete(activeWorld.id, activeLevel.id, xp)}
              onBack={() => { setView("world"); setActiveLevel(null); }}
              isCompleted={(progress[activeWorld.id]?.completedLevels || []).includes(activeLevel.id)}
            />
          )}
        </main>
      </div>
    </div>
  );
}

function WorldLevels({ world, progress, allProgress, onSelectLevel, onBack }) {
  const completedLevels = progress.completedLevels || [];
  const course = world.course ? getCourse(world.course) : null;
  const courseStats = course ? getCourseStats(course.id, allProgress || {}) : null;
  const worldPointsTotal = getWorldPoints(world);
  const worldPointsEarned = world.levels.reduce(
    (s, l) => (completedLevels.includes(l.id) ? s + l.xp : s),
    0
  );

  return (
    <div className="animate-fadeInUp">
      {/* World header */}
      <div
        style={{
          background: `linear-gradient(135deg, ${world.color}22, ${world.color}11)`,
          border: `1px solid ${world.color}44`,
          borderRadius: "20px",
          padding: "32px",
          marginBottom: "32px",
          textAlign: "center",
        }}
      >
        {course && (
          <div
            style={{
              display: "inline-block",
              background: `${course.color}1a`,
              border: `1px solid ${course.color}55`,
              color: course.color,
              borderRadius: "20px",
              padding: "4px 14px",
              fontSize: "12px",
              fontWeight: "700",
              letterSpacing: "0.5px",
              marginBottom: "12px",
            }}
          >
            {course.emoji} {course.name} — {courseStats.earned}/{courseStats.total} points
          </div>
        )}
        <div style={{ fontSize: "64px", marginBottom: "12px", animation: "float 3s ease-in-out infinite" }}>
          {world.emoji}
        </div>
        <h1 className="font-orbitron" style={{ fontSize: "28px", fontWeight: "900", color: world.color, marginBottom: "8px" }}>
          {world.name}
        </h1>
        <p style={{ color: "var(--text2)", fontSize: "16px" }}>{world.description}</p>
        <div style={{ marginTop: "16px", display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
          {course && (
            <span className="xp-badge">
              🏅 {worldPointsEarned}/{worldPointsTotal} world points
            </span>
          )}
          <span className="xp-badge">
            ⚡ {progress.xp || 0} XP earned
          </span>
          <span style={{ color: "var(--text2)", fontSize: "13px", alignSelf: "center" }}>
            {completedLevels.length}/{world.levels.length} levels done
          </span>
        </div>
      </div>

      {/* Levels path */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "600px", margin: "0 auto" }}>
        {world.levels.map((level, idx) => {
          const isCompleted = completedLevels.includes(level.id);
          const isLocked = idx > 0 && !completedLevels.includes(world.levels[idx - 1].id);
          const lessonCount = level.lessons.length;
          const quizCount = level.lessons.filter(l => l.type === "quiz").length;

          return (
            <div
              key={level.id}
              onClick={() => !isLocked && onSelectLevel(level)}
              style={{
                background: isCompleted
                  ? `linear-gradient(135deg, rgba(16,185,129,0.15), rgba(16,185,129,0.05))`
                  : isLocked
                  ? "rgba(255,255,255,0.03)"
                  : "var(--bg2)",
                border: `1px solid ${isCompleted ? "#10b98166" : isLocked ? "var(--border)" : world.color + "44"}`,
                borderRadius: "16px",
                padding: "20px 24px",
                cursor: isLocked ? "not-allowed" : "pointer",
                opacity: isLocked ? 0.5 : 1,
                transition: "all 0.3s",
                display: "flex",
                alignItems: "center",
                gap: "16px",
                animationDelay: `${idx * 0.1}s`,
              }}
              className={!isLocked ? "card" : ""}
            >
              {/* Level icon */}
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  background: isCompleted
                    ? "rgba(16,185,129,0.2)"
                    : isLocked
                    ? "rgba(255,255,255,0.05)"
                    : `${world.color}33`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "22px",
                  flexShrink: 0,
                  border: `2px solid ${isCompleted ? "#10b981" : isLocked ? "var(--border)" : world.color}`,
                }}
              >
                {isCompleted ? "✅" : isLocked ? "🔒" : idx === 0 ? "🌟" : "⚔️"}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "700", fontSize: "16px", marginBottom: "4px" }}>
                  Level {idx + 1}: {level.name}
                </div>
                <div style={{ color: "var(--text2)", fontSize: "12px", display: "flex", gap: "12px" }}>
                  <span>📚 {lessonCount} lessons</span>
                  <span>❓ {quizCount} quizzes</span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span className="xp-badge">+{level.xp} {course ? "pts" : "XP"}</span>
                {!isLocked && !isCompleted && (
                  <span style={{ color: world.color, fontSize: "20px" }}>→</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
