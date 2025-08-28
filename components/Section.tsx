import React from "react";

export default function Section({ id, children, className = "" }: React.PropsWithChildren<{ id: string; className?: string }>) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 md:py-24 ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}
