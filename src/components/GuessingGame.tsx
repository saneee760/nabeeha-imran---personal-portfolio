import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RefreshCcw, Send, Trophy, Hash } from "lucide-react";

export default function GuessingGame() {
  const [target, setTarget] = useState(0);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Guess a number between 1 and 100");
  const [attempts, setAttempts] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [history, setHistory] = useState<number[]>([]);

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setMessage("Guess a number between 1 and 100");
    setAttempts(0);
    setIsGameOver(false);
    setHistory([]);
  };

  const handleGuess = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isGameOver) return;

    const num = parseInt(guess);
    if (isNaN(num) || num < 1 || num > 100) {
      setMessage("Please enter a valid number (1-100)");
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    setHistory([num, ...history]);

    if (num === target) {
      setMessage(`Correct! You got it in ${newAttempts} attempts.`);
      setIsGameOver(true);
    } else if (num < target) {
      setMessage("Higher! Try a larger number.");
    } else {
      setMessage("Lower! Try a smaller number.");
    }
    setGuess("");
  };

  return (
    <div className="w-full max-w-md mx-auto p-8 bg-white border border-zinc-200 rounded-[32px] shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-zinc-900 text-white rounded-xl flex items-center justify-center">
          <Hash className="w-5 h-5" />
        </div>
        <h3 className="text-xl font-bold">Interactive Game</h3>
      </div>

      <div className="mb-8 p-6 bg-zinc-50 rounded-2xl border border-zinc-100 text-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={message}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`text-sm font-medium ${isGameOver ? "text-green-600" : "text-zinc-600"}`}
          >
            {message}
          </motion.p>
        </AnimatePresence>
        
        {isGameOver && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-2 right-2"
          >
            <Trophy className="w-4 h-4 text-amber-500" />
          </motion.div>
        )}
      </div>

      <form onSubmit={handleGuess} className="space-y-4">
        <div className="relative">
          <input
            type="number"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            disabled={isGameOver}
            placeholder="00"
            className="w-full h-16 text-center text-3xl font-display font-bold bg-white border-2 border-zinc-100 rounded-2xl focus:border-zinc-900 focus:outline-none transition-all disabled:opacity-50"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isGameOver || !guess}
            className="flex-1 h-14 bg-zinc-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Check
          </button>
          
          <button
            type="button"
            onClick={resetGame}
            className="w-14 h-14 border-2 border-zinc-100 rounded-2xl flex items-center justify-center text-zinc-400 hover:text-zinc-900 hover:border-zinc-900 transition-all cursor-pointer"
          >
            <RefreshCcw className="w-5 h-5" />
          </button>
        </div>
      </form>

      {history.length > 0 && (
        <div className="mt-8">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-3">Recent Guesses</p>
          <div className="flex flex-wrap gap-2">
            {history.slice(0, 5).map((h, i) => (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                key={i}
                className="px-3 py-1 bg-zinc-100 rounded-lg text-sm font-medium text-zinc-500"
              >
                {h}
              </motion.span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
