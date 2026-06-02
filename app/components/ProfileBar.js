"use client";
import { WORLDS } from "../../lib/gameData";

export default function ProfileBar({ playerName, totalXP, levelInfo, progress, onBack }) {
  const progressPct = Math.min(100, ((totalXP - (levelInfo.level === 1 ? 0 : [0,200,500,900,1400][levelInfo.level-1])) / (levelInfo.next - (levelInfo.level === 1 ? 0 : [0,200,500,900,1400][levelInfo.level-1]))) * 100);

  const totalLevels = WORLDS.reduce((s, w) => s + w.levels.length, 0);
  const completedLevels = Object.values(progress).reduce((s, w) => s + (w.completedLevels?.length || 0), 0);

  return (
    <header
      style={{
        background: "rgba(10,10,15,0.95)",
        borderBottom: "1px solid var(--border)",
        padding: "12px 24px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginRight: "8px" }}>
        {onBack && (
          <button
            onClick={onBack}
            style={{
              background: "transparent",
              border: "1px solid var(--border)",
              color: "var(--text2)",
              padding: "6px 12px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "13px",
              marginRight: "4px",
            }}
          >
            ← Back
          </button>
        )}
        <span style={{ fontSize: "20px" }}>🌐</span>
        <span className="font-orbitron" style={{ fontSize: "16px", fontWeight: "900", color: "#a855f7" }}>
          WebQuest
        </span>
      </div>

      {/* Level badge */}
      <div
        style={{
          background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(168,85,247,0.2))",
          border: "1px solid rgba(124,58,237,0.4)",
          borderRadius: "8px",
          padding: "4px 12px",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ color: "#a855f7", fontWeight: "700", fontSize: "13px" }}>LVL {levelInfo.level}</span>
        <span style={{ color: "var(--text2)", fontSize: "11px" }}>{levelInfo.title}</span>
      </div>

      {/* XP bar */}
      <div style={{ flex: 1, maxWidth: "200px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
          <span className="xp-badge">⚡ {totalXP} XP</span>
          <span style={{ color: "var(--text2)", fontSize: "10px", alignSelf: "center" }}>
            {totalXP}/{levelInfo.next}
          </span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {/* Progress */}
      <div style={{ color: "var(--text2)", fontSize: "12px", whiteSpace: "nowrap" }}>
        {completedLevels}/{totalLevels} levels
      </div>

      {/* Player name */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginLeft: "auto",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #7c3aed, #ec4899)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "700",
            fontSize: "14px",
          }}
        >
          {playerName[0]?.toUpperCase()}
        </div>
        <span style={{ fontSize: "13px", fontWeight: "500" }}>{playerName}</span>
      </div>
    </header>
  );
}
