import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import DeathForm from "../components/DeathForm";

const RESULT_KEY = "pendulotron_result";

export default function Home() {
  const [now, setNow] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);
  const [key, setKey] = useState(0);
  const navigate = useNavigate();

  const touchStartY = useRef(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const handleResult = (result) => {
    sessionStorage.setItem(RESULT_KEY, JSON.stringify(result));
    navigate("/result");
  };

  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const el = scrollRef.current;
    if (!el) return;
    const delta = e.changedTouches[0].clientY - touchStartY.current;
    if (delta > 80 && el.scrollTop === 0) {
      setRefreshing(true);
      setTimeout(() => {
        setKey(k => k + 1);
        setRefreshing(false);
      }, 700);
    }
  };

  return (
    <div
      ref={scrollRef}
      className="overflow-y-auto h-full"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {refreshing && (
        <div className="flex justify-center py-3">
          <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      <div className="pt-8 pb-4 text-center px-4">
        <p className="text-muted-foreground text-xs md:text-sm tracking-widest uppercase font-light">
          L'horloge de votre destin
        </p>
        <div className="w-32 h-px bg-gradient-to-r from-transparent via-yellow-600 to-transparent mx-auto mt-3" />
        <p className="text-muted-foreground text-xs mt-3 tracking-widest font-light">
          {now.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          {" — "}
          {now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
        </p>
      </div>

      <div className="max-w-2xl mx-auto px-6 text-center mb-6">
        <p className="text-foreground/70 text-sm leading-relaxed italic">
          "Ici, on vous dit <span className="text-gold font-medium">quand</span> vous allez mourir,
          mais pas comment !... Si vous pensez que c'est trop court, on ne peut rien pour vous —
          mais n'oubliez pas qu'après la mort, vous aurez la vie éternelle,
          et là, c'est <span className="text-gold font-medium">très très long</span> !..."
        </p>
      </div>

      <main className="max-w-2xl mx-auto w-full px-4 pb-8">
        <DeathForm key={key} onResult={handleResult} />
      </main>

      <footer className="text-center py-6 text-muted-foreground text-xs tracking-widest uppercase">
        <div className="w-32 h-px bg-gradient-to-r from-transparent via-yellow-600/30 to-transparent mx-auto mb-4" />
        © Pendulotron — Depuis l'éternité
        <div className="mt-4 normal-case tracking-normal text-muted-foreground/50 text-xs max-w-sm mx-auto px-4">
          <p className="mb-1 italic">Préparez dès maintenant les messages qui seront envoyés à vos proches après votre mort...</p>
          <a
            href="https://www.apreslamort.net/fr/index.php?"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold/40 hover:text-gold/70 transition-colors underline underline-offset-2"
          >
            apreslamort.net
          </a>
        </div>
      </footer>
    </div>
  );
}