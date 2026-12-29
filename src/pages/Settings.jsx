import NotificationToggle from "@/components/NotificationToggle";
import { motion } from "framer-motion";

const STORAGE_KEY = "pendulotron_form";

export default function Settings() {
  return (
    <div className="max-w-lg mx-auto px-4 py-8 space-y-6">
      {/* App info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-dark rounded-2xl p-6 space-y-3"
      >
        <h2 className="font-cinzel text-gold text-lg tracking-wide">À propos</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Le Pendulotron est une application de divertissement. Les calculs de durée de vie sont purement fictifs et ne constituent pas un avis médical.
        </p>
        <div className="pt-2 border-t border-border/30 flex justify-between text-xs text-muted-foreground">
          <span>Version</span>
          <span className="text-foreground/60">1.0.0</span>
        </div>
      </motion.div>

      {/* Data */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card-dark rounded-2xl p-6 space-y-4"
      >
        <h2 className="font-cinzel text-gold text-lg tracking-wide">Données</h2>
        <button
          onClick={() => { localStorage.removeItem(STORAGE_KEY); alert("Données effacées."); }}
          className="w-full py-3 rounded-xl border border-border text-muted-foreground text-sm font-medium hover:border-yellow-600/40 hover:text-foreground transition-colors select-none"
        >
          Effacer mes données sauvegardées
        </button>
      </motion.div>

      <NotificationToggle />
    </div>
  );
}