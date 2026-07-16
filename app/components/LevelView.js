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
  const [mode, setMode] = useState(null); // null | "learn" | "test"
  const [marks, setMarks] = useState(0);

  const allLessons = level.lessons;
  const questionItems = allLessons.filter(l => l.type !== "lesson");
  const isTest = mode === "test";
  const lessons = isTest && questionItems.length > 0 ? questionItems : allLessons;
  const marksPer = 500 / (questionItems.length || 1);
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
      if (isTest) setMarks(m => m + marksPer);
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
      if (isTest) setMarks(m => m + marksPer);
    } else {
      setHearts(h => Math.max(0, h - 1));
      setStreak(0);
    }
  };

  if (!mode) {
    return <ModeSelect level={level} world={world} onPick={setMode} questionCount={questionItems.length} />;
  }

  if (showComplete) {
    if (isTest) {
      const score = Math.min(500, Math.round(marks));
      const testXP = Math.round(level.xp * (score / 500)) + xpEarned;
      return (
        <TestResultScreen
          level={level}
          world={world}
          score={score}
          xpEarned={testXP}
          onContinue={() => onComplete(testXP)}
        />
      );
    }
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
        {/* Hearts (learning) or Marks (test) */}
        {isTest ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "rgba(224,49,45,0.12)",
              border: "1px solid rgba(224,49,45,0.35)",
              padding: "4px 12px",
              borderRadius: "20px",
            }}
          >
            <span>🎯</span>
            <span style={{ color: "#ff6b6b", fontWeight: "700", fontSize: "13px" }}>
              {Math.round(marks)} / 500
            </span>
          </div>
        ) : (
          <div style={{ display: "flex", gap: "4px" }}>
            {[...Array(3)].map((_, i) => (
              <span key={i} style={{ fontSize: "20px", filter: i < hearts ? "none" : "grayscale(1) opacity(0.3)" }}>
                ❤️
              </span>
            ))}
          </div>
        )}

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
          {isTest && (
            <span
              style={{
                fontSize: "10px",
                fontWeight: "800",
                letterSpacing: "1px",
                color: "#ff6b6b",
                background: "rgba(224,49,45,0.15)",
                border: "1px solid rgba(224,49,45,0.4)",
                padding: "2px 8px",
                borderRadius: "10px",
              }}
            >
              📝 TEST
            </span>
          )}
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
              testMode={isTest}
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
              testMode={isTest}
            />
          )}
          {current.type === "code_match" && (
            <CodeMatchCard
              key={currentIdx}
              lesson={current}
              onNext={handleNext}
              addXP={(v) => setXpEarned(x => x + v)}
              isLast={isLastLesson}
              testMode={isTest}
              onTestResult={(perfect) => perfect && setMarks(m => m + marksPer)}
            />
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

function QuizCard({ lesson, selected, showResult, correct, onSelect, onNext, isLast, streak, testMode }) {
  return (
    <div>
      <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "24px", lineHeight: "1.4" }}>
        {lesson.question}
      </h2>

      {lesson.visual && (
        <div
          style={{ marginBottom: "20px" }}
          dangerouslySetInnerHTML={{ __html: lesson.visual }}
        />
      )}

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
              {testMode ? (
                !correct && (
                  <div style={{ fontSize: "14px", color: "var(--text2)", lineHeight: "1.6" }}>
                    Correct answer: <strong>{lesson.options[lesson.answer]}</strong>
                  </div>
                )
              ) : (
                <div style={{ fontSize: "14px", color: "var(--text2)", lineHeight: "1.6" }}>
                  {lesson.explanation}
                </div>
              )}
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

function FillCard({ lesson, value, onChange, showResult, correct, onSubmit, onNext, isLast, testMode }) {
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
              placeholder={testMode ? "Type your answer..." : `Type your answer... (hint: ${lesson.hint})`}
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
            {!testMode && <div style={{ fontSize: "14px", color: "var(--text2)" }}>{lesson.hint}</div>}
          </div>

          <button className="btn-primary" style={{ width: "100%" }} onClick={onNext}>
            {isLast ? "Complete Level! 🏆" : "Next →"}
          </button>
        </>
      )}
    </div>
  );
}

function CodeMatchCard({ lesson, onNext, addXP, isLast, testMode, onTestResult }) {
  const [matched, setMatched] = useState({});
  const [selectedCode, setSelectedCode] = useState(null);
  const [selectedOutput, setSelectedOutput] = useState(null);
  const [shake, setShake] = useState(false);
  const [wrongTries, setWrongTries] = useState(0);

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
      const newMatched = { ...matched, [ci]: oi };
      setMatched(newMatched);
      addXP(5);
      if (testMode && onTestResult && Object.keys(newMatched).length === lesson.pairs.length) {
        onTestResult(wrongTries === 0);
      }
    } else {
      setWrongTries(w => w + 1);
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
          <div style={{ color: "var(--text2)", fontSize: "11px", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>{lesson.leftLabel || "Code"}</div>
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
          <div style={{ color: "var(--text2)", fontSize: "11px", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>{lesson.rightLabel || "Output"}</div>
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

function ModeSelect({ level, world, onPick, questionCount }) {
  const modes = [
    {
      key: "learn",
      emoji: "📖",
      title: "Learning Mode",
      desc: "Definitions and explanations first — learn each concept, then answer the questions with hints and feedback.",
      color: "#10b981",
    },
    {
      key: "test",
      emoji: "📝",
      title: "Test Mode",
      desc: `Questions only — no lessons, no hints. Answer all ${questionCount} questions and get your marks out of 500 at the end.`,
      color: "#e0312d",
    },
  ];

  return (
    <div className="animate-fadeInUp" style={{ maxWidth: "560px", margin: "24px auto", textAlign: "center" }}>
      <div style={{ fontSize: "56px", marginBottom: "8px", animation: "float 3s ease-in-out infinite" }}>
        {world.emoji}
      </div>
      <h1 style={{ fontSize: "24px", fontWeight: "800", marginBottom: "6px" }}>{level.name}</h1>
      <p style={{ color: "var(--text2)", marginBottom: "28px" }}>Choose how you want to play this level</p>

      <div style={{ display: "grid", gap: "16px" }}>
        {modes.map((m) => (
          <button
            key={m.key}
            onClick={() => onPick(m.key)}
            className="card"
            style={{
              background: "var(--bg2)",
              border: `1px solid ${m.color}55`,
              borderRadius: "16px",
              padding: "20px 24px",
              cursor: "pointer",
              textAlign: "left",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              transition: "all 0.3s",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                background: `${m.color}22`,
                border: `2px solid ${m.color}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                flexShrink: 0,
              }}
            >
              {m.emoji}
            </div>
            <div>
              <div style={{ fontWeight: "800", fontSize: "17px", color: m.color, marginBottom: "4px" }}>
                {m.title}
              </div>
              <div style={{ fontSize: "13px", color: "var(--text2)", lineHeight: "1.5" }}>{m.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function TestResultScreen({ level, world, score, xpEarned, onContinue }) {
  const pct = Math.round((score / 500) * 100);
  const grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B" : pct >= 60 ? "C" : pct >= 50 ? "D" : "F";
  const passed = pct >= 50;
  const stars = pct >= 90 ? 3 : pct >= 65 ? 2 : pct >= 40 ? 1 : 0;

  return (
    <div
      className="animate-fadeInUp"
      style={{ maxWidth: "500px", margin: "0 auto", textAlign: "center", padding: "48px 24px" }}
    >
      <div style={{ fontSize: "72px", marginBottom: "16px", animation: "float 2s ease-in-out infinite" }}>
        {passed ? "🏅" : "📉"}
      </div>

      <h1
        className="font-orbitron"
        style={{
          fontSize: "26px",
          fontWeight: "900",
          background: passed
            ? "linear-gradient(135deg, #10b981, #55efc4)"
            : "linear-gradient(135deg, #ef4444, #f59e0b)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "8px",
        }}
      >
        {passed ? "Test Passed!" : "Test Complete"}
      </h1>
      <p style={{ color: "var(--text2)", marginBottom: "28px" }}>{level.name} — Test Mode</p>

      {/* Big score */}
      <div
        style={{
          background: "var(--bg2)",
          border: `1px solid ${world.color}44`,
          borderRadius: "20px",
          padding: "28px",
          marginBottom: "20px",
        }}
      >
        <div style={{ fontSize: "13px", color: "var(--text2)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
          Your Marks
        </div>
        <div style={{ fontSize: "48px", fontWeight: "900", color: passed ? "#10b981" : "#ef4444" }}>
          {score}
          <span style={{ fontSize: "22px", color: "var(--text2)", fontWeight: "600" }}> / 500</span>
        </div>

        {/* Score bar */}
        <div className="progress-bar" style={{ height: "12px", marginTop: "16px" }}>
          <div
            className="progress-fill"
            style={{
              width: `${pct}%`,
              background: passed
                ? "linear-gradient(90deg, #10b981, #55efc4)"
                : "linear-gradient(90deg, #ef4444, #f59e0b)",
            }}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginTop: "20px" }}>
          <div>
            <div style={{ fontSize: "20px", fontWeight: "800", color: "#74b9ff" }}>{pct}%</div>
            <div style={{ fontSize: "11px", color: "var(--text2)" }}>Percentage</div>
          </div>
          <div>
            <div style={{ fontSize: "20px", fontWeight: "800", color: "#fdcb6e" }}>{grade}</div>
            <div style={{ fontSize: "11px", color: "var(--text2)" }}>Grade</div>
          </div>
          <div>
            <div style={{ fontSize: "20px", fontWeight: "800", color: "#a855f7" }}>+{xpEarned}</div>
            <div style={{ fontSize: "11px", color: "var(--text2)" }}>XP Earned</div>
          </div>
        </div>
      </div>

      {/* Stars */}
      <div style={{ fontSize: "36px", marginBottom: "24px" }}>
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
