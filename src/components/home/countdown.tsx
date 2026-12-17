"use client";

import * as React from "react";

const END = new Date("2026-12-31T23:59:59-05:00").getTime();

function subscribe(cb: () => void) {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
}

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    Días: Math.floor(s / 86400),
    Horas: Math.floor((s % 86400) / 3600),
    Min: Math.floor((s % 3600) / 60),
    Seg: s % 60,
  };
}

export function Countdown() {
  // Servidor: null (muestra "--"); cliente: hora actual actualizada cada segundo.
  const now = React.useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 1000) * 1000,
    () => null,
  );

  const values = parts(now === null ? 0 : END - now);

  return (
    <div className="flex items-center gap-2" role="timer" aria-label="Tiempo restante de la oferta">
      {Object.entries(values).map(([label, v], i) => (
        <div key={label} className="flex items-center gap-2">
          <div className="flex w-16 flex-col items-center rounded-xl bg-white/15 py-2 backdrop-blur">
            <span className="text-3xl leading-none font-bold tabular-nums">
              {now === null ? "--" : String(v).padStart(2, "0")}
            </span>
            <span className="mt-1 text-[11px] text-white/80">{label}</span>
          </div>
          {i < 3 ? <span className="text-xl font-bold text-white/60">:</span> : null}
        </div>
      ))}
    </div>
  );
}
