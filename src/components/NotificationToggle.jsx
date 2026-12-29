import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
import { Switch } from "@/components/ui/switch";

const ID = 1;

export default function NotificationToggle() {
  const native = Capacitor.isNativePlatform();
  const [enabled, setEnabled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!native) return;
    (async () => {
      const { display } = await LocalNotifications.checkPermissions();
      const { notifications } = await LocalNotifications.getPending();
      setEnabled(display === "granted" && notifications.some((n) => n.id === ID));
    })().catch(() => setMessage("Impossible de lire l'état des notifications."));
  }, [native]);

  const toggle = async (on) => {
    setBusy(true);
    setMessage("");
    try {
      if (on) {
        const { display } = await LocalNotifications.requestPermissions();
        if (display !== "granted") {
          setMessage("Autorisez les notifications dans les paramètres du téléphone.");
          return;
        }
        await LocalNotifications.schedule({
          notifications: [{
            id: ID,
            title: "Le Pendulotron",
            body: "Le pendule vous attend.",
            schedule: { on: { hour: 12, minute: 0 }, allowWhileIdle: true },
          }],
        });
      } else {
        await LocalNotifications.cancel({ notifications: [{ id: ID }] });
      }
      setEnabled(on);
    } catch {
      setMessage("Impossible de modifier les notifications.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-xl border border-border/40 p-4 space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm">Rappel quotidien à midi</span>
        <Switch checked={enabled} onCheckedChange={toggle} disabled={!native || busy} />
      </div>
      {!native && <p className="text-xs text-muted-foreground">Disponible dans l'application Android.</p>}
      {message && <p className="text-xs text-muted-foreground">{message}</p>}
    </div>
  );
}
