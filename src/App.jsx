import { useState } from "react";
import "./App.css";

// ─────────────────────────────────────────────
// 🎯 HELPER: Generate a random number 1–100
// ─────────────────────────────────────────────
function getRandomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

// ─────────────────────────────────────────────
// 🏆 MAIN APP COMPONENT
// ─────────────────────────────────────────────
export default function App() {
  const MAX_ATTEMPTS = 5; // Total allowed guesses

  // ── STATE VARIABLES ──────────────────────────
  const [secretNumber, setSecretNumber] = useState(getRandomNumber()); // The number to guess
  const [guess, setGuess]               = useState("");                 // Current input value
  const [message, setMessage]           = useState("");                 // Feedback message
  const [attemptsLeft, setAttemptsLeft] = useState(MAX_ATTEMPTS);       // Remaining chances
  const [gameOver, setGameOver]         = useState(false);              // Is the game finished?
  const [won, setWon]                   = useState(false);              // Did the player win?
  const [history, setHistory]           = useState([]);                 // List of past guesses
  const [shake, setShake]               = useState(false);              // Shake animation flag

  // ── HANDLE GUESS SUBMISSION ──────────────────
  function handleGuess() {
    const num = parseInt(guess, 10);

    // Validate: must be a number between 1 and 100
    if (isNaN(num) || num < 1 || num > 100) {
      triggerShake();
      setMessage("⚠️ Please enter a valid number between 1 and 100.");
      return;
    }

    const newAttemptsLeft = attemptsLeft - 1;
    const newHistory = [{ value: num, result: "" }, ...history];

    if (num === secretNumber) {
      // ✅ Correct guess!
      newHistory[0].result = "correct";
      setHistory(newHistory);
      setMessage(`🎉 Correct! The number was ${secretNumber}!`);
      setWon(true);
      setGameOver(true);
    } else if (newAttemptsLeft === 0) {
      // ❌ Out of attempts
      newHistory[0].result = "wrong";
      setHistory(newHistory);
      setMessage(`💀 Game Over! The number was ${secretNumber}.`);
      setGameOver(true);
    } else if (num > secretNumber) {
      // 📉 Guess too high
      newHistory[0].result = "high";
      triggerShake();
      setMessage("📈 Too High! Go lower.");
    } else {
      // 📈 Guess too low
      newHistory[0].result = "low";
      triggerShake();
      setMessage("📉 Too Low! Go higher.");
    }

    setAttemptsLeft(newAttemptsLeft);
    setHistory(newHistory);
    setGuess(""); // Clear the input field after each guess
  }

  // ── SHAKE ANIMATION TRIGGER ──────────────────
  function triggerShake() {
    setShake(true);
    setTimeout(() => setShake(false), 500); // Remove class after animation
  }

  // ── RESTART THE GAME ─────────────────────────
  function handleRestart() {
    setSecretNumber(getRandomNumber());
    setGuess("");
    setMessage("");
    setAttemptsLeft(MAX_ATTEMPTS);
    setGameOver(false);
    setWon(false);
    setHistory([]);
    setShake(false);
  }

  // ── HANDLE ENTER KEY PRESS ───────────────────
  function handleKeyDown(e) {
    if (e.key === "Enter" && !gameOver) handleGuess();
  }

  // ── RENDER ────────────────────────────────────
  return (
    <div className="app">
      {/* Decorative background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <div className={`card ${shake ? "shake" : ""} ${won ? "card--won" : ""} ${gameOver && !won ? "card--lost" : ""}`}>

        {/* ── HEADER ── */}
        <div className="card__header">
          <span className="card__eyebrow">MIND READER</span>
          <h1 className="card__title">Guess the Number</h1>
          <p className="card__subtitle">I'm thinking of a number between <strong>1</strong> and <strong>100</strong></p>
        </div>

        {/* ── ATTEMPTS BAR ── */}
        <div className="attempts">
          <span className="attempts__label">Chances Left</span>
          <div className="attempts__pips">
            {Array.from({ length: MAX_ATTEMPTS }).map((_, i) => (
              <span
                key={i}
                className={`pip ${i < attemptsLeft ? "pip--active" : "pip--used"}`}
              />
            ))}
          </div>
          <span className="attempts__count">{attemptsLeft} / {MAX_ATTEMPTS}</span>
        </div>

        {/* ── INPUT AREA ── */}
        {!gameOver && (
          <div className="input-row">
            <input
              type="number"
              className="input"
              placeholder="Enter guess…"
              value={guess}
              min={1}
              max={100}
              onChange={(e) => setGuess(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
            />
            <button className="btn btn--primary" onClick={handleGuess}>
              Guess
            </button>
          </div>
        )}

        {/* ── FEEDBACK MESSAGE ── */}
        {message && (
          <div className={`message ${won ? "message--win" : gameOver ? "message--lose" : "message--hint"}`}>
            {message}
          </div>
        )}

        {/* ── HISTORY LIST ── */}
        {history.length > 0 && (
          <div className="history">
            <p className="history__label">Your guesses</p>
            <ul className="history__list">
              {history.map((item, i) => (
                <li key={i} className={`history__item history__item--${item.result}`}>
                  <span className="history__num">{item.value}</span>
                  <span className="history__tag">
                    {item.result === "correct" && "✓ Correct"}
                    {item.result === "high"    && "↓ Too High"}
                    {item.result === "low"     && "↑ Too Low"}
                    {item.result === "wrong"   && "✗ Wrong"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ── RESTART BUTTON ── */}
        <button className="btn btn--restart" onClick={handleRestart}>
          {gameOver ? "🔄 Play Again" : "↺ Restart"}
        </button>
      </div>
    </div>
  );
}
