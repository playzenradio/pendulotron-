import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DeathResult from "../components/DeathResult";

const RESULT_KEY = "pendulotron_result";

export default function Result() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem(RESULT_KEY);
    if (stored) {
      setResult(JSON.parse(stored));
    } else {
      navigate("/", { replace: true });
    }
  }, []);

  const handleReset = () => {
    sessionStorage.removeItem(RESULT_KEY);
    navigate("/");
  };

  if (!result) return null;

  return (
    <div className="max-w-2xl mx-auto w-full px-4 py-6 pb-8">
      <DeathResult result={result} onReset={handleReset} />
    </div>
  );
}