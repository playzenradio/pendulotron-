import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Coffin from "./Coffin";

function useCountdown(targetTimestamp) {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const calc = () => {
      const now = Date.now();
      let diff = targetTimestamp - now;
      if (diff <= 0) return setTimeLeft({ years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });

      const seconds = Math.floor(diff / 1000) % 60;
      const minutes = Math.floor(diff / (1000 * 60)) % 60;
      const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
      const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
      const years = Math.floor(totalDays / 365);
      const months = Math.floor((totalDays % 365) / 30);
      const days = totalDays % 30;
      setTimeLeft({ years, months, days, hours, minutes, seconds });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetTimestamp]);

  return timeLeft;
}

export default function DeathResult({ result, onReset }) {
  const { deathDate, deathTimestamp, age, yearsLeft, message, mode } = result;
  const countdown = useCountdown(deathTimestamp);

  const modeColors = {
    normal: "text-yellow-500",
    optimiste: "text-green-400",
    pessimiste: "text-orange-400",
    sadique: "text-red-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="card-dark rounded-2xl p-8 text-center space-y-8"
    >
      {/* Coffin animation */}
      <motion.div
        animate={{ rotate: [0, -4, 4, 0], y: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="flex justify-center"
      >
        <Coffin className="w-28 h-28 drop-shadow-lg" />
      </motion.div>

      <div>
        <p className="text-muted-foreground text-xs uppercase tracking-widest mb-2">Selon le Pendulotron</p>
        <h2 className="font-cinzel text-gold glow-gold text-2xl md:text-3xl font-bold mb-1">
          Vous mourrez le
        </h2>
        <p className="font-cinzel text-4xl md:text-5xl text-foreground font-bold mt-3">
          {deathDate}
        </p>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-600/40 to-transparent" />

      {/* Live countdown */}
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">Décompte fatal</p>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {[
            { label: "ans", value: countdown.years },
            { label: "mois", value: countdown.months },
            { label: "jours", value: countdown.days },
            { label: "heures", value: countdown.hours },
            { label: "min", value: countdown.minutes },
            { label: "sec", value: countdown.seconds },
          ].map(({ label, value }) => (
            <div key={label} className="bg-secondary/50 rounded-xl p-3 border border-border flex flex-col items-center">
              <span className="font-cinzel text-2xl text-gold font-bold tabular-nums">
                {String(value ?? 0).padStart(2, "0")}
              </span>
              <span className="text-xs text-muted-foreground mt-1">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-600/40 to-transparent" />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-secondary/50 rounded-xl p-4 border border-border">
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Âge au décès</p>
          <p className="font-cinzel text-3xl text-gold font-bold">{age}</p>
          <p className="text-xs text-muted-foreground">ans</p>
        </div>
        <div className="bg-secondary/50 rounded-xl p-4 border border-border">
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Il vous reste</p>
          <p className={`font-cinzel text-3xl font-bold ${yearsLeft > 0 ? "text-gold" : "text-destructive"}`}>
            {Math.max(0, yearsLeft)}
          </p>
          <p className="text-xs text-muted-foreground">années</p>
        </div>
      </div>

      {/* Message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-yellow-600/5 border border-yellow-600/20 rounded-xl p-5"
      >
        <p className={`text-sm italic leading-relaxed ${modeColors[mode] || "text-foreground/80"}`}>
          "{message}"
        </p>
      </motion.div>

      {/* Hourglass countdown */}
      {yearsLeft > 0 && (
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-2 uppercase tracking-widest">Sablier de vie restante</p>
          <div className="w-full bg-secondary rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, (yearsLeft / age) * 100)}%` }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
              className="h-2 rounded-full"
              style={{ background: "linear-gradient(90deg, hsl(38,72%,55%), hsl(38,72%,35%))" }}
            />
          </div>
        </div>
      )}

      <motion.button
        onClick={onReset}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-3 rounded-xl border border-yellow-600/40 text-gold font-cinzel tracking-wide text-sm hover:bg-yellow-600/10 transition-colors"
      >
        ↩ Consulter à nouveau
      </motion.button>
    </motion.div>
  );
}