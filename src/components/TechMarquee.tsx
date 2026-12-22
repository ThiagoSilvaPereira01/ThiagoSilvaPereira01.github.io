"use client";

const items = [
  "C#",
  ".NET 10",
  "ASP.NET CORE",
  "NEXT.JS",
  "REACT",
  "TYPESCRIPT",
  "SQL SERVER",
  "POSTGRESQL",
  "EF CORE",
  "DAPPER",
  "SIGNALR",
  "XUNIT",
  "DOCKER",
  "AKS",
  "PRISMA",
  "TAILWIND CSS",
  "ZOD",
  "GIT & AZURE DEVOPS",
];

export function TechMarquee() {
  const track = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden border-y py-4 select-none"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16"
        style={{
          background: "linear-gradient(to right, var(--surface), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16"
        style={{
          background: "linear-gradient(to left, var(--surface), transparent)",
        }}
      />
      <div className="marquee-track flex w-max items-center gap-8">
        {track.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-8">
            <span
              className="font-mono text-xs font-medium tracking-[0.22em] whitespace-nowrap"
              style={{ color: "var(--text-muted)" }}
            >
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-neutral-600" />
          </div>
        ))}
      </div>
    </div>
  );
}
