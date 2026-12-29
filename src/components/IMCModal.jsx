import { useState } from "react";
import { motion } from "framer-motion";

export default function IMCModal({ onClose, onSet }) {
  const [poids, setPoids] = useState("");
  const [taille, setTaille] = useState("");
  const imc = poids && taille ? (poids / ((taille / 100) ** 2)).toFixed(1) : null;

  const getCategory = (v) => {
    if (v < 18.5) return { label: "Insuffisance pondérale", color: "text-blue-400" };
    if (v < 25) return { label: "Poids normal", color: "text-green-400" };
    if (v < 30) return { label: "Surpoids", color: "text-yellow-400" };
    if (v < 35) return { label: "Obésité modérée", color: "text-orange-400" };
    return { label: "Obésité sévère", color: "text-red-400" };
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-dark rounded-2xl p-6 w-full max-w-sm border border-yellow-600/20 shadow-2xl"
      >
        <h3 className="font-cinzel text-gold text-xl text-center mb-5">Calculer l'IMC</h3>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-1 block">Poids (kg)</label>
            <input type="number" value={poids} onChange={e => setPoids(e.target.value)} placeholder="Ex: 70"
              className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none focus:border-yellow-600 transition-colors" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-1 block">Taille (cm)</label>
            <input type="number" value={taille} onChange={e => setTaille(e.target.value)} placeholder="Ex: 175"
              className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none focus:border-yellow-600 transition-colors" />
          </div>
          {imc && (
            <div className="bg-secondary/50 rounded-xl p-4 border border-border text-center">
              <p className="text-xs text-muted-foreground mb-1">Votre IMC</p>
              <p className="font-cinzel text-3xl text-gold font-bold">{imc}</p>
              <p className={`text-sm mt-1 ${getCategory(parseFloat(imc)).color}`}>{getCategory(parseFloat(imc)).label}</p>
            </div>
          )}
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg border border-border text-muted-foreground text-sm hover:border-yellow-600/30 transition-colors">Annuler</button>
          <button onClick={() => imc && onSet(imc)} disabled={!imc}
            className="flex-1 py-2.5 rounded-lg bg-yellow-600/20 border border-yellow-600/60 text-gold text-sm font-medium hover:bg-yellow-600/30 transition-colors disabled:opacity-40">
            Utiliser cet IMC
          </button>
        </div>
      </motion.div>
    </div>
  );
}