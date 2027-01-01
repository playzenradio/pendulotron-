import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter as Router, Route, Routes, Navigate, useNavigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home.jsx";
import Result from "./pages/Result";
import Settings from "./pages/Settings";
import { Countdown, isNative, loadResult } from "./lib/countdown";

// Au démarrage, on revient au compte à rebours en cours.
if (loadResult() && window.location.pathname === "/") {
  window.history.replaceState(null, "", "/result");
}

// Un appui sur la notification ramène au compte à rebours.
function NotificationRouter() {
  const navigate = useNavigate();
  useEffect(() => {
    if (!isNative) return;
    const listener = Countdown.addListener("open", () => navigate("/result"));
    return () => {
      listener.then((l) => l.remove());
    };
  }, [navigate]);
  return null;
}

export default function App() {
  return (
    <>
      <Router>
        <NotificationRouter />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/result" element={<Result />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
      <Toaster />
    </>
  );
}
