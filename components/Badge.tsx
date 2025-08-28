import React from "react";

export default function Badge({ children }: React.PropsWithChildren) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-700/50 bg-slate-800/50 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur">
      {children}
    </span>
  );
}
