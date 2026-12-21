"use client";

import { useEffect, useState } from "react";

type Net = "online" | "offline";

/** Fixed glass banner. It never enters document flow, so showing it cannot shift layout. */
export function OfflineBanner() {
  const [net, setNet] = useState<Net>("online");

  useEffect(() => {
    const sync = () => setNet(navigator.onLine ? "online" : "offline");
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  const offline = net === "offline";

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-[max(1rem,env(safe-area-inset-left))] pt-[max(0.75rem,env(safe-area-inset-top))]">
      <p className="sr-only" role="status" aria-live="polite">
        {offline ? "You're offline — reconnecting when network returns" : ""}
      </p>
      <div className={`offline-banner ${offline ? "is-offline" : ""}`} aria-hidden={offline ? undefined : true} inert={offline ? undefined : true}>
        <p className="min-w-0 text-sm text-fg">You&apos;re offline — reconnecting when network returns</p>
        <button type="button" className="pressable h-9 shrink-0 rounded-full bg-fg px-3 text-xs font-medium text-canvas" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    </div>
  );
}
