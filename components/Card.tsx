import React from "react";

export default function Card({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div className={`rounded-2xl border border-slate-800/60 bg-gradient-to-b from-slate-900/60 to-slate-950/80 p-6 shadow-2xl shadow-black/20 backdrop-blur ${className}`}>
      {children}
    </div>
  );
}
