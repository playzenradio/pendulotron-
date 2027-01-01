import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Home, Settings, ChevronLeft } from "lucide-react";

const tabs = [
  { path: "/", label: "Accueil", icon: Home },
  { path: "/settings", label: "Réglages", icon: Settings },
];

const TITLES = {
  "/": "Le Pendulotron",
  "/result": "Votre Destin",
  "/settings": "Réglages",
};

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const title = TITLES[location.pathname] || "Le Pendulotron";
  const showBack = location.pathname === "/result";
  const activeTab = location.pathname === "/result" ? "/" : location.pathname;

  return (
    <div
      className="flex flex-col min-h-screen flame-bg"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      {/* Native-style Header */}
      <header
        className="flex items-center justify-center relative px-4 h-14 border-b border-border/30"
        style={{ background: "hsl(240,15%,4%,0.95)", backdropFilter: "blur(10px)" }}
      >
        {showBack && (
          <button
            onClick={() => navigate("/")}
            className="absolute left-3 flex items-center gap-1 text-gold text-sm font-medium select-none"
          >
            <ChevronLeft size={20} />
            Retour
          </button>
        )}
        <h1 className="font-cinzel text-gold text-lg tracking-widest select-none">
          {title}
        </h1>
      </header>

      {/* Page content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

      {/* Bottom Tab Bar */}
      <nav
        className="flex border-t border-border/30"
        style={{
          background: "hsl(240,15%,4%,0.97)",
          backdropFilter: "blur(10px)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        {tabs.map(({ path, label, icon: Icon }) => {
          const isActive = activeTab === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex-1 flex flex-col items-center justify-center pt-3 pb-2 gap-1 select-none transition-colors ${
                isActive ? "text-gold" : "text-muted-foreground"
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2 : 1.5} />
              <span className="text-xs font-medium">{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}