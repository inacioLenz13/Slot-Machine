import React, { useState } from "react";
import { motion } from "framer-motion"; 
import "./index.css";

const symbols = ["🍒", "🍋", "🍇", "🍉", "⭐", "💎"];

export default function App() {
  const [slots, setSlots] = useState(["🍒", "🍒", "🍒"]);
  const [credits, setCredits] = useState(100);
  const [spinning, setSpinning] = useState(false);
  const [plays, setPlays] = useState(0);
  const [showCoins, setShowCoins] = useState(false);

  const spin = () => {
    if (credits <= 0 || spinning) return;

    setCredits((c) => c - 10);
    setSpinning(true);
    setPlays((prev) => prev + 1);

    // Se for a terceira jogada, garante vitória (3 cerejas)
    const isThirdPlay = plays + 1 === 3;

    const newSlots = isThirdPlay
      ? ["🍒", "🍒", "🍒"]  // vitória garantida na 3ª jogada
      : Array.from({ length: 3 }, () => {
          const randomIndex = Math.floor(Math.random() * symbols.length);
          return symbols[randomIndex];
        });

    setTimeout(() => {
      setSlots(newSlots);
      setSpinning(false);

      if (newSlots.every((val) => val === newSlots[0])) {
        setCredits((c) => c + 50);

        // Explosão de moedas sempre que houver vitória
        setShowCoins(true);
        setTimeout(() => setShowCoins(false), 3000);
      }
    }, 1000);
  };

  return (
    <>
      {showCoins && (
        <div className="coin-explosion">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="coin"
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
              animate={{
                opacity: 1,
                x: (Math.random() - 0.5) * window.innerWidth,
                y: (Math.random() - 0.5) * window.innerHeight,
                rotate: Math.random() * 720,
                scale: [0.5, 1, 0],
              }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              💰
            </motion.div>
          ))}
        </div>
      )}

      <div className="slot-container">
        <h1>🎰 Cassino ON </h1>

        <div className="slot-display">
          {slots.map((slot, i) => (
            <motion.div
              key={i}
              className="slot"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 0.3 }}
            >
              {slot}
            </motion.div>
          ))}
        </div>

        <p className="credits">Créditos: {credits}</p>

        <button onClick={spin} disabled={spinning} className="spin-btn">
          {spinning ? "Girando..." : "Girar"}
        </button>
      </div>
    </>
  );
}
