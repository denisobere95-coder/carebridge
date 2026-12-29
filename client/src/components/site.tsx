import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Fade-up on scroll into view; respects prefers-reduced-motion via CSS. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-700 ease-out motion-reduce:transition-none",
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b5ed7] to-[#14b8a6] text-white shadow-md shadow-teal-600/20">
        <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden>
          <path d="M3 17c3-5 6-7.5 9-7.5S18 12 21 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 9.5V5M12 5h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 20h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className={cn("block text-[17px] font-bold tracking-tight", dark ? "text-white" : "text-slate-900")}>
          CareBridge
        </span>
        <span className={cn("block text-[11px] font-semibold tracking-[0.18em] uppercase", dark ? "text-teal-200" : "text-teal-700")}>
          Nairobi Hospital
        </span>
      </span>
    </span>
  );
}

/** Signature bridge-arc divider used between hero and content. */
export function BridgeArc({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 90" preserveAspectRatio="none" className={className} aria-hidden>
      <path d="M0 78 C 300 8, 900 8, 1200 78 L1200 90 L0 90 Z" fill="currentColor" />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" ? "mx-auto text-center" : "")}>
      <p className={cn("flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-teal-700 uppercase", align === "center" && "justify-center")}>
        <span className="h-px w-8 bg-teal-500" aria-hidden />
        {eyebrow}
        {align === "center" && <span className="h-px w-8 bg-teal-500" aria-hidden />}
      </p>
      <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-slate-600">{intro}</p>}
    </Reveal>
  );
}
