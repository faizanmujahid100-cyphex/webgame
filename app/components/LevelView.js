"use client";
import { useState, useEffect } from "react";

export default function LevelView({ level, world, onComplete, onBack, isCompleted }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [fillAnswer, setFillAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [hearts, setHearts] = useState(3);
  const [streak, setStreak] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const [streakFire, setStreakFire] = useState(false);

  const lessons = level.lessons;
  const current = lessons[currentIdx];
  const progress = ((currentIdx + (showResult ? 1 : 0)) / lessons.length) * 100;
  const isLastLesson = currentIdx === lessons.length - 1;

  const handleNext = () => {
    if (currentIdx < lessons.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelectedAnswer(null);
      setFillAnswer("");
      setShowResult(false);
      setCorrect(false);
    } else {
      setShowComplete(true);
    }
  };

  const handleAnswer = (idx) => {
    if (showResult) return;
    setSelectedAnswer(idx);
    const isCorrect = idx === current.answer;
    setShowResult(true);
    setCorrect(isCorrect);

    if (isCorrect) {
      const bonusXP = streak >= 2 ? 15 : 10;
      setXpEarned(x => x + bonusXP);
      setStreak(s => s + 1);
      if (streak >= 2) {
        setStreakFire(true);
        setTimeout(() => setStreakFire(false), 1500);
      }
    } else {
      setHearts(h => Math.max(0, h - 1));
      setStreak(0);
    }
  };

  const handleFillSubmit = () => {
    if (!fillAnswer.trim()) return;
    const isCorrect = fillAnswer.trim().toLowerCase() === current.answer.toLowerCase();
    setShowResult(true);
    setCorrect(isCorrect);
    if (isCorrect) {
      setXpEarned(x => x + 10);
      setStreak(s => s + 1);
    } else {
      setHearts(h => Math.max(0, h - 1));
      setStreak(0);
    }
  };

  if (showComplete) {
    return (
      <CompletionScreen
        level={level}
        world={world}
        xpEarned={xpEarned + level.xp}
        streak={streak}
        onContinue={() => onComplete(xpEarned + level.xp)}
        isReplay={isCompleted}
      />
    );
  }

  return (
    <div className="animate-fadeInUp" style={{ maxWidth: "720px", margin: "0 auto" }}>
      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
        {/* Hearts */}
        <div style={{ display: "flex", gap: "4px" }}>
          {[...Array(3)].map((_, i) => (
            <span key={i} style={{ fontSize: "20px", filter: i < hearts ? "none" : "grayscale(1) opacity(0.3)" }}>
              ❤️
            </span>
          ))}
        </div>

        {/* Progress bar */}
        <div style={{ flex: 1 }}>
          <div className="progress-bar" style={{ height: "10px" }}>
            <div
              className="progress-fill"
              style={{
                width: `${progress}%`,
                background: `linear-gradient(90deg, ${world.color}, ${world.color}88)`,
              }}
            />
          </div>
        </div>

        {/* Streak */}
        {streak > 0 && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              background: streakFire ? "rgba(245,158,11,0.3)" : "rgba(245,158,11,0.1)",
              border: "1px solid rgba(245,158,11,0.3)",
              padding: "4px 10px",
              borderRadius: "20px",
              transition: "all 0.3s",
            }}
          >
            <span>{streakFire ? "🔥" : "⚡"}</span>
            <span style={{ color: "#f59e0b", fontWeight: "700", fontSize: "13px" }}>{streak}x</span>
          </div>
        )}

        {/* XP earned */}
        <span className="xp-badge">+{xpEarned} XP</span>
      </div>

      {/* Step indicator */}
      <div style={{ display: "flex", gap: "4px", marginBottom: "20px", justifyContent: "center" }}>
        {lessons.map((l, i) => (
          <div
            key={i}
            style={{
              width: i < currentIdx ? "20px" : i === currentIdx ? "32px" : "8px",
              height: "6px",
              borderRadius: "3px",
              background: i < currentIdx
                ? world.color
                : i === currentIdx
                ? world.color + "cc"
                : "var(--border)",
              transition: "all 0.3s",
              opacity: i > currentIdx ? 0.4 : 1,
            }}
          />
        ))}
      </div>

      {/* Current card */}
      <div
        key={currentIdx}
        className="animate-fadeInUp"
        style={{
          background: "var(--bg2)",
          border: `1px solid ${world.color}33`,
          borderRadius: "20px",
          overflow: "hidden",
        }}
      >
        {/* Card header */}
        <div
          style={{
            padding: "14px 24px",
            borderBottom: `1px solid ${world.color}22`,
            display: "flex",
            alignItems: "center",
            gap: "10px",
            background: `${world.color}08`,
          }}
        >
          <span style={{ fontSize: "20px" }}>{world.emoji}</span>
          <span style={{ fontSize: "12px", color: world.color, fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            {current.type === "lesson" ? "📖 Learn" : current.type === "quiz" ? "❓ Quiz" : current.type === "fill" ? "✏️ Fill In" : "🔗 Match"}
          </span>
          <span style={{ marginLeft: "auto", color: "var(--text2)", fontSize: "12px" }}>
            {currentIdx + 1} / {lessons.length}
          </span>
        </div>

        <div style={{ padding: "28px" }}>
          {current.type === "lesson" && (
            <LessonCard lesson={current} world={world} onNext={handleNext} isLast={isLastLesson} />
          )}
          {current.type === "quiz" && (
            <QuizCard
              lesson={current}
              selected={selectedAnswer}
              showResult={showResult}
              correct={correct}
              onSelect={handleAnswer}
              onNext={handleNext}
              isLast={isLastLesson}
              streak={streak}
            />
          )}
          {current.type === "fill" && (
            <FillCard
              lesson={current}
              value={fillAnswer}
              onChange={setFillAnswer}
              showResult={showResult}
              correct={correct}
              onSubmit={handleFillSubmit}
              onNext={handleNext}
              isLast={isLastLesson}
            />
          )}
          {current.type === "code_match" && (
            <CodeMatchCard lesson={current} onNext={handleNext} addXP={(v) => setXpEarned(x => x + v)} isLast={isLastLesson} />
          )}
        </div>
      </div>
    </div>
  );
}

function LessonCard({ lesson, world, onNext, isLast }) {
  return (
    <div>
      <h2 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "20px" }}>{lesson.title}</h2>

      {/* Markdown-ish content renderer */}
      <div style={{ marginBottom: "20px", lineHeight: "1.8", color: "var(--text)", fontSize: "15px" }}>
        <MarkdownContent text={lesson.content} />
      </div>

      {lesson.visual && (
        <div
          style={{ marginBottom: "24px" }}
          dangerouslySetInnerHTML={{ __html: lesson.visual }}
        />
      )}

      <button className="btn-primary" style={{ width: "100%" }} onClick={onNext}>
        {isLast ? "Finish Level! 🎉" : "Got it! Next →"}
      </button>
    </div>
  );
}

function MarkdownContent({ text }) {
  // Simple markdown renderer
  const lines = text.split("\n");

  return (
    <div>
      {lines.map((line, i) => {
        // Code blocks
        if (line.startsWith("```")) return null;
        if (line.match(/^\s*`[^`]+`\s*$/)) {
          return (
            <div key={i} className="code-block" style={{ marginBottom: "12px" }}>
              {line.replace(/`/g, "").trim()}
            </div>
          );
        }
        // Table rows
        if (line.startsWith("|")) {
          if (line.match(/^\|[-\s|]+\|$/)) return null;
          const cells = line.split("|").filter(c => c.trim());
          const isHeader = i > 0 && lines[i+1]?.match(/^\|[-\s|]+\|$/);
          return (
            <div key={i} style={{ display: "flex", gap: "0", marginBottom: "1px" }}>
              {cells.map((c, ci) => (
                <div
                  key={ci}
                  style={{
                    flex: 1,
                    padding: "6px 10px",
                    background: isHeader ? "rgba(124,58,237,0.2)" : ci % 2 === 0 ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.01)",
                    border: "1px solid var(--border)",
                    fontSize: "13px",
                    fontWeight: isHeader ? "600" : "400",
                  }}
                >
                  {renderInline(c.trim())}
                </div>
              ))}
            </div>
          );
        }
        // Lists
        if (line.startsWith("- ")) {
          return (
            <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "6px", paddingLeft: "4px" }}>
              <span style={{ color: "#a855f7", marginTop: "1px" }}>▸</span>
              <span>{renderInline(line.slice(2))}</span>
            </div>
          );
        }
        if (line.match(/^\d+\. /)) {
          const num = line.match(/^(\d+)\. /)[1];
          return (
            <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "6px", paddingLeft: "4px" }}>
              <span style={{ color: "#a855f7", fontWeight: "700", minWidth: "18px" }}>{num}.</span>
              <span>{renderInline(line.replace(/^\d+\. /, ""))}</span>
            </div>
          );
        }
        if (!line.trim()) return <div key={i} style={{ height: "8px" }} />;
        return <p key={i} style={{ marginBottom: "8px" }}>{renderInline(line)}</p>;
      })}
    </div>
  );
}

function renderInline(text) {
  // Handles **bold**, `code`, *italic*
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} style={{ color: "var(--text)", fontWeight: "700" }}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} style={{
          background: "rgba(124,58,237,0.2)",
          border: "1px solid rgba(124,58,237,0.3)",
          padding: "1px 6px",
          borderRadius: "4px",
          fontFamily: "'Space Mono', monospace",
          fontSize: "12px",
          color: "#a855f7",
        }}>
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

function QuizCard({ lesson, selected, showResult, correct, onSelect, onNext, isLast, streak }) {
  return (
    <div>
      <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "24px", lineHeight: "1.4" }}>
        {lesson.question}
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
        {lesson.options.map((opt, i) => {
          let btnClass = "option-btn";
          let extra = {};
          if (showResult) {
            if (i === lesson.answer) { btnClass += " correct"; }
            else if (i === selected && i !== lesson.answer) { btnClass += " wrong"; }
          }
          return (
            <button
              key={i}
              className={btnClass}
              onClick={() => onSelect(i)}
              disabled={showResult}
            >
              <span style={{ color: "var(--text2)", marginRight: "10px", fontFamily: "monospace" }}>
                {["A", "B", "C", "D"][i]}.
              </span>
              {opt}
            </button>
          );
        })}
      </div>

      {showResult && (
        <div
          className="animate-fadeInUp"
          style={{
            background: correct ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)",
            border: `1px solid ${correct ? "#10b98166" : "#ef444466"}`,
            borderRadius: "12px",
            padding: "16px",
            marginBottom: "20px",
          }}
        >
          <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
            <span style={{ fontSize: "22px" }}>{correct ? "🎉" : "💡"}</span>
            <div>
              <div style={{ fontWeight: "700", marginBottom: "4px", color: correct ? "#10b981" : "#ef4444" }}>
                {correct ? `Correct! ${streak >= 2 ? "🔥 Streak bonus!" : ""}` : "Not quite!"}
              </div>
              <div style={{ fontSize: "14px", color: "var(--text2)", lineHeight: "1.6" }}>
                {lesson.explanation}
              </div>
            </div>
          </div>
        </div>
      )}

      {showResult && (
        <button className="btn-primary" style={{ width: "100%" }} onClick={onNext}>
          {isLast ? "Complete Level! 🏆" : "Next →"}
        </button>
      )}
    </div>
  );
}

function FillCard({ lesson, value, onChange, showResult, correct, onSubmit, onNext, isLast }) {
  return (
    <div>
      <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "24px" }}>
        {lesson.question}
      </h2>

      {/* Fill in the blank display */}
      <div
        style={{
          background: "var(--bg3)",
          border: "1px solid var(--border)",
          borderRadius: "10px",
          padding: "16px 20px",
          fontFamily: "'Space Mono', monospace",
          fontSize: "16px",
          marginBottom: "20px",
          lineHeight: "1.8",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <span style={{ color: "#a29bfe" }}>{lesson.prefix}</span>
        <div
          style={{
            display: "inline-block",
            minWidth: "80px",
            borderBottom: `2px solid ${showResult ? (correct ? "#10b981" : "#ef4444") : "#7c3aed"}`,
            padding: "2px 6px",
            textAlign: "center",
            color: showResult ? (correct ? "#10b981" : "#ef4444") : "var(--text)",
            fontWeight: "700",
            transition: "border-color 0.3s",
          }}
        >
          {showResult ? lesson.answer : value || "_____"}
        </div>
        <span style={{ color: "#a29bfe" }}>{lesson.suffix}</span>
      </div>

      {!showResult && (
        <>
          <div style={{ marginBottom: "8px" }}>
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSubmit()}
              placeholder={`Type your answer... (hint: ${lesson.hint})`}
              style={{
                width: "100%",
                background: "var(--bg3)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "14px 16px",
                fontSize: "16px",
                color: "var(--text)",
                outline: "none",
                fontFamily: "'Space Mono', monospace",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => e.target.style.borderColor = "#7c3aed"}
              onBlur={(e) => e.target.style.borderColor = "var(--border)"}
              autoFocus
            />
          </div>

          <button
            className="btn-primary"
            style={{ width: "100%", opacity: value.trim() ? 1 : 0.5 }}
            onClick={onSubmit}
            disabled={!value.trim()}
          >
            Check Answer ✓
          </button>
        </>
      )}

      {showResult && (
        <>
          <div
            className="animate-fadeInUp"
            style={{
              background: correct ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)",
              border: `1px solid ${correct ? "#10b98166" : "#ef444466"}`,
              borderRadius: "12px",
              padding: "16px",
              marginBottom: "20px",
            }}
          >
            <div style={{ fontWeight: "700", marginBottom: "4px", color: correct ? "#10b981" : "#ef4444" }}>
              {correct ? "✅ Perfect!" : `❌ Answer: ${lesson.answer}`}
            </div>
            <div style={{ fontSize: "14px", color: "var(--text2)" }}>{lesson.hint}</div>
          </div>

          <button className="btn-primary" style={{ width: "100%" }} onClick={onNext}>
            {isLast ? "Complete Level! 🏆" : "Next →"}
          </button>
        </>
      )}
    </div>
  );
}

function CodeMatchCard({ lesson, onNext, addXP, isLast }) {
  const [matched, setMatched] = useState({});
  const [selectedCode, setSelectedCode] = useState(null);
  const [selectedOutput, setSelectedOutput] = useState(null);
  const [shake, setShake] = useState(false);

  const handleCodeClick = (i) => {
    if (matched[i] !== undefined) return;
    setSelectedCode(i);
    if (selectedOutput !== null) tryMatch(i, selectedOutput);
  };

  const handleOutputClick = (j) => {
    if (Object.values(matched).includes(j)) return;
    setSelectedOutput(j);
    if (selectedCode !== null) tryMatch(selectedCode, j);
  };

  const tryMatch = (ci, oi) => {
    setSelectedCode(null);
    setSelectedOutput(null);
    if (ci === oi) {
      setMatched(m => ({ ...m, [ci]: oi }));
      addXP(5);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const allDone = Object.keys(matched).length === lesson.pairs.length;

  return (
    <div>
      <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "8px" }}>{lesson.question}</h2>
      <p style={{ color: "var(--text2)", fontSize: "13px", marginBottom: "24px" }}>
        Click a code snippet, then click its matching output
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        {/* Code column */}
        <div>
          <div style={{ color: "var(--text2)", fontSize: "11px", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>Code</div>
          {lesson.pairs.map((pair, i) => (
            <button
              key={i}
              onClick={() => handleCodeClick(i)}
              style={{
                width: "100%",
                textAlign: "left",
                background: matched[i] !== undefined
                  ? "rgba(16,185,129,0.15)"
                  : selectedCode === i
                  ? "rgba(124,58,237,0.2)"
                  : "var(--bg3)",
                border: `1px solid ${matched[i] !== undefined ? "#10b98166" : selectedCode === i ? "#7c3aed" : "var(--border)"}`,
                borderRadius: "8px",
                padding: "12px",
                marginBottom: "8px",
                cursor: matched[i] !== undefined ? "default" : "pointer",
                color: matched[i] !== undefined ? "#10b981" : "var(--text)",
                fontFamily: "'Space Mono', monospace",
                fontSize: "13px",
                transition: "all 0.2s",
              }}
            >
              {matched[i] !== undefined ? "✓ " : ""}{pair.code}
            </button>
          ))}
        </div>

        {/* Output column */}
        <div>
          <div style={{ color: "var(--text2)", fontSize: "11px", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>Output</div>
          {lesson.pairs.map((pair, j) => {
            const isMatched = Object.values(matched).includes(j);
            return (
              <button
                key={j}
                onClick={() => handleOutputClick(j)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: isMatched
                    ? "rgba(16,185,129,0.15)"
                    : selectedOutput === j
                    ? "rgba(124,58,237,0.2)"
                    : "var(--bg3)",
                  border: `1px solid ${isMatched ? "#10b98166" : selectedOutput === j ? "#7c3aed" : "var(--border)"}`,
                  borderRadius: "8px",
                  padding: "12px",
                  marginBottom: "8px",
                  cursor: isMatched ? "default" : "pointer",
                  color: isMatched ? "#10b981" : "var(--text)",
                  fontSize: "13px",
                  transition: "all 0.2s",
                  animation: shake ? "xp-pop 0.3s ease" : "none",
                }}
              >
                {isMatched ? "✓ " : ""}{pair.output}
              </button>
            );
          })}
        </div>
      </div>

      {allDone && (
        <div className="animate-fadeInUp" style={{ marginTop: "16px" }}>
          <div style={{ textAlign: "center", marginBottom: "16px", color: "#10b981", fontWeight: "700" }}>
            🎉 All matched! +{lesson.pairs.length * 5} XP
          </div>
          <button className="btn-primary" style={{ width: "100%" }} onClick={onNext}>
            {isLast ? "Complete Level! 🏆" : "Next →"}
          </button>
        </div>
      )}
    </div>
  );
}

function CompletionScreen({ level, world, xpEarned, streak, onContinue, isReplay }) {
  const stars = xpEarned >= level.xp * 1.3 ? 3 : xpEarned >= level.xp * 0.8 ? 2 : 1;

  return (
    <div
      className="animate-fadeInUp"
      style={{
        maxWidth: "500px",
        margin: "0 auto",
        textAlign: "center",
        padding: "48px 24px",
      }}
    >
      {/* Confetti effect */}
      <div style={{ position: "relative", display: "inline-block", marginBottom: "24px" }}>
        <div style={{ fontSize: "80px", animation: "float 2s ease-in-out infinite" }}>🏆</div>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: ["#e94560", "#f59e0b", "#10b981", "#3b82f6", "#a855f7"][i % 5],
              animation: `confetti-fall ${1 + i * 0.2}s ease forwards`,
              transform: `rotate(${i * 45}deg) translateX(${30 + i * 5}px)`,
            }}
          />
        ))}
      </div>

      <h1
        className="font-orbitron"
        style={{
          fontSize: "28px",
          fontWeight: "900",
          background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "8px",
        }}
      >
        Level Complete!
      </h1>

      <p style={{ color: "var(--text2)", marginBottom: "32px" }}>{level.name}</p>

      {/* Stars */}
      <div style={{ fontSize: "40px", marginBottom: "24px" }}>
        {[...Array(3)].map((_, i) => (
          <span
            key={i}
            style={{
              filter: i < stars ? "none" : "grayscale(1) opacity(0.3)",
              animation: i < stars ? `star-burst 0.5s ease ${i * 0.2}s both` : "none",
            }}
          >
            ⭐
          </span>
        ))}
      </div>

      {/* Stats */}
      <div
        style={{
          background: "var(--bg2)",
          border: "1px solid var(--border)",
          borderRadius: "16px",
          padding: "24px",
          marginBottom: "24px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
        }}
      >
        {[
          { label: "XP Earned", value: `+${xpEarned}`, emoji: "⚡", color: "#a855f7" },
          { label: "Best Streak", value: `${streak}x`, emoji: "🔥", color: "#f59e0b" },
          { label: "Stars", value: `${stars}/3`, emoji: "⭐", color: "#f59e0b" },
          { label: "Status", value: isReplay ? "Replayed" : "Complete!", emoji: "✅", color: "#10b981" },
        ].map((stat, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: "22px", marginBottom: "4px" }}>{stat.emoji}</div>
            <div style={{ fontSize: "22px", fontWeight: "800", color: stat.color }}>{stat.value}</div>
            <div style={{ fontSize: "11px", color: "var(--text2)" }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <button
        className="btn-primary"
        style={{ width: "100%", padding: "16px", fontSize: "16px" }}
        onClick={onContinue}
      >
        Continue → 🗺️
      </button>
    </div>
  );
}
