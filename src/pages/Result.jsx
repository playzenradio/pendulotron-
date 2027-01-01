import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DeathResult from "../components/DeathResult";
import { Countdown, isNative, loadResult, clearResult } from "../lib/countdown";

export default function Result() {
  const navigate = useNavigate();
  const [result] = useState(loadResult);
  const [warning, setWarning] = useState("");

  useEffect(() => {
    if (!result) {
      navigate("/", { replace: true });
      return;
    }
    if (!isNative) return;
    Countdown.start({ target: result.deathTimestamp, date: result.deathDate }).catch(() =>
      setWarning("Autorisez les notifications dans les paramètres du téléphone pour afficher le compte à rebours.")
    );
  }, [result, navigate]);

  const handleReset = () => {
    clearResult();
    navigate("/");
  };

  if (!result) return null;

  return (
    <div className="max-w-2xl mx-auto w-full px-4 py-6 pb-8">
      {warning && <p className="text-sm text-muted-foreground text-center mb-4">{warning}</p>}
      <DeathResult result={result} onReset={handleReset} />
    </div>
  );
}
