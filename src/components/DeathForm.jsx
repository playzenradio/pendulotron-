import { useState } from "react";
import { motion } from "framer-motion";
import IMCModal from "./IMCModal";
import SheetSelect from "./SheetSelect";
import { calculateDeathDate } from "../lib/deathCalculator";

const DAY_OPTIONS = Array.from({length: 31}, (_, i) => ({ value: String(i + 1), label: String(i + 1) }));
const MONTH_OPTIONS = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"].map((m, i) => ({ value: String(i), label: m }));
const HOUR_OPTIONS = Array.from({length: 24}, (_, i) => ({ value: String(i).padStart(2, '0'), label: String(i).padStart(2, '0') }));
const MINUTE_OPTIONS = Array.from({length: 60}, (_, i) => ({ value: String(i).padStart(2, '0'), label: String(i).padStart(2, '0') }));
const MODE_OPTIONS = [
  { value: "normal", label: "Normal" },
  { value: "pessimiste", label: "Pessimiste" },
  { value: "sadique", label: "Sadique" },
  { value: "optimiste", label: "Optimiste" },
];

const STORAGE_KEY = "pendulotron_form";

export default function DeathForm({ onResult }) {
  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {
        day: "1", month: "0", year: "1990", hour: "12", minute: "00",
        sexe: "homme", mode: "normal", imc: "", fumeur: "non",
      };
    } catch {
      return { day: "1", month: "0", year: "1990", hour: "12", minute: "00",
        sexe: "homme", mode: "normal", imc: "", fumeur: "non" };
    }
  });
  const [showIMC, setShowIMC] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (key, val) => setForm(f => {
    const updated = { ...f, [key]: val };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  });

  const validate = () => {
    const e = {};
    const year = parseInt(form.year);
    if (!form.year || year < 1900 || year > 2020) e.year = "Année invalide (1900-2020)";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const result = calculateDeathDate(form);
    onResult(result);
  };

  const monthLabel = MONTH_OPTIONS.find(m => m.value === String(form.month))?.label || "";

  return (
    <>
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="card-dark rounded-2xl p-6 md:p-8 space-y-5"
      >
        <h2 className="font-cinzel text-gold text-xl text-center mb-6 tracking-wide">
          Vos informations
        </h2>

        {/* Date de naissance */}
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-1 block">Jour</label>
            <SheetSelect
              value={form.day}
              onChange={v => set("day", v)}
              options={DAY_OPTIONS}
              title="Jour de naissance"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-1 block">Mois</label>
            <SheetSelect
              value={String(form.month)}
              onChange={v => set("month", v)}
              options={MONTH_OPTIONS}
              title="Mois de naissance"
              displayValue={monthLabel}
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-1 block">Année</label>
            <input
              type="number" min="1900" max="2020"
              value={form.year}
              onChange={e => set("year", e.target.value)}
              className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none focus:border-yellow-600 transition-colors"
            />
            {errors.year && <p className="text-destructive text-xs mt-1">{errors.year}</p>}
          </div>
        </div>

        {/* Heure de naissance */}
        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-widest mb-1 block">Heure de naissance</label>
          <div className="flex items-center gap-3">
            <div className="w-24">
              <SheetSelect
                value={form.hour}
                onChange={v => set("hour", v)}
                options={HOUR_OPTIONS}
                title="Heure"
              />
            </div>
            <span className="text-gold font-bold text-xl">:</span>
            <div className="w-24">
              <SheetSelect
                value={form.minute}
                onChange={v => set("minute", v)}
                options={MINUTE_OPTIONS}
                title="Minutes"
              />
            </div>
          </div>
        </div>

        {/* Sexe + Mode */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-1 block">Sexe</label>
            <div className="flex gap-2">
              {["homme","femme"].map(s => (
                <button key={s} type="button"
                  onClick={() => set("sexe", s)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all border select-none ${
                    form.sexe === s
                      ? "bg-yellow-600/20 border-yellow-600 text-gold"
                      : "bg-secondary border-border text-muted-foreground"
                  }`}>
                  {s === "homme" ? "♂ Homme" : "♀ Femme"}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-1 block">Mode</label>
            <SheetSelect
              value={form.mode}
              onChange={v => set("mode", v)}
              options={MODE_OPTIONS}
              title="Mode de prédiction"
            />
          </div>
        </div>

        {/* IMC */}
        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-widest mb-1 block">
            IMC <span className="text-gold/60">(Index de Masse Corporelle)</span>
          </label>
          <div className="flex gap-3">
            <input
              type="number" step="0.1" min="10" max="60"
              placeholder="Ex: 22.5"
              value={form.imc}
              onChange={e => set("imc", e.target.value)}
              className="flex-1 bg-secondary border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none focus:border-yellow-600 transition-colors placeholder:text-muted-foreground/50"
            />
            <button type="button" onClick={() => setShowIMC(true)}
              className="px-4 py-2.5 rounded-lg bg-yellow-600/10 border border-yellow-600/40 text-gold text-sm font-medium hover:bg-yellow-600/20 transition-colors whitespace-nowrap select-none">
              Calculer l'IMC
            </button>
          </div>
        </div>

        {/* Fumeur */}
        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-widest mb-1 block">Situation fumeur</label>
          <div className="flex gap-2">
            {[["fumeur","🚬 Fumeur"],["non","🚭 Non fumeur"]].map(([val, label]) => (
              <button key={val} type="button"
                onClick={() => set("fumeur", val)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all border select-none ${
                  form.fumeur === val
                    ? "bg-yellow-600/20 border-yellow-600 text-gold"
                    : "bg-secondary border-border text-muted-foreground"
                }`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 mt-4 rounded-xl font-cinzel font-semibold text-lg tracking-wide transition-all select-none"
          style={{
            background: "linear-gradient(135deg, hsl(38,72%,45%) 0%, hsl(38,72%,35%) 100%)",
            color: "#0a0a0f",
            boxShadow: "0 0 30px rgba(212,168,60,0.3)"
          }}
        >
          ☠ Révéler mon destin ☠
        </motion.button>
      </motion.form>

      {showIMC && <IMCModal onClose={() => setShowIMC(false)} onSet={(v) => { set("imc", v); setShowIMC(false); }} />}
    </>
  );
}